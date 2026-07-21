import React from 'react';
import { Shield, Phone, Award, Clipboard, CreditCard, CalendarRange, Dumbbell } from 'lucide-react';
import { Patient } from '../types';

interface PatientProfileProps {
  patient: Patient;
  onUpdateStatus: (status: Patient['status']) => void;
}

export const PatientProfile: React.FC<PatientProfileProps> = ({ patient, onUpdateStatus }) => {
  return (
    <div className="clinical-card p-6 rounded-xl kinetic-bg performance-accent relative overflow-hidden" id={`patient-profile-${patient.id}`}>
      <div className="relative z-10">
        {/* Patient Name Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-primary-container text-on-primary rounded-full flex items-center justify-center font-display font-extrabold text-2xl shadow">
            {patient.avatarInitials}
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-primary leading-tight flex items-center gap-1.5">
              {patient.name}
            </h2>
            <p className="font-sans text-sm font-medium text-on-surface-variant flex items-center gap-1 mt-0.5">
              <Award size={14} className="text-tertiary-container" /> {patient.sport}
            </p>
          </div>
        </div>

        {/* Patient Info Fields */}
        <div className="space-y-3.5 border-t border-outline-variant pt-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant flex items-center gap-1">
              <CreditCard size={13} /> CPF
            </span>
            <span className="font-sans font-semibold text-primary">{patient.cpf}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant flex items-center gap-1">
              <CalendarRange size={13} /> Idade
            </span>
            <span className="font-sans font-semibold text-primary">{patient.age} anos</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant flex items-center gap-1">
              <Phone size={13} /> Telefone
            </span>
            <span className="font-sans font-semibold text-primary">{patient.phone}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant flex items-center gap-1">
              <Clipboard size={13} /> Status
            </span>
            
            {/* Clickable Status Switcher */}
            <div className="relative">
              <select
                value={patient.status}
                onChange={(e) => onUpdateStatus(e.target.value as Patient['status'])}
                className={`px-3 py-1 text-xs font-extrabold rounded-full border-none focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer transition-colors ${
                  patient.status === 'EM RECUPERAÇÃO' 
                    ? 'bg-secondary-container text-on-secondary-container' 
                    : patient.status === 'ALTA CLÍNICA' 
                    ? 'bg-blue-100 text-blue-800' 
                    : patient.status === 'EM AVALIAÇÃO' 
                    ? 'bg-amber-100 text-amber-800' 
                    : 'bg-purple-100 text-purple-800'
                }`}
                id={`status-select-${patient.id}`}
              >
                <option value="EM RECUPERAÇÃO">EM RECUPERAÇÃO</option>
                <option value="ALTA CLÍNICA">ALTA CLÍNICA</option>
                <option value="EM AVALIAÇÃO">EM AVALIAÇÃO</option>
                <option value="MANUTENÇÃO">MANUTENÇÃO</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Sport Graphic Watermark Background */}
      <div className="absolute -right-8 -bottom-8 opacity-[0.03] text-primary pointer-events-none">
        <Dumbbell size={160} strokeWidth={1} />
      </div>
    </div>
  );
};
