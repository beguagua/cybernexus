import React, { useState } from 'react';
import { INITIAL_PLAYER_STATE, CLASSES_INFO } from './utils/gameState';
import { cyberSynth } from './utils/audio';

// Components imports
import CampaignView from './components/CampaignView';
import SemiOpenWorld from './components/SemiOpenWorld';
import CoopView from './components/CoopView';
import PvpView from './components/PvpView';
import SocialView from './components/SocialView';
import ArsenalView from './components/ArsenalView';
import ProgressionView from './components/ProgressionView';
import GameView from './components/GameView';

import { Shield, Volume2, VolumeX, Swords, Award, Zap, Compass, Users, Globe, Wrench, PlayCircle } from 'lucide-react';

export default function App() {
  const [playerState, setPlayerState] = useState(INITIAL_PLAYER_STATE);
  const [credits, setCredits] = useState(INITIAL_PLAYER_STATE.credits);
  const [xp, setXp] = useState(INITIAL_PLAYER_STATE.xp);
  const [level, setLevel] = useState(INITIAL_PLAYER_STATE.level);
  const [selectedClass, setSelectedClass] = useState(INITIAL_PLAYER_STATE.selectedClass);
  const [activeTab, setActiveTab] = useState('simulador'); // 'campanha', 'mundo', 'coop', 'pvp', 'social', 'armaria', 'progressao', 'simulador'
  const [muted, setMuted] = useState(false);

  const handleMuteToggle = () => {
    const isMuted = cyberSynth.toggleMute();
    setMuted(isMuted);
  };

  const handleXpGain = (gained) => {
    let nextXp = xp + gained;
    let nextLevel = level;
    const req = INITIAL_PLAYER_STATE.xpToNext;

    if (nextXp >= req) {
      nextXp -= req;
      nextLevel += 1;
      cyberSynth.playLevelUp();
    }
    setXp(nextXp);
    setLevel(nextLevel);
  };

  const handleCreditsGain = (gained) => {
    setCredits(prev => prev + gained);
  };

  const handleTabChange = (tabName) => {
    cyberSynth.playClick();
    setActiveTab(tabName);
  };

  const menuTabs = [
    { id: 'simulador', label: '🎮 Simulador Combat', icon: PlayCircle },
    { id: 'campanha', label: '🎬 Campanha', icon: Award },
    { id: 'mundo', label: '🌍 Mundo Aberto', icon: Compass },
    { id: 'coop', label: '🤝 Coop 4P', icon: Users },
    { id: 'pvp', label: '⚔️ PvP 5x5', icon: Swords },
    { id: 'armaria', label: '🔧 Armaria', icon: Wrench },
    { id: 'progressao', label: '⚡ Árvore Habilidades', icon: Zap },
    { id: 'social', label: '👑 Guilda & Trade', icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-[#050512] cyber-grid cyber-scanlines flex flex-col">
      {/* Upper Tech HUD bar */}
      <header className="bg-[#0b0b1e]/90 border-b border-[#00ffcc]/30 backdrop-blur sticky top-0 z-50 p-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Logo Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#ff0055]/10 border border-[#ff0055] flex items-center justify-center text-[#ff0055] font-black font-mono tracking-tighter text-lg animate-pulse">
              CN
            </div>
            <div>
              <h1 className="text-xl font-bold font-cyber text-white tracking-wider flex items-center gap-2">
                CYBER NEXUS <span className="text-[10px] text-gray-500 font-mono tracking-normal">v2.1.89</span>
              </h1>
              <p className="text-[10px] text-[#00ffcc] font-mono uppercase tracking-widest">
                Ghost Protocol Elite Unit Online
              </p>
            </div>
          </div>

          {/* Central stats */}
          <div className="flex flex-wrap items-center justify-center gap-6">

            {/* Level & XP progression bar */}
            <div className="flex items-center gap-2.5 font-mono">
              <div className="text-right">
                <div className="text-[10px] text-gray-400">NÍVEL ATUAL</div>
                <div className="text-xs text-[#00ffcc] font-bold">LVL {level}</div>
              </div>
              <div className="w-24 sm:w-32 bg-black/60 h-2.5 rounded border border-gray-800 overflow-hidden relative">
                <div className="bg-gradient-to-r from-[#00ffcc] to-[#0066ff] h-full transition-all duration-300" style={{ width: `${(xp / INITIAL_PLAYER_STATE.xpToNext) * 100}%` }}></div>
              </div>
              <div className="text-[10px] text-gray-400">{(xp / 1000).toFixed(1)}k/10k</div>
            </div>

            {/* Credits Counter */}
            <div className="font-mono text-center">
              <div className="text-[10px] text-gray-400">CRÉDITOS GHOST</div>
              <div className="text-xs text-yellow-400 font-bold flex items-center justify-center gap-0.5">
                {credits.toLocaleString()} <span className="text-yellow-500 text-[10px]">¢</span>
              </div>
            </div>

            {/* Active Class */}
            <div className="font-mono text-center hidden sm:block">
              <div className="text-[10px] text-gray-400">CLASSE SELECIONADA</div>
              <div className="text-xs text-[#ff0055] font-bold uppercase">{selectedClass}</div>
            </div>
          </div>

          {/* Audio toggle button */}
          <button
            onClick={handleMuteToggle}
            className="p-2 bg-black/40 hover:bg-[#00ffcc]/10 border border-[#00ffcc]/30 rounded text-[#00ffcc] transition"
            title={muted ? "Unmute Sound Synthesizer" : "Mute Sound Synthesizer"}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Primary Subnavigation Tab bar */}
      <nav className="bg-[#0c0c24] border-b border-gray-800 p-2 overflow-x-auto whitespace-nowrap">
        <div className="max-w-7xl mx-auto flex gap-2">
          {menuTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-bold tracking-wider uppercase transition border ${
                  active
                    ? 'bg-[#ff0055] border-[#ff0055] text-white shadow-md shadow-[#ff0055]/15'
                    : 'bg-black/30 border-gray-900 text-gray-400 hover:border-gray-800 hover:text-gray-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content viewport */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-6">

        {/* Render Tab Views dynamically based on state */}
        <div className="transition-opacity duration-300">

          {activeTab === 'simulador' && (
            <GameView
              activeClass={selectedClass}
              onXpGain={handleXpGain}
              onCreditsGain={handleCreditsGain}
            />
          )}

          {activeTab === 'campanha' && (
            <CampaignView
              credits={credits}
              setCredits={setCredits}
              xp={xp}
              setXp={setXp}
              onXpGain={handleXpGain}
              onCreditsGain={handleCreditsGain}
              onPlaySurvival={() => setActiveTab('simulador')}
              onPlayBoss={() => setActiveTab('simulador')}
            />
          )}

          {activeTab === 'mundo' && (
            <SemiOpenWorld
              credits={credits}
              setCredits={setCredits}
              xp={xp}
              setXp={setXp}
            />
          )}

          {activeTab === 'coop' && (
            <CoopView />
          )}

          {activeTab === 'pvp' && (
            <PvpView />
          )}

          {activeTab === 'armaria' && (
            <ArsenalView />
          )}

          {activeTab === 'progressao' && (
            <ProgressionView
              level={level}
              xp={xp}
              setXp={setXp}
              credits={credits}
              setCredits={setCredits}
              activeClass={selectedClass}
              setActiveClass={setSelectedClass}
            />
          )}

          {activeTab === 'social' && (
            <SocialView
              credits={credits}
              setCredits={setCredits}
            />
          )}

        </div>
      </main>

      {/* Cyberpunk Status Footer */}
      <footer className="bg-black/80 border-t border-gray-900 p-4 text-center text-xs font-mono text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; 2189 GHOST PROTOCOL ALLIANCE. ALL RIGHTS RESERVED.</span>
          <span className="text-[#00ffcc] tracking-widest animate-cyber-blink">STATUS: NEXUS ENCRYPTION DETECTED // DEFEND EARTH</span>
        </div>
      </footer>
    </div>
  );
}
