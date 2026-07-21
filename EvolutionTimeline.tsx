import React, { useState } from 'react';
import { Activity, History, Check, Calendar, Plus } from 'lucide-react';
import { ClinicalEvolution } from '../types';

interface EvolutionTimelineProps {
  evolutions: ClinicalEvolution[];
  onOpenNovaEvolucaoModal: () => void;
}

export const EvolutionTimeline: React.FC<EvolutionTimelineProps> = ({ evolutions, onOpenNovaEvolucaoModal }) => {
  const [showAll, setShowAll] = useState(false);

  const displayedEvolutions = showAll ? evolutions : evolutions.slice(0, 3);

  // Formatter for date
  const formatDateString = (dateStr: string) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const yesterdayObj = new Date();
      yesterdayObj.setDate(yesterdayObj.getDate() - 1);
      const yesterday = yesterdayObj.toISOString().split('T')[0];

      if (dateStr === today) return 'Hoje';
      if (dateStr === yesterday) return 'Ontem';

      const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
      return new Date(dateStr).toLocaleDateString('pt-BR', options);
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="clinical-card p-6 rounded-xl overflow-hidden bg-white flex flex-col justify-between h-full" id="evolution-timeline-container">
      {/* Title Header */}
      <div>
        <div className="flex items-center justify-between mb-6 border-b border-outline-variant/30 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="text-primary" size={22} />
            <h3 className="font-display font-semibold text-xl text-primary-container">
              Evoluções Recentes
            </h3>
          </div>
          
          <div className="flex items-center gap-3">
            {evolutions.length > 3 && (
              <button 
                onClick={() => setShowAll(!showAll)}
                className="text-primary font-display text-xs font-bold hover:underline cursor-pointer"
                id="toggle-all-evolutions-btn"
              >
                {showAll ? 'Ver menos' : 'Ver todas'}
              </button>
            )}
            
            {/* Quick Add Evolution Inline Button */}
            <button 
              onClick={onOpenNovaEvolucaoModal}
              className="p-1 bg-primary text-on-primary rounded hover:bg-primary-container transition-colors cursor-pointer"
              title="Adicionar Evolução"
              id="add-evolution-quick-btn"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Vertical Timeline Axis List */}
        {displayedEvolutions.length === 0 ? (
          <div className="text-center py-10 text-on-surface-variant italic text-sm">
            Nenhuma evolução clínica registrada para este atleta.
          </div>
        ) : (
          <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-outline-variant/50">
            {displayedEvolutions.map((ev, index) => {
              const isOld = index === displayedEvolutions.length - 1 && !showAll && evolutions.length > 3;

              return (
                <div key={ev.id} className="relative pl-8 animate-fade-in">
                  {/* Circle Pin Icon */}
                  <div 
                    className={`absolute left-0 top-1.5 w-6 h-6 rounded-full flex items-center justify-center z-10 border transition-all ${
                      isOld 
                        ? 'bg-slate-100 text-on-surface-variant border-outline-variant' 
                        : 'bg-secondary text-on-secondary border-transparent shadow-sm'
                    }`}
                  >
                    {isOld ? (
                      <History size={13} />
                    ) : (
                      <Check size={13} strokeWidth={3} />
                    )}
                  </div>

                  {/* Evolution Content Block */}
                  <div>
                    <div className="flex justify-between items-center gap-2">
                      <span className="font-display text-sm font-bold text-primary">
                        Sessão #{ev.sessionNumber} - {formatDateString(ev.date)}
                      </span>
                      <span className="font-display text-[10px] font-semibold text-on-surface-variant bg-slate-100 px-2 py-0.5 rounded flex items-center gap-1">
                        <Calendar size={10} /> {ev.time}
                      </span>
                    </div>
                    <p className={`font-sans text-sm mt-1.5 leading-relaxed ${
                      isOld ? 'text-on-surface-variant' : 'text-on-surface'
                    }`}>
                      {ev.notes}
                    </p>
                    <div className="flex gap-4 mt-2 text-[10px] font-bold text-on-surface-variant">
                      <span className="flex items-center gap-0.5">
                        Mobilidade: <span className="text-secondary">{ev.mobilityPercentage}%</span>
                      </span>
                      <span className="flex items-center gap-0.5">
                        Dor (EVA): <span className={ev.painLevel > 3 ? 'text-error' : 'text-slate-600'}>{ev.painLevel}/10</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Tips or Footer Callout in Card */}
      <div className="mt-6 pt-4 border-t border-outline-variant/30 text-[11px] text-on-surface-variant flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"></span>
        <span>Anotações devidamente respaldadas sob assinatura eletrônica profissional da Dra. Sheyla Oechsler.</span>
      </div>
    </div>
  );
};
