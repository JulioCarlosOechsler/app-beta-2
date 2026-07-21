import React from 'react';
import { Calendar, Users, Briefcase, BarChart, Settings, LogOut, ChevronDown, UserPlus } from 'lucide-react';
import { Patient } from '../types';
import AppLogo from '../assets/images/logoapp_hq.png';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  patients: Patient[];
  selectedPatientId: string;
  setSelectedPatientId: (id: string) => void;
  onOpenAgendarModal: () => void;
  onOpenAdicionarPacienteModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  patients,
  selectedPatientId,
  setSelectedPatientId,
  onOpenAgendarModal,
  onOpenAdicionarPacienteModal,
}) => {
  const currentPatient = patients.find(p => p.id === selectedPatientId);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-outline-variant">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full px-4 md:px-16 py-4 max-w-7xl mx-auto gap-4">
        {/* Brand & Logo */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center select-none cursor-pointer hover:scale-[1.02] transition-transform duration-200" onClick={() => setActiveTab('dashboard')}>
            <img 
              src={AppLogo} 
              alt="Sheyla Oechsler Fisioterapia Desportiva" 
              className="h-8 md:h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Quick Patient Switcher */}
          <div className="flex items-center gap-1.5">
            <div className="relative flex items-center bg-slate-100 border border-slate-200 hover:border-primary rounded-lg px-2 py-1.5 transition-colors">
              <Users size={16} className="text-primary mr-2" />
              <select
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
                className="bg-transparent text-xs font-semibold text-primary focus:outline-none pr-6 cursor-pointer appearance-none font-display"
                id="patient-selector-dropdown"
              >
                {patients.map(p => (
                  <option key={p.id} value={p.id}>
                    Atleta: {p.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="text-primary absolute right-2 pointer-events-none" />
            </div>
            <button
              onClick={onOpenAdicionarPacienteModal}
              title="Cadastrar Novo Atleta"
              className="p-1.5 bg-slate-100 border border-slate-200 hover:border-primary hover:bg-slate-50 text-primary rounded-lg transition-all active:scale-95 cursor-pointer flex items-center justify-center"
              id="header-btn-novo-paciente"
            >
              <UserPlus size={16} />
            </button>
          </div>
        </div>

        {/* Navigation & Call-to-action */}
        <div className="flex flex-wrap md:flex-nowrap items-center gap-4 justify-between md:justify-end">
          <nav className="flex gap-1 md:gap-2 items-center bg-slate-100/60 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`font-display text-xs md:text-sm font-bold py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'dashboard' 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-slate-600 hover:text-primary hover:bg-slate-50'
              }`}
              id="tab-dashboard"
            >
              Prontuário
            </button>
            <button 
              onClick={() => setActiveTab('appointments')}
              className={`font-display text-xs md:text-sm font-bold py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'appointments' 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-slate-600 hover:text-primary hover:bg-slate-50'
              }`}
              id="tab-appointments"
            >
              Agendamentos
            </button>
            <button 
              onClick={() => setActiveTab('exercises')}
              className={`font-display text-xs md:text-sm font-bold py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'exercises' 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-slate-600 hover:text-primary hover:bg-slate-50'
              }`}
              id="tab-exercises"
            >
              Exercícios
            </button>
            <button 
              onClick={() => setActiveTab('reports')}
              className={`font-display text-xs md:text-sm font-bold py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'reports' 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-slate-600 hover:text-primary hover:bg-slate-50'
              }`}
              id="tab-reports"
            >
              Visão Geral
            </button>
          </nav>

          <button 
            onClick={onOpenAgendarModal}
            className="bg-primary text-on-primary px-5 py-2.5 rounded-lg font-display text-sm font-bold hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
            id="header-btn-agendar"
          >
            <Calendar size={16} /> Agendar Consulta
          </button>
        </div>
      </div>
    </header>
  );
};
