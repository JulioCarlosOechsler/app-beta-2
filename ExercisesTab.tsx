import React, { useState } from 'react';
import { Dumbbell, Search, Plus, Trash2, ArrowRight, Check, ListChecks, Info } from 'lucide-react';
import { Exercise, PrescribedExercise, Patient } from '../types';

interface ExercisesTabProps {
  availableExercises: Exercise[];
  prescribedExercises: PrescribedExercise[];
  activePatient: Patient;
  onPrescribeExercise: (exercise: Exercise, frequency: string) => void;
  onRemovePrescribedExercise: (id: string) => void;
}

export const ExercisesTab: React.FC<ExercisesTabProps> = ({
  availableExercises,
  prescribedExercises,
  activePatient,
  onPrescribeExercise,
  onRemovePrescribedExercise,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [frequencyInputs, setFrequencyInputs] = useState<Record<string, string>>({});

  // Filter prescribed exercises for active patient
  const patientPrescribed = prescribedExercises.filter(p => p.patientId === activePatient.id);

  // Filter catalog exercises based on search & category select
  const filteredCatalog = availableExercises.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ex.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || ex.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handlePrescribe = (ex: Exercise) => {
    const freq = frequencyInputs[ex.id]?.trim() || '2x ao dia';
    onPrescribeExercise(ex, freq);
    // Clear dynamic input
    setFrequencyInputs(prev => ({ ...prev, [ex.id]: '' }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in" id="exercises-tab-container">
      {/* LEFT: Prescribed Exercises for Current Patient */}
      <div className="lg:col-span-5 space-y-5">
        <div className="bg-white p-6 rounded-xl border border-outline-variant/30 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-outline-variant/30 pb-3">
            <ListChecks className="text-secondary" size={20} />
            <h3 className="font-display font-semibold text-lg text-primary">
              Protocolo Prescrito - {activePatient.name}
            </h3>
          </div>

          {patientPrescribed.length === 0 ? (
            <div className="text-center py-10 text-on-surface-variant italic text-sm">
              Nenhum exercício prescrito para este paciente ainda. Selecione movimentos no catálogo ao lado para montar a rotina de reabilitação.
            </div>
          ) : (
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {patientPrescribed.map(item => (
                <div 
                  key={item.id} 
                  className="bg-slate-50 p-4 rounded-lg border border-outline-variant/30 hover:border-slate-300 transition-colors relative group"
                >
                  <button 
                    onClick={() => onRemovePrescribedExercise(item.id)}
                    className="absolute top-3 right-3 p-1 text-slate-400 hover:text-error transition-colors bg-white hover:bg-red-50 rounded border border-slate-200 cursor-pointer"
                    title="Remover Exercício"
                  >
                    <Trash2 size={14} />
                  </button>

                  <span className="inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded bg-slate-200 text-slate-700 mb-1.5">
                    {item.category}
                  </span>
                  
                  <h4 className="font-display font-bold text-sm text-primary pr-6">{item.name}</h4>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{item.description}</p>
                  
                  <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-bold text-on-surface-variant pt-2 border-t border-dashed border-outline-variant/50">
                    <div>
                      SÉRIES: <span className="text-primary font-extrabold">{item.sets}</span>
                    </div>
                    <div>
                      FREQUÊNCIA: <span className="text-secondary font-extrabold">{item.frequency}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tip Box */}
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg flex gap-3 text-xs text-primary-container">
          <Info className="shrink-0 text-blue-600" size={16} />
          <div>
            <span className="font-bold">Home Care Protocol:</span> Os exercícios prescritos nesta tela são enviados diretamente para o aplicativo do paciente, incentivando a continuidade do tratamento no domicílio.
          </div>
        </div>
      </div>

      {/* RIGHT: Exercise Library / Catalog */}
      <div className="lg:col-span-7 space-y-5">
        <div className="bg-white p-6 rounded-xl border border-outline-variant/30 shadow-sm flex flex-col h-full justify-between">
          <div>
            {/* Header and filters */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b border-outline-variant/30 pb-4 mb-4">
              <div>
                <h3 className="font-display font-semibold text-lg text-primary">Biblioteca de Exercícios Clínicos</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">Selecione e prescreva treinos preventivos e reabilitativos.</p>
              </div>

              {/* Category selector pills */}
              <div className="flex flex-wrap gap-1">
                {['All', 'Mobilidade', 'Fortalecimento', 'Estabilidade', 'Propriocepção'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer transition-all ${
                      selectedCategory === cat 
                        ? 'bg-primary text-on-primary' 
                        : 'bg-slate-100 text-on-surface-variant hover:bg-slate-200'
                    }`}
                  >
                    {cat === 'All' ? 'Todos' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Input */}
            <div className="relative mb-5">
              <Search size={15} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Pesquisar por nome ou instrução do exercício..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-outline-variant rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white"
              />
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[50vh] overflow-y-auto pr-1">
              {filteredCatalog.map(ex => (
                <div 
                  key={ex.id}
                  className="p-4 border border-outline-variant/40 rounded-lg hover:border-primary/50 transition-colors flex flex-col justify-between bg-slate-50/20"
                >
                  <div>
                    <span className="inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded bg-primary/10 text-primary mb-1.5">
                      {ex.category}
                    </span>
                    <h4 className="font-display font-bold text-sm text-primary">{ex.name}</h4>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed line-clamp-2" title={ex.description}>
                      {ex.description}
                    </p>
                    <p className="text-[10px] font-semibold text-slate-500 mt-2">
                      Sugerido: {ex.sets} {ex.holdTime ? `| Isometria: ${ex.holdTime}` : ''}
                    </p>
                  </div>

                  {/* Quick prescribe form */}
                  <div className="mt-4 pt-3 border-t border-outline-variant/30 flex items-center gap-2">
                    <input 
                      type="text" 
                      placeholder="Freq: 2x ao dia"
                      value={frequencyInputs[ex.id] ?? ''}
                      onChange={e => setFrequencyInputs(prev => ({ ...prev, [ex.id]: e.target.value }))}
                      className="flex-1 px-2.5 py-1 bg-white border border-outline-variant rounded text-[11px] focus:outline-none"
                    />
                    <button
                      onClick={() => handlePrescribe(ex)}
                      className="px-2.5 py-1.5 bg-primary text-on-primary rounded font-display text-[11px] font-bold hover:bg-primary-container flex items-center gap-1 cursor-pointer shrink-0 transition-all"
                    >
                      <Plus size={12} /> Prescrever
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
