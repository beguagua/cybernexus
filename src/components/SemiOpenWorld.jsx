import React, { useState, useEffect } from 'react';
import { cyberSynth } from '../utils/audio';
import { Compass, Navigation, Radio, Shield, AlertTriangle, Cpu, Bike, Flame, Sparkles } from 'lucide-react';

export default function SemiOpenWorld({ credits, setCredits, xp, setXp }) {
  const [sectors, setSectors] = useState([
    { id: 'S1', name: 'Downtown Grid', risk: 'Baixo', status: 'Infiltrado', x: 25, y: 30, resource: 'Célula de Energia', collected: false },
    { id: 'S2', name: 'Fábrica de Mechas S-9', risk: 'Crítico', status: 'Sob Controle NEXUS', x: 75, y: 25, resource: 'Chassi de Drone', collected: false },
    { id: 'S3', name: 'Distrito Portuário Sul', risk: 'Médio', status: 'Contestado', x: 45, y: 70, resource: 'Fibra de Carbono', collected: false },
    { id: 'S4', name: 'Núcleo Central de Processores', risk: 'Extremo', status: 'Fortaleza NEXUS', x: 80, y: 75, resource: 'Regulador de Plasma', collected: false },
  ]);

  const [selectedSector, setSelectedSector] = useState(sectors[0]);
  const [activeEvent, setActiveEvent] = useState(null);
  const [activeVehicle, setActiveVehicle] = useState('Nenhum'); // Motos futuristas, Tanques leves, Mechas, Helicópteros
  const [radarDegree, setRadarDegree] = useState(0);

  // Dynamic random events ticking
  const randomEvents = [
    { title: "SOBRECARGA DE NÚCLEO NEXUS", desc: "Instabilidade térmica detectada em Downtown Grid. Envie engenheiros para dissipar.", bonus: "Prêmio: +800 Créditos", action: "dissipar", value: 800 },
    { title: "EMBOSCADA DE DRONES", desc: "Comboio de suprimentos humano atacado por caças interceptadores NEXUS.", bonus: "Prêmio: +1500 XP", action: "ajudar", value: 1500 },
    { title: "TEMPESTADE MAGNÉTICA", desc: "Chuva eletrostática caindo sobre o Distrito Portuário. Escudos caídos.", bonus: "Sem penalidade. Ganho duplo de materiais.", action: "coletar", value: 300 }
  ];

  useEffect(() => {
    // Spin the radar scanner visual
    const interval = setInterval(() => {
      setRadarDegree(prev => (prev + 3) % 360);
    }, 40);

    // Occasional random cyberpunk event triggers
    const eventInterval = setInterval(() => {
      const luckyIndex = Math.floor(Math.random() * randomEvents.length);
      setActiveEvent(randomEvents[luckyIndex]);
      cyberSynth.playShieldUp();
    }, 15000);

    return () => {
      clearInterval(interval);
      clearInterval(eventInterval);
    };
  }, []);

  const handleScanSector = (sec) => {
    cyberSynth.playClick();
    setSelectedSector(sec);
  };

  const handleResolveEvent = () => {
    if (!activeEvent) return;
    cyberSynth.playLevelUp();
    if (activeEvent.action === 'dissipar' || activeEvent.action === 'coletar') {
      setCredits(prev => prev + activeEvent.value);
    } else {
      setXp(prev => prev + activeEvent.value);
    }
    setActiveEvent(null);
  };

  const handleSelectVehicle = (vehicle) => {
    cyberSynth.playHeal();
    setActiveVehicle(vehicle);
    cyberSynth.playShieldUp();
  };

  const collectResource = (secId) => {
    cyberSynth.playLevelUp();
    setSectors(prev => prev.map(s => s.id === secId ? { ...s, collected: true } : s));
    setCredits(prev => prev + 400);
    setXp(prev => prev + 600);
  };

  const vehiclesList = [
    { name: 'Moto Futurista Lightcycle', desc: 'Mobilidade ultrarápida com rastro de luz de neon.', icon: Bike, speed: '+120% Velocidade' },
    { name: 'Mecha Titã M-IV', desc: 'Blindagem pesada equipada com canhões duplos de fótons.', icon: Cpu, speed: '+250% Defesa' },
    { name: 'Tanque Leve de Plasma', desc: 'Artilharia móvel de médio alcance contra bipes inimigos.', icon: Flame, speed: '+180% Dano de Área' },
    { name: 'Helicóptero Apex Stealth', desc: 'Suporte aéreo com metralhadoras rotativas de laser.', icon: Navigation, speed: '+100% Exploração' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Neo-Detroit Sector Hologram Map */}
      <div className="lg:col-span-8 bg-[#0f0f26] border border-[#00ffcc]/30 rounded-lg p-5 relative cyber-corners flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
            <span className="flex items-center gap-2 text-glow-neon text-[#00ffcc] font-mono tracking-widest text-sm">
              <Compass className="w-4 h-4 animate-spin" /> MAPA HOLOGRÁFICO DE NEO-DETROIT (2189)
            </span>
            <span className="text-xs font-mono text-gray-400">VEÍCULO ATIVO: <span className="text-[#00ffcc] font-bold uppercase">{activeVehicle}</span></span>
          </div>

          {/* Interactive Tactical Radar Screen */}
          <div className="relative h-[360px] bg-black/80 rounded border border-gray-800 overflow-hidden flex items-center justify-center cyber-grid">
            {/* Radar sweep lines */}
            <div
              style={{ transform: `rotate(${radarDegree}deg)` }}
              className="absolute w-[600px] h-[600px] bg-gradient-to-r from-[#00ffcc]/15 via-transparent to-transparent origin-center pointer-events-none rounded-full"
            ></div>
            {/* concentric rings */}
            <div className="absolute w-[280px] h-[280px] rounded-full border border-[#00ffcc]/10 pointer-events-none"></div>
            <div className="absolute w-[180px] h-[180px] rounded-full border border-[#00ffcc]/5 pointer-events-none"></div>
            <div className="absolute w-[80px] h-[80px] rounded-full border border-[#00ffcc]/10 pointer-events-none"></div>

            {/* Sectors Markers */}
            {sectors.map((sec) => (
              <button
                key={sec.id}
                onClick={() => handleScanSector(sec)}
                style={{ left: `${sec.x}%`, top: `${sec.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-30"
              >
                <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center animate-pulse ${
                  sec.risk === 'Extremo' ? 'bg-[#ff0055]' : sec.risk === 'Crítico' ? 'bg-[#ffcc00]' : 'bg-[#00ffcc]'
                }`}>
                  <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                </div>
                {/* Sector tooltip */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-[#0a0a16] border border-gray-800 text-[10px] font-mono px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap text-white">
                  {sec.name} ({sec.risk})
                </div>
              </button>
            ))}

            {/* Radar Center Signal */}
            <div className="absolute w-2 h-2 bg-[#ff0055] rounded-full"></div>
          </div>
        </div>

        {/* Sector Details Card */}
        <div className="mt-4 p-4 bg-black/50 rounded border border-[#00ffcc]/20 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div>
            <span className="text-[10px] text-gray-400 font-mono block uppercase">SUTIÃ SETORIAL SELECIONADO</span>
            <span className="text-sm text-[#00ffcc] font-mono font-bold">{selectedSector.name}</span>
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-mono block">GRAU DE RISCO / STATUS</span>
            <span className="text-xs font-mono font-semibold">
              <span className={selectedSector.risk === 'Extremo' || selectedSector.risk === 'Crítico' ? 'text-[#ff0055]' : 'text-[#ffcc00]'}>{selectedSector.risk}</span>
              <span className="text-gray-400"> - {selectedSector.status}</span>
            </span>
          </div>
          <div className="flex justify-end gap-2">
            {!selectedSector.collected ? (
              <button
                onClick={() => collectResource(selectedSector.id)}
                className="bg-[#00ffcc]/10 hover:bg-[#00ffcc]/20 border border-[#00ffcc] text-[#00ffcc] font-mono text-[11px] py-1.5 px-3 rounded tracking-wider transition uppercase"
              >
                Scan & Coletar {selectedSector.resource}
              </button>
            ) : (
              <span className="text-xs text-gray-400 font-mono italic">✓ Escaneado e Extraído</span>
            )}
          </div>
        </div>
      </div>

      {/* Cybernetic Dynamic Events and Summonable Vehicles */}
      <div className="lg:col-span-4 space-y-6">
        {/* Dynamic event ticker */}
        {activeEvent ? (
          <div className="bg-gradient-to-r from-[#ff0055]/30 to-[#0f0f26] border border-[#ff0055] rounded-lg p-5 animate-pulse">
            <div className="flex items-center gap-2 text-[#ff0055] font-mono font-bold text-xs tracking-wider uppercase mb-2">
              <AlertTriangle className="w-4 h-4" /> EVENTO EM TEMPO REAL DETECTADO!
            </div>
            <h4 className="text-sm text-white font-mono font-bold mb-1">{activeEvent.title}</h4>
            <p className="text-xs text-gray-300 font-mono leading-relaxed mb-4">{activeEvent.desc}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#00ffcc] font-mono font-bold">{activeEvent.bonus}</span>
              <button
                onClick={handleResolveEvent}
                className="bg-[#ff0055] hover:bg-[#ff0055]/80 text-white font-mono text-xs py-1.5 px-3 rounded uppercase transition"
              >
                Intervir
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-[#0f0f26] border border-gray-800 rounded-lg p-5">
            <span className="flex items-center gap-2 text-[#00ffcc] font-mono text-xs mb-1 uppercase">
              <Radio className="w-4 h-4 text-[#00ffcc]" /> Monitor de Frequências
            </span>
            <p className="text-[11px] font-mono text-gray-400">Buscando por anomalias e infiltrações na rede central de Neo-Detroit... Sem incidentes reportados no momento.</p>
          </div>
        )}

        {/* Summonable Vehicles section */}
        <div className="bg-[#0f0f26] border border-[#ffcc00]/30 rounded-lg p-5 cyber-corners">
          <div className="text-[#ffcc00] font-mono text-sm tracking-wider mb-4 border-b border-gray-800 pb-2 uppercase flex items-center gap-2">
            <Bike className="w-4 h-4" /> Garagem de Veículos Futuristas
          </div>

          <div className="space-y-3">
            {vehiclesList.map((vehicle) => {
              const Icon = vehicle.icon;
              const isEquipped = activeVehicle === vehicle.name;
              return (
                <div
                  key={vehicle.name}
                  onClick={() => handleSelectVehicle(vehicle.name)}
                  className={`p-3 rounded border cursor-pointer transition flex gap-3 items-start ${
                    isEquipped ? 'bg-[#ffcc00]/10 border-[#ffcc00]' : 'bg-black/40 border-gray-800 hover:border-[#ffcc00]/50'
                  }`}
                >
                  <div className={`p-2 rounded ${isEquipped ? 'bg-[#ffcc00]/20 text-[#ffcc00]' : 'bg-gray-800 text-gray-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-white">{vehicle.name}</span>
                      {isEquipped && <span className="text-[9px] bg-[#ffcc00] text-black font-bold font-mono px-1.5 rounded">PILOTANDO</span>}
                    </div>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{vehicle.desc}</p>
                    <span className="text-[10px] text-[#ff0055] font-mono font-semibold block mt-1">{vehicle.speed}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
