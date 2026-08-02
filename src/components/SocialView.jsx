import React, { useState } from 'react';
import { COMMODITIES } from '../utils/gameState';
import { cyberSynth } from '../utils/audio';
import { Globe, DollarSign, ArrowUp, ArrowDown, Users, Shield, Award, Sparkles } from 'lucide-react';

export default function SocialView({ credits, setCredits }) {
  const [market, setMarket] = useState(COMMODITIES);
  const [successMsg, setSuccessMsg] = useState("");

  const handleBuy = (item) => {
    if (credits < item.price) {
      cyberSynth.playError();
      setSuccessMsg("❌ Créditos insuficientes na conta tática!");
      return;
    }
    cyberSynth.playLevelUp();
    setCredits(prev => prev - item.price);
    setSuccessMsg(`✓ Adquirido: 1x ${item.name} por ${item.price} Créditos.`);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const handleSell = (item) => {
    cyberSynth.playHeal();
    setCredits(prev => prev + item.price);
    setSuccessMsg(`✓ Negociado: Vendeu 1x ${item.name} por ${item.price} Créditos.`);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const guildMembers = [
    { name: "Alpha_Ghost", rank: "Líder", contribution: 12000, active: true },
    { name: "Vance_II", rank: "Sub-Líder", contribution: 8500, active: true },
    { name: "Sombra_Net", rank: "Membro", contribution: 4200, active: false },
    { name: "Chrono_Tracer", rank: "Recruta", contribution: 1500, active: true }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Player Trade Market */}
      <div className="lg:col-span-8 bg-[#0f0f26] border border-[#00ffcc]/30 rounded-lg p-5 relative cyber-corners">
        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
          <span className="flex items-center gap-2 text-glow-neon text-[#00ffcc] font-mono tracking-widest text-sm">
            <Globe className="w-4 h-4" /> MERCADO GLOBAL ENTRE JOGADORES (TRADE)
          </span>
          <span className="text-xs bg-[#ffcc00]/20 text-[#ffcc00] px-2 py-0.5 border border-[#ffcc00]/30 rounded uppercase font-mono">
            Preços ao vivo
          </span>
        </div>

        {successMsg && (
          <div className="bg-[#12122c] border border-[#00ffcc] text-[#00ffcc] font-mono text-xs p-2.5 rounded mb-4 animate-pulse">
            {successMsg}
          </div>
        )}

        <div className="space-y-3">
          {market.map((item) => (
            <div key={item.id} className="bg-black/40 border border-gray-800 p-3 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-800/40 rounded text-[#00ffcc]">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-white block">{item.name}</span>
                  <span className="text-[10px] text-gray-400 font-mono">Código Técnico: {item.id}</span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6">
                <div className="text-right font-mono">
                  <div className="text-xs font-bold text-white flex items-center gap-1 justify-end">
                    {item.price} <span className="text-[#00ffcc]">¢</span>
                  </div>
                  <div className="text-[10px] flex items-center gap-0.5 justify-end">
                    {item.trend === 'up' ? (
                      <span className="text-green-400 flex items-center"><ArrowUp className="w-2.5 h-2.5" /> +{item.volatility}%</span>
                    ) : item.trend === 'down' ? (
                      <span className="text-[#ff0055] flex items-center"><ArrowDown className="w-2.5 h-2.5" /> -{item.volatility}%</span>
                    ) : (
                      <span className="text-gray-400">FLAT</span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleBuy(item)}
                    className="bg-[#00ffcc]/10 hover:bg-[#00ffcc]/20 border border-[#00ffcc] text-[#00ffcc] text-[10px] font-mono py-1 px-2.5 rounded uppercase transition"
                  >
                    Comprar
                  </button>
                  <button
                    onClick={() => handleSell(item)}
                    className="bg-[#ff0055]/10 hover:bg-[#ff0055]/20 border border-[#ff0055] text-[#ff0055] text-[10px] font-mono py-1 px-2.5 rounded uppercase transition"
                  >
                    Vender
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Guild & Alliance Portal */}
      <div className="lg:col-span-4 bg-[#0f0f26] border border-gray-800 rounded-lg p-5">
        <div className="text-[#ff0055] font-mono text-xs tracking-wider mb-4 border-b border-gray-800 pb-2 uppercase flex items-center gap-2">
          <Users className="w-4 h-4" /> GUILDA: GHOST PROTOCOL ALPHA
        </div>

        <div className="bg-black/40 p-3 rounded border border-[#ff0055]/30 text-[11px] font-mono space-y-1 mb-4 text-gray-400">
          <div className="text-white font-bold">🎯 Canal Central GPA</div>
          <div>Nível da Guilda: 8 (Experiência: 45K / 60K)</div>
          <div>Membros Ativos: 24/50</div>
          <div>Rank de Guilda: #14 Global</div>
        </div>

        <div className="space-y-2">
          <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mb-1">Membros Online</div>
          {guildMembers.map((m, idx) => (
            <div key={idx} className="flex justify-between items-center text-xs font-mono py-1.5 border-b border-gray-900 last:border-0 text-gray-300">
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${m.active ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></span>
                <span>{m.name}</span>
              </div>
              <span className="text-[10px] text-gray-500">{m.rank}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
