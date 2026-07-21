import React, { useState } from 'react';
import { History, Edit2, Save, FileText, CheckCircle, Tag } from 'lucide-react';
import { Patient } from '../types';

interface ClinicalHistoryProps {
  patient: Patient;
  onUpdateAnamnesis: (queixa: string, diagnostico: string, observacoes: string[]) => void;
}

export const ClinicalHistory: React.FC<ClinicalHistoryProps> = ({ patient, onUpdateAnamnesis }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [queixa, setQueixa] = useState(patient.queixaPrincipal);
  const [diagnostico, setDiagnostico] = useState(patient.diagnosticoClinico);
  const [obsInput, setObsInput] = useState(patient.observacoes.join(', '));

  // Sync state if patient changes
  React.useEffect(() => {
    setQueixa(patient.queixaPrincipal);
    setDiagnostico(patient.diagnosticoClinico);
    setObsInput(patient.observacoes.join(', '));
  }, [patient]);

  const handleSave = () => {
    const obsArray = obsInput
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
    onUpdateAnamnesis(queixa, diagnostico, obsArray);
    setIsEditing(false);
  };

  return (
    <div className="clinical-card p-6 rounded-xl bg-white" id={`clinical-history-${patient.id}`}>
      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <History className="text-primary" size={22} />
          <h3 className="font-display font-semibold text-xl text-primary-container">
            Histórico Clínico (Anamnese)
          </h3>
        </div>

        {/* Edit Button */}
        <button
          onClick={() => {
            if (isEditing) handleSave();
            else setIsEditing(true);
          }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-primary hover:bg-primary hover:text-white transition-all cursor-pointer"
          id={`edit-anamnesis-btn-${patient.id}`}
        >
          {isEditing ? (
            <>
              <Save size={13} /> Salvar Histórico
            </>
          ) : (
            <>
              <Edit2 size={13} /> Editar
            </>
          )}
        </button>
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
              Queixa Principal
            </label>
            <textarea
              value={queixa}
              onChange={(e) => setQueixa(e.target.value)}
              className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
            />
          </div>

          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
              Diagnóstico Clínico
            </label>
            <textarea
              value={diagnostico}
              onChange={(e) => setDiagnostico(e.target.value)}
              className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
            />
          </div>

          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
              Observações / Comorbidades (separadas por vírgula)
            </label>
            <input
              type="text"
              value={obsInput}
              onChange={(e) => setObsInput(e.target.value)}
              className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Ex: Hipertenso, Cirurgia LCA (2018), Sem alergias"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Chief Complaint */}
          <div className="space-y-1.5">
            <label className="font-display text-xs font-bold text-on-surface-variant block uppercase tracking-wider">
              Queixa Principal
            </label>
            <div className="font-sans text-sm leading-relaxed text-on-surface bg-slate-50 p-4 border-l-4 border-primary rounded-r">
              {patient.queixaPrincipal}
            </div>
          </div>

          {/* Clinical Diagnosis */}
          <div className="space-y-1.5">
            <label className="font-display text-xs font-bold text-on-surface-variant block uppercase tracking-wider">
              Diagnóstico Clínico
            </label>
            <div className="font-sans text-sm leading-relaxed text-on-surface bg-slate-50 p-4 border-l-4 border-secondary rounded-r">
              {patient.diagnosticoClinico}
            </div>
          </div>

          {/* Remarks & Comorbidities */}
          <div className="md:col-span-2 space-y-2">
            <label className="font-display text-xs font-bold text-on-surface-variant block uppercase tracking-wider flex items-center gap-1">
              <Tag size={12} /> Observações / Comorbidades
            </label>
            <div className="flex flex-wrap gap-2">
              {patient.observacoes.length > 0 ? (
                patient.observacoes.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-surface-container-highest text-on-surface rounded-full font-display text-xs font-semibold border border-outline-variant/30"
                  >
                    {tag}
                  </span>
                ))
              ) : (
                <span className="text-xs text-on-surface-variant italic">
                  Nenhuma observação registrada
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
