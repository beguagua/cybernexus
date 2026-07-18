import React, { useState } from 'react';
import { CLASSES_INFO, DAILY_MISSIONS, WEEKLY_MISSIONS } from '../utils/gameState';
import { cyberSynth } from '../utils/audio';
import { Award, Zap, Compass, CheckCircle, Crosshair, Star, Gift, Shield } from 'lucide-react';

export default function ProgressionView({ level, xp, setXp, credits, setCredits, activeClass, setActiveClass }) {
  const [classes, setClasses] = useState(CLASSES_INFO);
  const [daily, setDaily] = useState(DAILY_MISSIONS);
  const [weekly, setWeekly] = useState(WEEKLY_MISSIONS);
  const [skillPoints, setSkillPoints] = useState(4);
  const [seasonTier, setSeasonTier] = useState(14);

  const handleSelectClass = (cName) => {
    cyberSynth.playClick();
    setActiveClass(cName);
  };

  const handleUnlockSkill = (classKey, skillIndex) => {
    if (skillPoints <= 0) {
      cyberSynth.playError();
      return;
    }

    const currentClass = classes[classKey];
    if (currentClass.skills[skillIndex].unlocked) return;

    cyberSynth.playLevelUp();
    setSkillPoints(prev => prev - 1);

    const updatedSkills = [...currentClass.skills];
    updatedSkills[skillIndex] = { ...updatedSkills[skillIndex], unlocked: true };

    setClasses(prev => ({
      ...prev,
      [classKey]: {
        ...currentClass,
        skills: updatedSkills
      }
    }));
  };

  const handleCompleteMission = (mId, type) => {
    cyberSynth.playLevelUp();
    if (type === 'daily') {
      const mission = daily.find(m => m.id === mId);
      if (mission.done) return;
      setXp(prev => prev + mission.rewardXP);
      setCredits(prev => prev + mission.rewardCredits);
      setDaily(prev => prev.map(m => m.id === mId ? { ...m, done: true, progress: m.target } : m));
    } else {
      const mission = weekly.find(m => m.id === mId);
      if (mission.done) return;
      setXp(prev => prev + mission.rewardXP);
      setCredits(prev => prev + mission.rewardCredits);
      setWeekly(prev => prev.map(m => m.id === mId ? { ...m, done: true, progress: m.target } : m));
    }
  };

  const selectedClassDetails = classes[activeClass];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Interactive Class Tree & Upgrade bench */}
      <div className="lg:col-span-8 bg-[#0f0f26] border border-[#00ffcc]/30 rounded-lg p-5 relative cyber-corners">
        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
          <span className="flex items-center gap-2 text-glow-neon text-[#00ffcc] font-mono tracking-widest text-sm">
            <Zap className="w-4 h-4" /> ÁRVORE DE HABILIDADES & CLASSE {activeClass.toUpperCase()}
          </span>
          <span className="text-xs font-mono text-[#ffcc00]">PONTOS DE CLASSE DISPONÍVEIS: {skillPoints} SP</span>
        </div>

        {/* Classes Selector Chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {Object.keys(classes).map((cName) => (
            <button
              key={cName}
              onClick={() => handleSelectClass(cName)}
              className={`px-4 py-2 font-mono text-xs rounded border transition uppercase ${
                activeClass === cName
                  ? 'bg-[#00ffcc] text-black border-[#00ffcc] font-bold'
                  : 'bg-black/40 border-gray-800 text-gray-400 hover:border-[#00ffcc]/30 hover:text-white'
              }`}
            >
              {cName}
            </button>
          ))}
        </div>

        <div className="bg-black/50 p-4 rounded border border-gray-800 mb-6">
          <h4 className="text-xs text-[#00ffcc] font-mono uppercase tracking-wider mb-1">Visão de Especialização</h4>
          <p className="text-sm font-bold text-white font-mono">{selectedClassDetails.role}</p>
          <p className="text-xs text-gray-400 font-mono mt-1 leading-normal">{selectedClassDetails.desc}</p>
          <div className="text-xs text-[#ff0055] font-mono mt-3 uppercase">Habilidade Ativa Inata: {selectedClassDetails.ability} (Recarga: {selectedClassDetails.cooldown}s)</div>
        </div>

        {/* Skills layout */}
        <div className="space-y-3">
          <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Nódulos Cibernéticos Disponíveis</div>
          {selectedClassDetails.skills.map((skill, index) => (
            <div
              key={skill.id}
              className={`p-3.5 rounded border flex items-center justify-between transition ${
                skill.unlocked ? 'bg-[#00ffcc]/10 border-[#00ffcc]/40' : 'bg-black/30 border-gray-900'
              }`}
            >
              <div>
                <div className="text-xs font-mono font-bold text-white flex items-center gap-1">
                  {skill.name}
                  {skill.unlocked && <span className="text-[9px] bg-[#00ffcc]/20 text-[#00ffcc] px-1 rounded uppercase font-bold">LIVRE / ATIVADA</span>}
                </div>
                <div className="text-[10px] text-gray-400 font-mono mt-0.5">{skill.desc}</div>
              </div>

              {!skill.unlocked ? (
                <button
                  onClick={() => handleUnlockSkill(activeClass, index)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-mono text-[10px] py-1 px-3 rounded transition uppercase font-bold"
                >
                  Desbloquear (-{skill.cost} SP)
                </button>
              ) : (
                <span className="text-[#00ffcc] font-mono text-xs font-semibold">✓ Habilitado</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Operational Orders and Pass */}
      <div className="lg:col-span-4 space-y-6">
        {/* Season Pass */}
        <div className="bg-[#0f0f26] border border-[#ff0055]/30 rounded-lg p-5 cyber-corners">
          <div className="text-[#ff0055] font-mono text-xs tracking-wider mb-4 border-b border-gray-800 pb-2 uppercase flex items-center gap-1.5">
            <Star className="w-4 h-4 text-[#ff0055]" /> PASSE DE TEMPORADA OPCIONAL
          </div>

          <div className="bg-black/40 p-3 rounded border border-[#ff0055]/20 mb-4 text-center">
            <span className="text-[10px] text-gray-400 font-mono block">TIER ATUAL</span>
            <span className="text-2xl text-white font-mono font-black">NÍVEL {seasonTier}</span>
            <span className="text-[10px] bg-yellow-400/20 text-yellow-400 font-mono border border-yellow-400/30 px-1.5 rounded uppercase block mt-1.5 w-max mx-auto font-bold">PREMIUM COLETADO</span>
          </div>

          <div className="space-y-2 text-[11px] font-mono text-gray-400">
            <div className="flex justify-between">
              <span>Recompensa Nível 15:</span>
              <span className="text-[#00ffcc] font-bold">Meca-Skin 'Volt Prime'</span>
            </div>
            <div className="flex justify-between">
              <span>Recompensa Nível 16:</span>
              <span className="text-gray-300">500 Tokens Ghost</span>
            </div>
          </div>
        </div>

        {/* Daily and Weekly quests board */}
        <div className="bg-[#0f0f26] border border-gray-800 rounded-lg p-5">
          <div className="text-[#ffcc00] font-mono text-xs tracking-wider mb-4 border-b border-gray-800 pb-2 uppercase flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#ffcc00]" /> ORDEM OPERACIONAIS DIÁRIAS
          </div>

          <div className="space-y-3">
            {daily.map((m) => (
              <div key={m.id} className="bg-black/40 p-2.5 rounded border border-gray-900">
                <div className="text-xs font-mono font-semibold text-gray-200">{m.desc}</div>
                <div className="mt-2 flex items-center justify-between text-[10px] text-gray-400 font-mono">
                  <span>Progresso: {m.progress}/{m.target}</span>
                  {!m.done ? (
                    <button
                      onClick={() => handleCompleteMission(m.id, 'daily')}
                      className="bg-[#00ffcc]/10 hover:bg-[#00ffcc]/20 text-[#00ffcc] border border-[#00ffcc]/30 py-0.5 px-2 rounded uppercase"
                    >
                      Completar
                    </button>
                  ) : (
                    <span className="text-green-400 font-bold uppercase">RECLAMADO</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
