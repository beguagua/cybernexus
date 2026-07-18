import React, { useState, useEffect } from 'react';
import { cyberSynth } from '../utils/audio';
import { Award, Shield, Swords, RefreshCw, BarChart2, Radio } from 'lucide-react';

export default function PvpView() {
  const [matchSimulating, setMatchSimulating] = useState(false);
  const [scoreRed, setScoreRed] = useState(0);
  const [scoreBlue, setScoreBlue] = useState(0);
  const [logs, setLogs] = useState([
    "[SISTEMA] Conectado ao servidor de Matchmaking PVP 5x5 Central-S1.",
    "[INFORMAÇÃO] Buscando oponentes da guilda concorrente..."
  ]);

  const pvpScenarios = [
    { log: "Ghost_v12 flanqueou a rampa central e abateu Sniper_NEXUS com um tiro de precisão.", redInc: 0, blueInc: 1 },
    { log: "Sua guilda capturou a Célula de Dados B. Sincronização em 100%.", redInc: 0, blueInc: 3 },
    { log: "NEXUS_Operative plantou barreira e neutralizou Dr_Nano_9.", redInc: 1, blueInc: 0 },
    { log: "Infiltrador executou contra-ataque silencioso no gerador de escudos inimigo.", redInc: 0, blueInc: 2 }
  ];

  useEffect(() => {
    let timer;
    if (matchSimulating) {
      timer = setInterval(() => {
        const scenario = pvpScenarios[Math.floor(Math.random() * pvpScenarios.length)];
        setScoreBlue(prev => prev + scenario.blueInc);
        setScoreRed(prev => prev + scenario.redInc);
        setLogs(prev => [`[MATCH] ${scenario.log}`, ...prev.slice(0, 8)]);
        cyberSynth.playLaser();
      }, 3000);
    }
    return () => clearInterval(timer);
  }, [matchSimulating]);

  const toggleSimulate = () => {
    cyberSynth.playClick();
    if (!matchSimulating) {
      setScoreBlue(0);
      setScoreRed(0);
      setLogs(["[PARTIDA] Iniciando partida rápida simulada de PvP 5x5!", ...logs]);
      setMatchSimulating(true);
    } else {
      setMatchSimulating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Matchmaking Arena */}
      <div className="lg:col-span-8 bg-[#0f0f26] border border-[#00ffcc]/30 rounded-lg p-5 relative cyber-corners">
        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
          <span className="flex items-center gap-2 text-glow-neon text-[#00ffcc] font-mono tracking-widest text-sm">
            <Swords className="w-4 h-4" /> SIMULADOR ARENA PvP TÁTICO 5x5
          </span>
          <span className="text-xs font-mono text-gray-400">MODO: <span className="text-[#ff0055] font-bold">CONTROLE DE ZONAS</span></span>
        </div>

        {/* Live Score Board */}
        <div className="bg-black/60 rounded p-6 border border-gray-800 flex justify-around items-center text-center relative overflow-hidden">
          <div>
            <div className="text-xs text-blue-400 font-mono tracking-widest mb-1 uppercase">UNIDADE GHOST</div>
            <div className="text-4xl text-blue-400 font-mono font-black">{scoreBlue}</div>
          </div>
          <div className="text-xs text-gray-500 font-mono font-bold">VS</div>
          <div>
            <div className="text-xs text-red-500 font-mono tracking-widest mb-1 uppercase">OPONENTES</div>
            <div className="text-4xl text-red-500 font-mono font-black">{scoreRed}</div>
          </div>
        </div>

        {/* Simulated Play Log */}
        <div className="mt-4 bg-black/80 rounded p-4 h-48 overflow-y-auto font-mono text-xs text-gray-400 space-y-2">
          {logs.map((log, i) => (
            <div key={i} className={`border-l-2 pl-2 ${
              log.includes('GHOST') || log.includes('blueInc') || log.includes('Sua guilda') ? 'border-blue-500 text-blue-300' :
              log.includes('NEXUS') ? 'border-red-500 text-red-300' : 'border-gray-800 text-gray-400'
            }`}>
              {log}
            </div>
          ))}
        </div>

        {/* Control Button */}
        <div className="mt-4 flex justify-end">
          <button
            onClick={toggleSimulate}
            className={`font-mono text-xs py-2 px-6 rounded font-bold tracking-wider transition uppercase ${
              matchSimulating
                ? 'bg-[#ff0055] text-white hover:bg-[#ff0055]/80'
                : 'bg-[#00ffcc] text-black hover:bg-[#00ffcc]/80'
            }`}
          >
            {matchSimulating ? 'PAUSAR SPECTATOR' : 'SIMULAR PARTIDA PvP'}
          </button>
        </div>
      </div>

      {/* PVP Statistics */}
      <div className="lg:col-span-4 bg-[#0f0f26] border border-gray-800 rounded-lg p-5">
        <div className="text-[#ffcc00] font-mono text-xs tracking-wider mb-4 border-b border-gray-800 pb-2 uppercase flex items-center gap-2">
          <BarChart2 className="w-4 h-4" /> PERFORMANCE GLOBAL (PvP)
        </div>

        <div className="space-y-4 font-mono text-xs text-gray-400">
          <div>
            <div className="flex justify-between mb-1">
              <span>TAXA DE VITÓRIA GERAL</span>
              <span className="text-[#00ffcc]">62.4%</span>
            </div>
            <div className="w-full bg-black h-2 rounded overflow-hidden">
              <div className="bg-[#00ffcc] h-full" style={{ width: '62%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>TAXA DE K/D</span>
              <span className="text-[#ff0055]">1.85</span>
            </div>
            <div className="w-full bg-black h-2 rounded overflow-hidden">
              <div className="bg-[#ff0055] h-full" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div className="bg-black/30 p-3 rounded border border-gray-800 text-[10px] space-y-1">
            <div className="text-white font-bold uppercase mb-1">🔥 PATENTE: CAPITÃO NEXUS III</div>
            <div>Temporada Atual: Cyber Genesis</div>
            <div>Próximo Rank: Almirante Fantasma (+450 RP)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
