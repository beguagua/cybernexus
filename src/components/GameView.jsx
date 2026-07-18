import React, { useEffect, useRef, useState } from 'react';
import { cyberSynth } from '../utils/audio';
import { Shield, Sparkles, Zap, Eye, Heart, Target, Play, RotateCcw, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function GameView({ activeClass = "Assalto", selectedWeapon = "Volt-21", onXpGain, onCreditsGain }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  // Game UI/Control states
  const [gameState, setGameState] = useState('menu'); // 'menu', 'playing', 'win', 'gameover'
  const [gameMode, setGameMode] = useState('survival'); // 'survival' (hordes), 'boss' (colossal boss)
  const [score, setScore] = useState(0);
  const [wave, setWave] = useState(1);
  const [health, setHealth] = useState(100);
  const [shield, setShield] = useState(100);
  const [cooldown, setCooldown] = useState(0);
  const [vehicleSummoned, setVehicleSummoned] = useState('Nenhum'); // 'Mecha', 'Tanque', 'Nenhum'
  const [bossHealth, setBossHealth] = useState(1000);
  const [weather, setWeather] = useState('Chuva de Neon'); // 'Chuva de Neon', 'Tempestade de Ácido', 'Noite Limpa'

  // Ref tracking to bypass React render cycle in animation loop
  const stateRef = useRef({
    gameState: 'menu',
    gameMode: 'survival',
    player: {
      x: 300,
      y: 300,
      radius: 16,
      angle: 0,
      speed: 4,
      health: 100,
      shield: 100,
      abilityCooldown: 0,
      abilityTimer: 0,
      shieldRechargeCooldown: 0,
      vehicle: 'Nenhum', // 'Mecha', 'Tanque', 'Nenhum'
      vehicleHealth: 0,
      isInfiltratorCloaked: false,
    },
    keys: {},
    mouse: { x: 0, y: 0 },
    bullets: [],
    enemies: [],
    particles: [],
    destructibles: [],
    drones: [],
    boss: null,
    weatherTimer: 0,
    rainDrops: [],
    wave: 1,
    score: 0,
    bossMaxHealth: 1000,
  });

  // Handle weather background effect generation
  useEffect(() => {
    const drops = [];
    for (let i = 0; i < 60; i++) {
      drops.push({
        x: Math.random() * 800,
        y: Math.random() * 600,
        length: Math.random() * 12 + 8,
        speed: Math.random() * 8 + 6
      });
    }
    stateRef.current.rainDrops = drops;
  }, []);

  // Class statistics preset
  const getClassStats = (cName) => {
    switch (cName) {
      case 'Assalto': return { speed: 4.8, maxHealth: 120, maxShield: 120, color: '#00ffcc' };
      case 'Sniper': return { speed: 3.8, maxHealth: 80, maxShield: 80, color: '#ffcc00' };
      case 'Engenheiro': return { speed: 4.2, maxHealth: 100, maxShield: 100, color: '#0066ff' };
      case 'Médico': return { speed: 4.4, maxHealth: 110, maxShield: 90, color: '#a3e635' };
      case 'Infiltrador': return { speed: 5.2, maxHealth: 90, maxShield: 70, color: '#ff0055' };
      default: return { speed: 4, maxHealth: 100, maxShield: 100, color: '#00ffcc' };
    }
  };

  const currentClassStats = getClassStats(activeClass);

  // Initialize the game or change mode
  const startGame = (mode) => {
    cyberSynth.playShieldUp();
    const stats = getClassStats(activeClass);

    setGameMode(mode);
    setGameState('playing');
    setScore(0);
    setWave(1);
    setHealth(stats.maxHealth);
    setShield(stats.maxShield);
    setVehicleSummoned('Nenhum');

    // Reset loop state refs
    stateRef.current.gameState = 'playing';
    stateRef.current.gameMode = mode;
    stateRef.current.bullets = [];
    stateRef.current.enemies = [];
    stateRef.current.particles = [];
    stateRef.current.drones = [];
    stateRef.current.score = 0;
    stateRef.current.wave = 1;

    stateRef.current.player = {
      x: 400,
      y: 300,
      radius: 16,
      angle: 0,
      speed: stats.speed,
      health: stats.maxHealth,
      maxHealth: stats.maxHealth,
      shield: stats.maxShield,
      maxShield: stats.maxShield,
      abilityCooldown: 0,
      abilityTimer: 0,
      shieldRechargeCooldown: 0,
      vehicle: 'Nenhum',
      vehicleHealth: 0,
      isInfiltratorCloaked: false,
    };

    // Create Destructibles scenery crates
    const destructibles = [
      { x: 180, y: 150, radius: 20, health: 40, type: 'crate' },
      { x: 220, y: 150, radius: 18, health: 40, type: 'crate' },
      { x: 600, y: 180, radius: 22, health: 50, type: 'barrel' }, // Explosive barrel!
      { x: 150, y: 450, radius: 20, health: 40, type: 'crate' },
      { x: 550, y: 420, radius: 22, health: 50, type: 'barrel' }, // Explosive barrel!
    ];
    stateRef.current.destructibles = destructibles;

    // Build the Boss if boss mode chosen
    if (mode === 'boss') {
      stateRef.current.bossMaxHealth = 1200;
      stateRef.current.boss = {
        x: 400,
        y: 120,
        radius: 45,
        health: 1200,
        maxHealth: 1200,
        shield: 300,
        maxShield: 300,
        state: 'idle',
        timer: 0,
        attackCooldown: 0,
        beamAngle: 0,
        shieldPulseTimer: 0
      };
      setBossHealth(1200);
    } else {
      stateRef.current.boss = null;
      spawnWave();
    }
  };

  // Wave Spawn Control
  const spawnWave = () => {
    const currentWave = stateRef.current.wave;
    const enemyCount = 4 + currentWave * 3;
    const list = [];

    for (let i = 0; i < enemyCount; i++) {
      // Spawn around the screen edges
      let x, y;
      if (Math.random() > 0.5) {
        x = Math.random() > 0.5 ? -30 : 830;
        y = Math.random() * 600;
      } else {
        x = Math.random() * 800;
        y = Math.random() > 0.5 ? -30 : 630;
      }

      // Enemy types: Drone standard, Heavy cyber-bot, fast Runner
      const typeRand = Math.random();
      let type = 'drone';
      let hp = 30 + currentWave * 5;
      let speed = 1.4 + Math.random() * 0.5;
      let color = '#ff0055';
      let reward = 20;

      if (typeRand > 0.75) {
        type = 'heavy';
        hp = 80 + currentWave * 10;
        speed = 0.8;
        color = '#ffcc00';
        reward = 50;
      } else if (typeRand > 0.5) {
        type = 'runner';
        hp = 20 + currentWave * 3;
        speed = 2.4;
        color = '#0066ff';
        reward = 30;
      }

      list.push({
        id: Math.random().toString(),
        x,
        y,
        radius: type === 'heavy' ? 22 : 14,
        health: hp,
        maxHealth: hp,
        speed,
        color,
        type,
        reward,
        shootCooldown: Math.random() * 120 + 60,
      });
    }

    stateRef.current.enemies = list;
  };

  // Deploy class specific abilities
  const triggerClassAbility = () => {
    const player = stateRef.current.player;
    if (player.abilityCooldown > 0) {
      cyberSynth.playError();
      return;
    }

    cyberSynth.playShieldUp();

    if (activeClass === 'Assalto') {
      // Rapid dash forward
      const dx = Math.cos(player.angle);
      const dy = Math.sin(player.angle);
      player.x = Math.max(20, Math.min(780, player.x + dx * 130));
      player.y = Math.max(20, Math.min(580, player.y + dy * 130));
      spawnFlashParticles(player.x, player.y, '#00ffcc', 20);
      player.abilityCooldown = 5 * 60; // 5 seconds
    }
    else if (activeClass === 'Sniper') {
      // Extreme sniper precision shot
      cyberSynth.playSniper();
      const dx = Math.cos(player.angle);
      const dy = Math.sin(player.angle);
      stateRef.current.bullets.push({
        x: player.x,
        y: player.y,
        dx: dx * 18,
        dy: dy * 18,
        damage: 220,
        color: '#ffcc00',
        radius: 6,
        trail: []
      });
      player.abilityCooldown = 8 * 60;
    }
    else if (activeClass === 'Engenheiro') {
      // Spawn a loyal companion drone helper
      cyberSynth.playHeal();
      stateRef.current.drones.push({
        id: Math.random().toString(),
        x: player.x - 20,
        y: player.y - 20,
        angle: 0,
        shootCooldown: 0,
        radius: 8,
        health: 100
      });
      player.abilityCooldown = 12 * 60;
    }
    else if (activeClass === 'Médico') {
      // Heal nanobot pulse aura
      cyberSynth.playHeal();
      player.health = Math.min(player.maxHealth, player.health + 45);
      player.shield = Math.min(player.maxShield, player.shield + 45);
      spawnFlashParticles(player.x, player.y, '#a3e635', 18);
      player.abilityCooldown = 10 * 60;
    }
    else if (activeClass === 'Infiltrador') {
      // Invisible cloak activation
      player.isInfiltratorCloaked = true;
      player.abilityTimer = 4 * 60; // 4 seconds invisible cloak
      player.abilityCooldown = 15 * 60;
      spawnFlashParticles(player.x, player.y, '#ff0055', 12);
    }
  };

  // Summon active ground cyber-vehicle inside battle arena!
  const summonAndEnterVehicle = (vName) => {
    cyberSynth.playShieldUp();
    const player = stateRef.current.player;

    if (player.vehicle === 'Nenhum') {
      player.vehicle = vName;
      player.vehicleHealth = vName === 'Mecha' ? 400 : 250;
      player.speed = vName === 'Mecha' ? 2.5 : 6; // Mecha is slower but bulletproof, Bike/Tank are faster
      setVehicleSummoned(vName);
      spawnFlashParticles(player.x, player.y, '#ffcc00', 30);
    } else {
      // Exit vehicle
      player.vehicle = 'Nenhum';
      player.speed = getClassStats(activeClass).speed;
      setVehicleSummoned('Nenhum');
    }
  };

  // Helper particles
  const spawnFlashParticles = (x, y, color, count = 10) => {
    for (let i = 0; i < count; i++) {
      stateRef.current.particles.push({
        x,
        y,
        dx: (Math.random() - 0.5) * 5,
        dy: (Math.random() - 0.5) * 5,
        radius: Math.random() * 4 + 1.5,
        color,
        alpha: 1,
        life: Math.random() * 20 + 20
      });
    }
  };

  // Trigger explosive barrels area damage
  const triggerExplosiveBarrel = (bx, by) => {
    cyberSynth.playExplosion();
    spawnFlashParticles(bx, by, '#ff0055', 35);
    spawnFlashParticles(bx, by, '#ffcc00', 25);

    // Damage anything nearby
    const radius = 120;
    const player = stateRef.current.player;
    const distPlayer = Math.hypot(player.x - bx, player.y - by);
    if (distPlayer < radius) {
      const dmg = Math.round((1 - distPlayer / radius) * 80);
      inflictPlayerDamage(dmg);
    }

    // Damage enemies
    stateRef.current.enemies.forEach((enemy) => {
      const distEnemy = Math.hypot(enemy.x - bx, enemy.y - by);
      if (distEnemy < radius) {
        const dmg = Math.round((1 - distEnemy / radius) * 150);
        enemy.health -= dmg;
      }
    });

    // Damage other destructibles
    stateRef.current.destructibles.forEach((dest) => {
      if (dest.x === bx && dest.y === by) return;
      const distD = Math.hypot(dest.x - bx, dest.y - by);
      if (distD < radius) {
        dest.health -= 60;
      }
    });
  };

  // Player shooting execution
  const firePlayerWeapon = () => {
    const player = stateRef.current.player;
    if (player.health <= 0) return;

    // Laser fire sfx
    cyberSynth.playLaser();

    const dx = Math.cos(player.angle);
    const dy = Math.sin(player.angle);

    // Bullet customization based on weapon selected
    let damage = 25;
    let radius = 4.5;
    let color = '#00ffcc';
    let bulletSpeed = 12;

    if (selectedWeapon.includes('Volt-21')) {
      damage = 32;
      color = '#00ffcc';
    } else if (selectedWeapon.includes('C-8')) {
      // Shotgun: Multi-projectile spread
      for (let angleOffset of [-0.2, -0.1, 0, 0.1, 0.2]) {
        const adx = Math.cos(player.angle + angleOffset);
        const ady = Math.sin(player.angle + angleOffset);
        stateRef.current.bullets.push({
          x: player.x + dx * 10,
          y: player.y + dy * 10,
          dx: adx * 10,
          dy: ady * 10,
          damage: 22,
          color: '#ff0055',
          radius: 3.5,
          byPlayer: true,
          trail: []
        });
      }
      return;
    } else if (selectedWeapon.includes('Hyperion')) {
      damage = 110;
      color = '#ffcc00';
      bulletSpeed = 18;
      radius = 6;
    } else if (selectedWeapon.includes('Canhão')) {
      damage = 70;
      color = '#e11d48';
      bulletSpeed = 8;
      radius = 10;
    }

    stateRef.current.bullets.push({
      x: player.x + dx * 10,
      y: player.y + dy * 10,
      dx: dx * bulletSpeed,
      dy: dy * bulletSpeed,
      damage,
      color,
      radius,
      byPlayer: true,
      trail: []
    });
  };

  const inflictPlayerDamage = (dmg) => {
    const player = stateRef.current.player;
    if (player.isInfiltratorCloaked) return; // Infiltrator is invulnerable during cloak

    // Deduct shields first
    if (player.shield > 0) {
      player.shield -= dmg;
      if (player.shield < 0) {
        player.health += player.shield; // Carry over excess to health
        player.shield = 0;
      }
    } else {
      player.health -= dmg;
    }

    player.shieldRechargeCooldown = 4 * 60; // Wait 4 seconds before recharge triggers

    if (player.health <= 0) {
      player.health = 0;
      setGameState('gameover');
      stateRef.current.gameState = 'gameover';
      cyberSynth.playError();
    }

    // Update UI states
    setHealth(Math.max(0, Math.round(player.health)));
    setShield(Math.max(0, Math.round(player.shield)));
  };

  // Standard React canvas bindings
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Controls setup
    const handleKeyDown = (e) => {
      stateRef.current.keys[e.key.toLowerCase()] = true;

      // Summon/exit vehicle on Spacebar
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        const curVeh = stateRef.current.player.vehicle;
        if (curVeh === 'Nenhum') {
          summonAndEnterVehicle('Mecha'); // Summon a battle mecha instantly
        } else {
          summonAndEnterVehicle('Nenhum');
        }
      }

      // Trigger unique skill on Shift
      if (e.key === 'Shift') {
        e.preventDefault();
        triggerClassAbility();
      }
    };

    const handleKeyUp = (e) => {
      stateRef.current.keys[e.key.toLowerCase()] = false;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;

      const mouseX = (e.clientX - rect.left) * scaleX;
      const mouseY = (e.clientY - rect.top) * scaleY;

      stateRef.current.mouse = { x: mouseX, y: mouseY };
    };

    const handleMouseDown = (e) => {
      if (stateRef.current.gameState === 'playing') {
        firePlayerWeapon();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mousedown', handleMouseDown);

    let animationId;

    // Loop renderer function
    const loop = () => {
      const s = stateRef.current;

      if (s.gameState === 'playing') {
        // --- 1. Movement Calculations & Shield Recharging ---
        const player = s.player;
        let speedMultiplier = 1;
        if (player.vehicle !== 'Nenhum') speedMultiplier = 0.7; // heavier vehicles move slightly slower

        let moveX = 0;
        let moveY = 0;

        if (s.keys['w'] || s.keys['arrowup']) moveY -= 1;
        if (s.keys['s'] || s.keys['arrowdown']) moveY += 1;
        if (s.keys['a'] || s.keys['arrowleft']) moveX -= 1;
        if (s.keys['d'] || s.keys['arrowright']) moveX += 1;

        if (moveX !== 0 && moveY !== 0) {
          // Normalize movement speed diagonally
          const len = Math.hypot(moveX, moveY);
          moveX /= len;
          moveY /= len;
        }

        player.x += moveX * player.speed * speedMultiplier;
        player.y += moveY * player.speed * speedMultiplier;

        // Bound constraints
        player.x = Math.max(player.radius, Math.min(800 - player.radius, player.x));
        player.y = Math.max(player.radius, Math.min(600 - player.radius, player.y));

        // Rotate player angle to face cursor
        player.angle = Math.atan2(s.mouse.y - player.y, s.mouse.x - player.x);

        // Decrease ability cooldowns
        if (player.abilityCooldown > 0) {
          player.abilityCooldown--;
          // Sync with UI
          if (player.abilityCooldown % 10 === 0) {
            setCooldown(Math.ceil(player.abilityCooldown / 60));
          }
        }

        // Handle Cloak timer
        if (player.isInfiltratorCloaked) {
          player.abilityTimer--;
          if (player.abilityTimer <= 0) {
            player.isInfiltratorCloaked = false;
          }
        }

        // Shield auto recharge logic
        if (player.shieldRechargeCooldown > 0) {
          player.shieldRechargeCooldown--;
        } else if (player.shield < player.maxShield) {
          player.shield = Math.min(player.maxShield, player.shield + 0.3);
          if (Math.floor(player.shield) % 10 === 0) {
            setShield(Math.round(player.shield));
          }
        }

        // --- 2. Update Companion Drones ---
        s.drones.forEach((drone) => {
          // Hover closely behind player
          const targetX = player.x - 30 * Math.cos(player.angle);
          const targetY = player.y - 30 * Math.sin(player.angle);
          drone.x += (targetX - drone.x) * 0.1;
          drone.y += (targetY - drone.y) * 0.1;
          drone.angle += 0.05;

          // Target nearest enemy
          if (drone.shootCooldown > 0) {
            drone.shootCooldown--;
          } else if (s.enemies.length > 0) {
            let nearest = s.enemies[0];
            let minDist = Math.hypot(nearest.x - drone.x, nearest.y - drone.y);
            s.enemies.forEach((enemy) => {
              const d = Math.hypot(enemy.x - drone.x, enemy.y - drone.y);
              if (d < minDist) {
                minDist = d;
                nearest = enemy;
              }
            });

            if (minDist < 300) {
              // Shoot at nearest target
              const bAngle = Math.atan2(nearest.y - drone.y, nearest.x - drone.x);
              s.bullets.push({
                x: drone.x,
                y: drone.y,
                dx: Math.cos(bAngle) * 9,
                dy: Math.sin(bAngle) * 9,
                damage: 18,
                color: '#38bdf8',
                radius: 3,
                byPlayer: true,
                trail: []
              });
              drone.shootCooldown = 40; // shoot fast
            }
          }
        });

        // --- 3. Boss Logics (Attack routines and shield triggers) ---
        if (s.gameMode === 'boss' && s.boss) {
          const boss = s.boss;
          boss.timer++;

          // Gentle hover movement
          boss.x += Math.sin(boss.timer * 0.015) * 1.5;

          // Custom boss attack sequences
          if (boss.attackCooldown > 0) {
            boss.attackCooldown--;
          } else {
            // Choose random boss mechanic
            const roll = Math.random();
            if (roll > 0.6) {
              // Laser beam sweep
              boss.state = 'beam';
              boss.beamAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
              boss.attackCooldown = 180; // cooldown
              cyberSynth.playSniper();
            } else if (roll > 0.3) {
              // Pulse shield
              boss.state = 'shield';
              boss.shield = Math.min(boss.maxShield, boss.shield + 100);
              cyberSynth.playShieldUp();
              boss.attackCooldown = 120;
            } else {
              // Spawn swarm helper drones
              boss.state = 'spawning';
              s.enemies.push({
                id: Math.random().toString(),
                x: boss.x - 60,
                y: boss.y + 20,
                radius: 12,
                health: 40,
                maxHealth: 40,
                speed: 1.8,
                color: '#ff0055',
                type: 'drone',
                reward: 10,
                shootCooldown: 50
              });
              s.enemies.push({
                id: Math.random().toString(),
                x: boss.x + 60,
                y: boss.y + 20,
                radius: 12,
                health: 40,
                maxHealth: 40,
                speed: 1.8,
                color: '#ff0055',
                type: 'drone',
                reward: 10,
                shootCooldown: 50
              });
              boss.attackCooldown = 200;
            }
          }

          // Execute continuous laser beam sweep if active
          if (boss.state === 'beam' && boss.timer % 3 === 0) {
            s.bullets.push({
              x: boss.x,
              y: boss.y,
              dx: Math.cos(boss.beamAngle) * 6,
              dy: Math.sin(boss.beamAngle) * 6,
              damage: 15,
              color: '#ef4444',
              radius: 5,
              byPlayer: false,
              trail: []
            });
            boss.beamAngle += 0.05; // rotate sweep
          }
        }

        // --- 4. Bullet Physics and Collision Detection ---
        s.bullets = s.bullets.filter((b) => {
          b.x += b.dx;
          b.y += b.dy;

          // Keep trails
          b.trail.push({ x: b.x, y: b.y });
          if (b.trail.length > 5) b.trail.shift();

          // Out of boundaries check
          if (b.x < 0 || b.x > 800 || b.y < 0 || b.y > 600) return false;

          // Collision with Destructible concrete barriers & crates
          for (let dest of s.destructibles) {
            if (dest.health <= 0) continue;
            const dist = Math.hypot(dest.x - b.x, dest.y - b.y);
            if (dist < dest.radius + b.radius) {
              dest.health -= b.damage;
              spawnFlashParticles(b.x, b.y, b.color, 4);
              if (dest.health <= 0) {
                if (dest.type === 'barrel') {
                  triggerExplosiveBarrel(dest.x, dest.y);
                } else {
                  cyberSynth.playExplosion();
                  spawnFlashParticles(dest.x, dest.y, '#71717a', 15);
                }
              }
              return false;
            }
          }

          // Check hit against player from enemy projectile
          if (!b.byPlayer) {
            const dist = Math.hypot(player.x - b.x, player.y - b.y);
            if (dist < player.radius + b.radius) {
              inflictPlayerDamage(b.damage);
              spawnFlashParticles(b.x, b.y, '#ef4444', 6);
              return false;
            }
          } else {
            // Check hit against standard enemies
            for (let enemy of s.enemies) {
              if (enemy.health <= 0) continue;
              const dist = Math.hypot(enemy.x - b.x, enemy.y - b.y);
              if (dist < enemy.radius + b.radius) {
                enemy.health -= b.damage;
                spawnFlashParticles(b.x, b.y, b.color, 6);

                if (enemy.health <= 0) {
                  cyberSynth.playExplosion();
                  s.score += enemy.reward;
                  onXpGain(enemy.reward * 3);
                  onCreditsGain(enemy.reward * 2);
                  setScore(s.score);
                  spawnFlashParticles(enemy.x, enemy.y, enemy.color, 12);
                }
                return false;
              }
            }

            // Check hit against Colossal Boss
            if (s.gameMode === 'boss' && s.boss) {
              const boss = s.boss;
              const dist = Math.hypot(boss.x - b.x, boss.y - b.y);
              if (dist < boss.radius + b.radius) {
                boss.health -= b.damage;
                spawnFlashParticles(b.x, b.y, '#00ffcc', 8);
                setBossHealth(Math.max(0, Math.round(boss.health)));

                if (boss.health <= 0) {
                  cyberSynth.playLevelUp();
                  onXpGain(1000);
                  onCreditsGain(2500);
                  setGameState('win');
                  s.gameState = 'win';
                }
                return false;
              }
            }
          }

          return true;
        });

        // Filter out destroyed elements
        s.enemies = s.enemies.filter(e => e.health > 0);
        s.destructibles = s.destructibles.filter(d => d.health > 0);

        // --- 5. Enemy AI Spawning & Gunfire Routine ---
        s.enemies.forEach((enemy) => {
          // Steer towards player
          const angleToPlayer = Math.atan2(player.y - enemy.y, player.x - enemy.x);

          if (!player.isInfiltratorCloaked) {
            enemy.x += Math.cos(angleToPlayer) * enemy.speed;
            enemy.y += Math.sin(angleToPlayer) * enemy.speed;
          } else {
            // Wander aimlessly while cloaked
            enemy.x += Math.cos(enemy.shootCooldown * 0.05) * enemy.speed * 0.5;
            enemy.y += Math.sin(enemy.shootCooldown * 0.05) * enemy.speed * 0.5;
          }

          // Shoots projectile
          if (enemy.shootCooldown > 0) {
            enemy.shootCooldown--;
          } else {
            enemy.shootCooldown = Math.random() * 90 + 60;
            // Fire towards player
            s.bullets.push({
              x: enemy.x,
              y: enemy.y,
              dx: Math.cos(angleToPlayer) * 5,
              dy: Math.sin(angleToPlayer) * 5,
              damage: enemy.type === 'heavy' ? 24 : 12,
              color: '#ef4444',
              radius: enemy.type === 'heavy' ? 5 : 3.5,
              byPlayer: false,
              trail: []
            });
          }

          // Collide with player physically
          const distToPlayer = Math.hypot(player.x - enemy.x, player.y - enemy.y);
          if (distToPlayer < player.radius + enemy.radius) {
            inflictPlayerDamage(0.5); // high continuous damage
          }
        });

        // Trigger next survival wave once board is cleared
        if (s.gameMode === 'survival' && s.enemies.length === 0) {
          s.wave++;
          setWave(s.wave);
          cyberSynth.playLevelUp();
          spawnWave();
        }

        // --- 6. Particles Fade ---
        s.particles.forEach((p) => {
          p.x += p.dx;
          p.y += p.dy;
          p.life--;
          p.alpha = Math.max(0, p.life / 30);
        });
        s.particles = s.particles.filter(p => p.life > 0);

        // --- 7. Rain and Cyber Storm generator ---
        s.rainDrops.forEach((drop) => {
          drop.y += drop.speed;
          drop.x -= 1; // sideways angle wind
          if (drop.y > 600) {
            drop.y = -10;
            drop.x = Math.random() * 800;
          }
        });
      }

      // --- RENDER STAGE ---
      ctx.fillStyle = '#050512';
      ctx.fillRect(0, 0, 800, 600);

      // Render weather rain drops
      ctx.strokeStyle = 'rgba(0, 255, 204, 0.25)';
      ctx.lineWidth = 1;
      stateRef.current.rainDrops.forEach((drop) => {
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - 1, drop.y + drop.length);
        ctx.stroke();
      });

      // Render destructibles
      stateRef.current.destructibles.forEach((dest) => {
        ctx.save();
        if (dest.type === 'barrel') {
          // Cylindrical explosive canister
          ctx.fillStyle = '#ff0055';
          ctx.strokeStyle = '#ef4444';
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#ff0055';
          ctx.beginPath();
          ctx.arc(dest.x, dest.y, dest.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Hazard stripe details
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(dest.x - dest.radius, dest.y);
          ctx.lineTo(dest.x + dest.radius, dest.y);
          ctx.stroke();
        } else {
          // Tech crates
          ctx.fillStyle = '#1e1b4b';
          ctx.strokeStyle = '#38bdf8';
          ctx.beginPath();
          ctx.rect(dest.x - dest.radius, dest.y - dest.radius, dest.radius * 2, dest.radius * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      });

      // Render Bullets with glowing trails
      stateRef.current.bullets.forEach((b) => {
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = b.color;

        ctx.beginPath();
        ctx.fillStyle = b.color;
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();

        // Render trail lines
        if (b.trail.length > 1) {
          ctx.beginPath();
          ctx.strokeStyle = b.color;
          ctx.globalAlpha = 0.4;
          ctx.moveTo(b.trail[0].x, b.trail[0].y);
          for (let i = 1; i < b.trail.length; i++) {
            ctx.lineTo(b.trail[i].x, b.trail[i].y);
          }
          ctx.stroke();
        }
        ctx.restore();
      });

      // Render Enemies
      stateRef.current.enemies.forEach((enemy) => {
        ctx.save();
        ctx.shadowBlur = 8;
        ctx.shadowColor = enemy.color;
        ctx.fillStyle = enemy.color;

        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2);
        ctx.fill();

        // Direction lines
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(enemy.x, enemy.y);
        ctx.lineTo(enemy.x + Math.cos(enemy.shootCooldown * 0.05) * enemy.radius, enemy.y + Math.sin(enemy.shootCooldown * 0.05) * enemy.radius);
        ctx.stroke();

        // Health bar mini overlay
        const barWidth = enemy.radius * 2;
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(enemy.x - enemy.radius, enemy.y - enemy.radius - 8, barWidth, 3);
        ctx.fillStyle = '#00ffcc';
        ctx.fillRect(enemy.x - enemy.radius, enemy.y - enemy.radius - 8, barWidth * (enemy.health / enemy.maxHealth), 3);

        ctx.restore();
      });

      // Render Companion Drones
      stateRef.current.drones.forEach((drone) => {
        ctx.save();
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#38bdf8';
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.arc(drone.x, drone.y, drone.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Render Colossal Boss "NEXUS Core Prime"
      if (stateRef.current.gameMode === 'boss' && stateRef.current.boss) {
        const boss = stateRef.current.boss;
        ctx.save();
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#ff0055';
        ctx.fillStyle = '#1e1b4b';
        ctx.strokeStyle = '#ff0055';
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.arc(boss.x, boss.y, boss.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Core central pulse
        ctx.fillStyle = boss.state === 'beam' ? '#ff0055' : '#00ffcc';
        ctx.beginPath();
        ctx.arc(boss.x, boss.y, boss.radius * 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Boss shielding circle
        if (boss.shield > 0) {
          ctx.strokeStyle = '#38bdf8';
          ctx.globalAlpha = 0.3 + Math.sin(boss.timer * 0.1) * 0.1;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(boss.x, boss.y, boss.radius + 15, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
      }

      // Render Particles
      stateRef.current.particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Render Player (Chassis / Summoned Vehicle)
      if (stateRef.current.gameState === 'playing') {
        const player = stateRef.current.player;
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.rotate(player.angle);

        // Apply distinct neon color based on vehicle or class
        let playerColor = currentClassStats.color;
        let shadowColor = currentClassStats.color;
        let pRadius = player.radius;

        if (player.vehicle === 'Mecha') {
          playerColor = '#f59e0b';
          shadowColor = '#f59e0b';
          pRadius = 24;
        }

        ctx.shadowBlur = 15;
        ctx.shadowColor = shadowColor;
        ctx.fillStyle = playerColor;

        if (player.isInfiltratorCloaked) {
          ctx.globalAlpha = 0.3; // semi-transparent cloak
        }

        // Render geometric body (triangular space-mech style)
        ctx.beginPath();
        ctx.moveTo(pRadius, 0);
        ctx.lineTo(-pRadius * 0.7, -pRadius * 0.7);
        ctx.lineTo(-pRadius * 0.4, 0);
        ctx.lineTo(-pRadius * 0.7, pRadius * 0.7);
        ctx.closePath();
        ctx.fill();

        // Thruster neon sparks
        if (stateRef.current.keys['w'] || stateRef.current.keys['s'] || stateRef.current.keys['a'] || stateRef.current.keys['d']) {
          ctx.fillStyle = '#ff0055';
          ctx.beginPath();
          ctx.arc(-pRadius - 2, 0, 5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animationId = requestAnimationFrame(loop);
    };

    animationId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mousedown', handleMouseDown);
      }
    };
  }, [activeClass, selectedWeapon]);

  return (
    <div className="bg-[#0f0f26] border border-gray-800 rounded-lg p-5 flex flex-col items-center">
      {/* Top statistics overview bar */}
      <div className="w-full max-w-[800px] flex flex-wrap justify-between items-center gap-4 bg-black/40 p-3 rounded mb-4 border border-gray-800 font-mono text-xs">
        <div className="flex gap-4">
          <div>PONTOS DE LUTA: <span className="text-[#00ffcc] font-bold">{score}</span></div>
          {gameMode === 'survival' && <div>ONDA: <span className="text-[#ff0055] font-bold">{wave}</span></div>}
          <div>CLASSE TÁTICA: <span className="text-yellow-400 font-bold uppercase">{activeClass}</span></div>
        </div>

        <div className="flex items-center gap-4">
          {/* Health indicator */}
          <div className="flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-[#ff0055] animate-pulse" />
            <div className="w-24 bg-gray-800 h-2 rounded overflow-hidden">
              <div className="bg-[#ff0055] h-full transition-all duration-300" style={{ width: `${health}%` }}></div>
            </div>
            <span className="text-[10px] text-gray-300 font-bold">{health}</span>
          </div>

          {/* Shields indicator */}
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-[#00ffcc]" />
            <div className="w-24 bg-gray-800 h-2 rounded overflow-hidden">
              <div className="bg-[#00ffcc] h-full transition-all duration-300" style={{ width: `${shield}%` }}></div>
            </div>
            <span className="text-[10px] text-gray-300 font-bold">{shield}</span>
          </div>
        </div>
      </div>

      {/* Main Play Arena Canvas screen */}
      <div className="relative w-full max-w-[800px] border-2 border-[#00ffcc]/30 rounded-lg overflow-hidden bg-black shadow-lg shadow-[#00ffcc]/5">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="block w-full h-[450px] sm:h-[500px] cursor-crosshair"
        />

        {/* Menu overlay screen */}
        {gameState === 'menu' && (
          <div className="absolute inset-0 bg-[#050512]/95 flex flex-col items-center justify-center text-center p-6">
            <h1 className="text-4xl text-[#00ffcc] font-mono font-black tracking-widest text-glow-neon uppercase mb-1">
              CYBER NEXUS
            </h1>
            <p className="text-xs text-[#ff0055] font-mono tracking-wider mb-6">OPERAÇÃO GHOST PROTOCOL // ANO 2189</p>

            <div className="space-y-3 w-64">
              <button
                onClick={() => startGame('survival')}
                className="w-full flex items-center justify-center gap-2 bg-[#00ffcc] hover:bg-[#00ffcc]/80 text-[#050512] font-mono text-xs py-2 px-4 rounded font-black tracking-wider transition uppercase shadow-lg shadow-[#00ffcc]/20"
              >
                <Play className="w-4 h-4 fill-current" /> Entrar no Modo Sobrevivência
              </button>
              <button
                onClick={() => startGame('boss')}
                className="w-full flex items-center justify-center gap-2 bg-[#ff0055] hover:bg-[#ff0055]/80 text-white font-mono text-xs py-2 px-4 rounded font-black tracking-wider transition uppercase shadow-lg shadow-[#ff0055]/20"
              >
                <ShieldAlert className="w-4 h-4" /> Batalha Chefe Gigante
              </button>
            </div>

            <div className="mt-8 border-t border-gray-800 pt-4 max-w-sm text-[10px] text-gray-500 font-mono leading-normal">
              Controles: <span className="text-white font-bold">WASD</span> para mover, <span className="text-white font-bold">MIRA</span> com cursor mouse, <span className="text-white font-bold">CLIQUE</span> para atirar, <span className="text-white font-bold">SHIFT</span> para Habilidade de Classe, <span className="text-white font-bold">ESPAÇO</span> para pilotar Mechas de Combate.
            </div>
          </div>
        )}

        {/* Gameover screen */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-center p-6">
            <h2 className="text-3xl text-[#ff0055] font-mono font-black text-glow-pink tracking-widest uppercase mb-1">
              CONEXÃO PERDIDA
            </h2>
            <p className="text-xs text-gray-400 font-mono uppercase mb-6">Seu chassi cibernético foi obliterado por drones do NEXUS</p>

            <button
              onClick={() => setGameState('menu')}
              className="flex items-center gap-2 bg-[#00ffcc] text-black font-mono font-bold text-xs py-2 px-6 rounded hover:bg-[#00ffcc]/80 transition uppercase"
            >
              <RotateCcw className="w-4 h-4" /> Reinicializar Simulador
            </button>
          </div>
        )}

        {/* Victory screen */}
        {gameState === 'win' && (
          <div className="absolute inset-0 bg-[#0f0f26]/95 flex flex-col items-center justify-center text-center p-6">
            <Sparkles className="w-12 h-12 text-[#00ffcc] mb-3 animate-bounce" />
            <h2 className="text-3xl text-[#00ffcc] font-mono font-black text-glow-neon tracking-widest uppercase mb-1">
              OPERAÇÃO CONCLUÍDA!
            </h2>
            <p className="text-xs text-gray-400 font-mono uppercase mb-6">NEXUS Prime Core offline. O Ghost Protocol recuperou o distrito.</p>

            <button
              onClick={() => setGameState('menu')}
              className="flex items-center gap-2 bg-[#ff0055] text-white font-mono font-bold text-xs py-2 px-6 rounded hover:bg-[#ff0055]/80 transition uppercase"
            >
              <RotateCcw className="w-4 h-4" /> Voltar ao Menu Principal
            </button>
          </div>
        )}

        {/* Giant Boss bar overlay */}
        {gameState === 'playing' && gameMode === 'boss' && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-64 sm:w-96 bg-black/70 p-2.5 rounded border border-[#ff0055]/50 text-center font-mono">
            <div className="text-[10px] text-red-500 font-bold uppercase tracking-widest mb-1 flex items-center justify-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" /> NEXUS PRIME CORE (BOSS)
            </div>
            <div className="w-full bg-gray-900 h-2.5 rounded overflow-hidden">
              <div className="bg-[#ff0055] h-full transition-all duration-300" style={{ width: `${(bossHealth / 1200) * 100}%` }}></div>
            </div>
            <span className="text-[9px] text-gray-400 mt-0.5 block">{bossHealth} / 1200 HP</span>
          </div>
        )}
      </div>

      {/* Skills controls indicator bar */}
      {gameState === 'playing' && (
        <div className="w-full max-w-[800px] mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="bg-black/30 p-2 rounded border border-gray-800 flex items-center justify-between">
            <span className="text-gray-400 uppercase">Habilidade SHIFT:</span>
            <span className="text-[#00ffcc] font-bold">
              {cooldown > 0 ? `RECARGA (${cooldown}s)` : 'DISPONÍVEL'}
            </span>
          </div>

          <div className="bg-black/30 p-2 rounded border border-gray-800 flex items-center justify-between">
            <span className="text-gray-400 uppercase">Veículo Ativo:</span>
            <span className="text-[#ffcc00] font-bold uppercase">
              {vehicleSummoned !== 'Nenhum' ? `${vehicleSummoned} (Espaço)` : 'Nenhum'}
            </span>
          </div>

          <button
            onClick={() => {
              cyberSynth.playError();
              setGameState('menu');
            }}
            className="bg-black/40 hover:bg-black/60 text-gray-400 p-2 rounded border border-gray-800 transition uppercase"
          >
            Sair do simulador
          </button>
        </div>
      )}
    </div>
  );
}
