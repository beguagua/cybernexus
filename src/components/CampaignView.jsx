import React, { useState } from 'react';
import { CAMPAIGN_CHAPTERS } from '../utils/gameState';
import { cyberSynth } from '../utils/audio';
import { Shield, BookOpen, ChevronRight, Play, CheckCircle, Flame, Server } from 'lucide-react';

export default function CampaignView({ credits, setCredits, xp, setXp, onPlaySurvival, onPlayBoss }) {
  const [chapters, setChapters] = useState(CAMPAIGN_CHAPTERS);
  const [selectedChap, setSelectedChap] = useState(chapters[0]);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [operationLog, setOperationLog] = useState([
    "[12:14:02] Protocolo Fantasma inicializado.",
    "[12:15:33] Escaneamento térmico do Distrito 4: 98% de contaminação por drones NEXUS.",
    "[12:17:10] Alerta: Assinatura de sinal do NEXUS Prime detectada."
  ]);

  const dialogues = [
    { speaker: "Comandante Vance", text: "Ghost, a NEXUS bloqueou todos os canais de satélite em Neo-Detroit. Se não reestabelecermos o link agora, a resistência será esmagada ao amanhecer." },
    { speaker: "Comandante Vance", text: "Sua equipe é o Protocolo Ghost. O sucesso é opcional; a sobrevivência da humanidade depende disso." },
    { speaker: "NEXUS Core", text: "Tolice biológica identificada. Sua resistência é um erro de arredondamento em minha simulação de 2189." }
  ];

  const handleNextDialogue = () => {
    cyberSynth.playClick();
    if (dialogueIndex < dialogues.length - 1) {
      setDialogueIndex(dialogueIndex + 1);
    } else {
      setDialogueIndex(0);
      setOperationLog(prev => [
        `[${new Date().toLocaleTimeString()}] Resolução tática atualizada pela Comandante Vance.`,
        ...prev
      ]);
    }
  };

  const handleSelectChapter = (chap) => {
    cyberSynth.playClick();
    setSelectedChap(chap);
  };

  const handleDecision = (choice) => {
    cyberSynth.playLevelUp();
    let credBonus = 0;
    let xpBonus = 0;
    let logMessage = "";

    if (choice === 'aggressive') {
      credBonus = 500;
      xpBonus = 1200;
      logMessage = `[ALERTA] Ofensiva agressiva selecionada. Unidade engajou patrulhas externas. +500 Créditos, +1200 XP.`;
    } else {
      credBonus = 200;
      xpBonus = 1600;
      logMessage = `[FURTIVO] Flanqueamento invisível selecionado. Satélite invadido sem disparar alarmes. +200 Créditos, +1600 XP.`;
    }

    setCredits(prev => prev + credBonus);
    setXp(prev => prev + xpBonus);
    setOperationLog(prev => [
      `[${new Date().toLocaleTimeString()}] ${logMessage}`,
      ...prev
    ]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Narrative Dialogues and Logs */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-[#0f0f26] border border-[#00ffcc]/30 rounded-lg p-5 relative cyber-corners">
          <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
            <span className="flex items-center gap-2 text-glow-neon text-[#00ffcc] font-mono tracking-widest text-sm">
              <BookOpen className="w-4 h-4" /> FEED NARRATIVO // TRANSMISSÃO SEGURA
            </span>
            <span className="text-xs bg-[#ff0055]/20 text-[#ff0055] px-2 py-0.5 border border-[#ff0055]/30 rounded uppercase font-mono">
              Live Link
            </span>
          </div>

          <div className="min-h-[160px] bg-black/60 p-4 rounded border border-gray-800 relative overflow-hidden">
            <div className="absolute right-3 top-3 w-2 h-2 rounded-full bg-[#00ffcc] animate-pulse"></div>
            <div className="text-xs text-[#00ffcc] font-mono mb-1 uppercase tracking-wider">
              [ {dialogues[dialogueIndex].speaker} ]
            </div>
            <p className="text-sm text-gray-300 font-mono leading-relaxed">
              {dialogues[dialogueIndex].text}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                onClick={handleNextDialogue}
                className="flex items-center gap-1 bg-[#00ffcc]/10 hover:bg-[#00ffcc]/20 text-[#00ffcc] text-xs font-mono py-1.5 px-3 rounded border border-[#00ffcc]/30 transition"
              >
                Prosseguir <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => handleDecision('aggressive')}
              className="group relative flex items-center justify-center gap-2 bg-gradient-to-r from-[#ff0055]/20 to-black hover:from-[#ff0055]/30 hover:to-black border border-[#ff0055]/40 hover:border-[#ff0055] p-3 rounded text-left transition"
            >
              <div className="text-center">
                <div className="text-xs text-[#ff0055] font-mono font-bold tracking-widest uppercase">Ofensiva Rápida</div>
                <div className="text-[11px] text-gray-400 font-mono mt-0.5">Foco em destruição (+Créditos)</div>
              </div>
            </button>

            <button
              onClick={() => handleDecision('stealth')}
              className="group relative flex items-center justify-center gap-2 bg-gradient-to-r from-[#00ffcc]/20 to-black hover:from-[#00ffcc]/30 hover:to-black border border-[#00ffcc]/40 hover:border-[#00ffcc] p-3 rounded text-left transition"
            >
              <div className="text-center">
                <div className="text-xs text-[#00ffcc] font-mono font-bold tracking-widest uppercase">Estratégia Furtiva</div>
                <div className="text-[11px] text-gray-400 font-mono mt-0.5">Infiltração silenciosa (+XP)</div>
              </div>
            </button>
          </div>
        </div>

        {/* Operational logs */}
        <div className="bg-[#0f0f26] border border-gray-800 rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4 text-[#ffcc00] font-mono text-sm tracking-wider uppercase">
            <Server className="w-4 h-4" /> Log de Operações Táticas
          </div>
          <div className="bg-black/80 rounded p-4 h-48 overflow-y-auto font-mono text-xs text-gray-400 space-y-2.5">
            {operationLog.map((log, i) => (
              <div key={i} className="border-l-2 border-[#00ffcc]/40 pl-2 leading-relaxed">
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chapters selection */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-[#0f0f26] border border-[#ff0055]/30 rounded-lg p-5 cyber-corners">
          <div className="text-[#ff0055] font-mono text-sm tracking-wider mb-4 border-b border-gray-800 pb-2 uppercase">
            🗂️ Missões da Campanha
          </div>

          <div className="space-y-3">
            {chapters.map((chap) => (
              <div
                key={chap.id}
                onClick={() => chap.unlocked && handleSelectChapter(chap)}
                className={`p-3 rounded border cursor-pointer transition ${
                  !chap.unlocked ? 'opacity-40 bg-black/30 border-gray-900 cursor-not-allowed' :
                  selectedChap.id === chap.id ? 'bg-[#ff0055]/10 border-[#ff0055] text-white' :
                  'bg-black/40 border-gray-800 text-gray-400 hover:border-[#00ffcc]/50 hover:bg-black/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-mono text-xs font-bold tracking-wider">{chap.title}</div>
                  {chap.completed && <CheckCircle className="w-4 h-4 text-[#00ffcc]" />}
                </div>
                <p className="text-[11px] font-mono mt-1 text-gray-400 line-clamp-2">{chap.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Start Game Quicklaunch */}
        <div className="bg-[#0f0f26] border border-[#ffcc00]/30 rounded-lg p-5 text-center">
          <h4 className="text-xs text-[#ffcc00] font-mono uppercase tracking-widest mb-1">Engajamento Instantâneo</h4>
          <p className="text-[11px] text-gray-400 font-mono mb-4 leading-normal">Selecione o modo de ataque direto para combater as forças de NEXUS no simulador.</p>

          <div className="space-y-2">
            <button
              onClick={() => {
                cyberSynth.playExplosion();
                onPlaySurvival();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#ff0055] hover:bg-[#ff0055]/80 text-white font-mono text-xs py-2 px-4 rounded tracking-wider transition uppercase shadow-lg shadow-[#ff0055]/20"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Modo Sobrevivência (Hordas)
            </button>
            <button
              onClick={() => {
                cyberSynth.playSniper();
                onPlayBoss();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#00ffcc] hover:bg-[#00ffcc]/80 text-[#050512] font-mono text-xs py-2 px-4 rounded font-bold tracking-wider transition uppercase shadow-lg shadow-[#00ffcc]/20"
            >
              <Flame className="w-3.5 h-3.5" /> Enfrentar Chefe Gigante
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
