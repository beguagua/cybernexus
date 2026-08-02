import React, { useState } from 'react';
import { cyberSynth } from '../utils/audio';
import { Users, Shield, Heart, Zap, Crosshair, HelpCircle, CheckCircle } from 'lucide-react';

export default function CoopView() {
  const [ready, setReady] = useState(false);
  const [selectedMission, setSelectedMission] = useState('Fortaleza de Silício');
  const [squad, setSquad] = useState([
    { name: 'Ghost_v12', class: 'Assalto', ping: '12ms', status: 'LÍDER', level: 42, icon: Crosshair },
    { name: 'Neon_Spectre', class: 'Sniper', ping: '24ms', status: 'PRONTO', level: 38, icon: Crosshair },
    { name: 'Dr_Nano_9', class: 'Médico', ping: '18ms', status: 'PRONTO', level: 50, icon: Heart },
    { name: 'Cypher_B', class: 'Engenheiro', ping: '31ms', status: 'PRONTO', level: 27, icon: Zap }
  ]);

  const handleToggleReady = () => {
    cyberSynth.playClick();
    setReady(!ready);
    cyberSynth.playShieldUp();
  };

  const handleSelectMission = (mission) => {
    cyberSynth.playHover();
    setSelectedMission(mission);
  };

  const missions = [
    { name: 'Fortaleza de Silício', reward: '7500 Créditos', difficulty: 'DIFÍCIL' },
    { name: 'Reator Subterrâneo', reward: '5400 Créditos', difficulty: 'MÉDIO' },
    { name: 'Operação Fim do Mundo', reward: '12000 Créditos', difficulty: 'GHOST' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Squad assembly panel */}
      <div className="lg:col-span-8 bg-[#0f0f26] border border-[#00ffcc]/30 rounded-lg p-5 relative cyber-corners">
        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
          <span className="flex items-center gap-2 text-glow-neon text-[#00ffcc] font-mono tracking-widest text-sm">
            <Users className="w-4 h-4" /> REUNIÃO DE ESQUADRÃO (4/4 CO-OP COOPERAÇÃO)
          </span>
          <span className="text-xs font-mono text-gray-400">Canal de Voz: <span className="text-[#00ffcc]">CRIPTOGRAFADO</span></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {squad.map((member, idx) => (
            <div key={idx} className="bg-black/40 border border-gray-800 p-4 rounded flex items-center justify-between hover:border-[#00ffcc]/30 transition">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#12122c] border border-gray-700 flex items-center justify-center text-[#00ffcc] text-xs font-bold font-mono">
                  Lvl {member.level}
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white flex items-center gap-1">
                    {member.name}
                  </div>
                  <div className="text-[10px] text-gray-400 font-mono">
                    Classe: <span className="text-[#ff0055]">{member.class}</span> | Latência: {member.ping}
                  </div>
                </div>
              </div>
              <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded border ${
                member.status === 'LÍDER' ? 'bg-[#ffcc00]/20 border-[#ffcc00] text-[#ffcc00]' : 'bg-[#00ffcc]/20 border-[#00ffcc] text-[#00ffcc]'
              }`}>
                {member.status}
              </span>
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="mt-6 border-t border-gray-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[10px] text-gray-400 font-mono block">MISSÃO EM DESTAQUE</span>
            <span className="text-xs text-white font-mono font-bold">{selectedMission}</span>
          </div>

          <button
            onClick={handleToggleReady}
            className={`w-full sm:w-auto font-mono text-xs py-2 px-6 rounded font-bold tracking-widest transition uppercase ${
              ready
                ? 'bg-[#00ffcc] text-black hover:bg-[#00ffcc]/80 shadow-lg shadow-[#00ffcc]/20'
                : 'bg-transparent border border-[#ff0055] text-[#ff0055] hover:bg-[#ff0055]/10'
            }`}
          >
            {ready ? '✓ PRONTO PARA COMBATENTE' : 'SINALIZAR PRONTIDÃO'}
          </button>
        </div>
      </div>

      {/* Campaign / Mission difficulty Selector */}
      <div className="lg:col-span-4 bg-[#0f0f26] border border-gray-800 rounded-lg p-5">
        <div className="text-[#ff0055] font-mono text-xs tracking-wider mb-4 border-b border-gray-800 pb-2 uppercase">
          🛡️ OPERAÇÕES DISPONÍVEIS
        </div>

        <div className="space-y-3">
          {missions.map((m) => (
            <div
              key={m.name}
              onClick={() => handleSelectMission(m.name)}
              className={`p-3 rounded border cursor-pointer transition ${
                selectedMission === m.name ? 'bg-[#ff0055]/10 border-[#ff0055]' : 'bg-black/40 border-gray-800 hover:border-[#00ffcc]/30'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono font-bold text-white">{m.name}</span>
                <span className={`text-[9px] font-bold font-mono px-1.5 rounded ${
                  m.difficulty === 'DIFÍCIL' ? 'bg-[#ffcc00] text-black' : m.difficulty === 'GHOST' ? 'bg-[#ff0055] text-white' : 'bg-gray-800 text-gray-400'
                }`}>
                  {m.difficulty}
                </span>
              </div>
              <div className="text-[10px] text-gray-400 font-mono">Recompensa: <span className="text-[#00ffcc]">{m.reward}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
