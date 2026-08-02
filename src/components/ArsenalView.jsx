import React, { useState } from 'react';
import { INITIAL_WEAPONS } from '../utils/gameState';
import { cyberSynth } from '../utils/audio';
import { Crosshair, Shield, HelpCircle, Check, Settings, Sparkles } from 'lucide-react';

export default function ArsenalView() {
  const [weapons, setWeapons] = useState(INITIAL_WEAPONS);
  const [selectedWeapon, setSelectedWeapon] = useState(weapons[0]);

  const scopes = ['Mira Holográfica', 'Mira Telescópica 8x', 'Visor Térmico Avançado', 'Visor de Ferro'];
  const barrels = ['Estabilizador de Ondas', 'Silenciador Magnético', 'Supressor de Coice', 'Cano Curto'];
  const cores = ['Célula de Fusão Standard', 'Supercarregador de Pressão', 'Gerador Hyperion', 'Célula Quântica S9'];
  const skins = ['Padrão', 'Neon Pulse', 'NEXUS Corrompido', 'Carbono Negro', 'Glitch Dourado'];

  const handleSelectWeapon = (w) => {
    cyberSynth.playClick();
    setSelectedWeapon(w);
  };

  const handleUpdateAttachment = (type, value) => {
    cyberSynth.playHeal();
    const updated = {
      ...selectedWeapon,
      equippedAttachments: {
        ...selectedWeapon.equippedAttachments,
        [type]: value
      }
    };

    // Simulate stat changes slightly on customization!
    if (type === 'barrel') {
      updated.accuracy = Math.min(100, selectedWeapon.accuracy + 4);
    } else if (type === 'core') {
      updated.damage = Math.min(250, selectedWeapon.damage + 8);
    }

    setSelectedWeapon(updated);
    setWeapons(prev => prev.map(w => w.id === updated.id ? updated : w));
  };

  const handleSetSkin = (skin) => {
    cyberSynth.playShieldUp();
    const updated = {
      ...selectedWeapon,
      activeSkin: skin
    };
    setSelectedWeapon(updated);
    setWeapons(prev => prev.map(w => w.id === updated.id ? updated : w));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Weapons Inventory Column */}
      <div className="lg:col-span-4 bg-[#0f0f26] border border-gray-800 rounded-lg p-5">
        <div className="text-[#ff0055] font-mono text-xs tracking-wider mb-4 border-b border-gray-800 pb-2 uppercase">
          ⚔️ ARMADA DISPONÍVEL (INVENTÁRIO)
        </div>

        <div className="space-y-3">
          {weapons.map((w) => (
            <div
              key={w.id}
              onClick={() => handleSelectWeapon(w)}
              className={`p-4 rounded border cursor-pointer transition ${
                selectedWeapon.id === w.id ? 'bg-[#ff0055]/10 border-[#ff0055]' : 'bg-black/40 border-gray-800 hover:border-[#00ffcc]/30'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-mono font-bold text-white block">{w.name}</span>
                <span className="text-[9px] font-mono bg-gray-800 text-[#00ffcc] px-1.5 py-0.5 rounded uppercase">{w.category}</span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 text-[10px] text-gray-400 font-mono">
                <div>DANO: <span className="text-white font-bold">{w.damage}</span></div>
                <div>ACC: <span className="text-white font-bold">{w.accuracy}%</span></div>
                <div>PELE: <span className="text-yellow-400 font-bold">{w.activeSkin}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Weapon Customize Bench */}
      <div className="lg:col-span-8 bg-[#0f0f26] border border-[#00ffcc]/30 rounded-lg p-5 relative cyber-corners">
        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
          <span className="flex items-center gap-2 text-glow-neon text-[#00ffcc] font-mono tracking-widest text-sm">
            <Settings className="w-4 h-4 animate-spin-slow" /> BANCADA DE PERSONALIZAÇÃO DE ARMAS
          </span>
          <span className="text-xs font-mono text-gray-400 uppercase">MODELO: <span className="text-[#00ffcc] font-bold">{selectedWeapon.name}</span></span>
        </div>

        {/* Gun Preview Card */}
        <div className="bg-black/80 rounded p-6 border border-gray-800 text-center relative overflow-hidden mb-6 flex flex-col justify-center items-center h-40">
          <div className="absolute top-2 left-2 text-[10px] text-[#ff0055] font-mono uppercase tracking-wider">MIRA HOLOGRÁFICA EM LINHA</div>
          <div className="text-[#00ffcc] font-mono text-2xl tracking-widest font-bold uppercase select-all">
            {selectedWeapon.name}
          </div>
          <p className="text-xs text-gray-400 font-mono mt-1">Estilo de Pintura: <span className="text-yellow-400 font-bold">{selectedWeapon.activeSkin}</span></p>

          <div className="mt-4 flex gap-4 text-xs font-mono text-gray-400">
            <div>Scope: <span className="text-white">{selectedWeapon.equippedAttachments.scope}</span></div>
            <div>Cano: <span className="text-white">{selectedWeapon.equippedAttachments.barrel}</span></div>
            <div>Bateria: <span className="text-white">{selectedWeapon.equippedAttachments.core}</span></div>
          </div>
        </div>

        {/* Customization Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Scope selection */}
          <div className="bg-black/30 p-3 rounded border border-gray-800">
            <label className="text-[10px] text-[#00ffcc] font-mono uppercase tracking-wider block mb-2">🔭 Selecionar Mira (Scope)</label>
            <select
              value={selectedWeapon.equippedAttachments.scope}
              onChange={(e) => handleUpdateAttachment('scope', e.target.value)}
              className="w-full bg-[#050512] border border-gray-800 text-xs font-mono text-gray-300 p-2 rounded outline-none focus:border-[#00ffcc]"
            >
              {scopes.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Barrel Selection */}
          <div className="bg-black/30 p-3 rounded border border-gray-800">
            <label className="text-[10px] text-[#00ffcc] font-mono uppercase tracking-wider block mb-2">🔫 Cano & Supressor (+Precisão)</label>
            <select
              value={selectedWeapon.equippedAttachments.barrel}
              onChange={(e) => handleUpdateAttachment('barrel', e.target.value)}
              className="w-full bg-[#050512] border border-gray-800 text-xs font-mono text-gray-300 p-2 rounded outline-none focus:border-[#00ffcc]"
            >
              {barrels.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          {/* Battery Core selection */}
          <div className="bg-black/30 p-3 rounded border border-gray-800">
            <label className="text-[10px] text-[#00ffcc] font-mono uppercase tracking-wider block mb-2">⚡ Núcleo de Carga (+Dano)</label>
            <select
              value={selectedWeapon.equippedAttachments.core}
              onChange={(e) => handleUpdateAttachment('core', e.target.value)}
              className="w-full bg-[#050512] border border-gray-800 text-xs font-mono text-gray-300 p-2 rounded outline-none focus:border-[#00ffcc]"
            >
              {cores.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Paint skins list */}
          <div className="bg-black/30 p-3 rounded border border-gray-800">
            <label className="text-[10px] text-[#00ffcc] font-mono uppercase tracking-wider block mb-2">🎨 Estampas & Skins Unlocked</label>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {skins.map((skin) => {
                const active = selectedWeapon.activeSkin === skin;
                return (
                  <button
                    key={skin}
                    onClick={() => handleSetSkin(skin)}
                    className={`text-[10px] font-mono px-2 py-1 rounded transition border ${
                      active ? 'bg-yellow-400 text-black border-yellow-400 font-bold' : 'bg-black/40 border-gray-800 text-gray-400 hover:border-gray-600'
                    }`}
                  >
                    {skin}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
