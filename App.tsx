/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Mail, 
  Phone, 
  Plus, 
  ChevronRight, 
  Receipt, 
  FileText, 
  Briefcase,
  ExternalLink,
  UserPlus
} from 'lucide-react';

import { Patient, ClinicalEvolution, Appointment, Exercise } from './types';
import { 
  INITIAL_PATIENTS, 
  INITIAL_EVOLUTIONS, 
  INITIAL_APPOINTMENTS, 
  AVAILABLE_EXERCISES, 
  INITIAL_PRESCRIBED_EXERCISES 
} from './data';

import { Header } from './components/Header';
import { PatientProfile } from './components/PatientProfile';
import { RecoveryProgress } from './components/RecoveryProgress';
import { ClinicalHistory } from './components/ClinicalHistory';
import { EvolutionTimeline } from './components/EvolutionTimeline';
import { PerformanceStats } from './components/PerformanceStats';
import { AppointmentsTab } from './components/AppointmentsTab';
import { ExercisesTab } from './components/ExercisesTab';
import { ReportsTab } from './components/ReportsTab';

import { 
  NovaEvolucaoModal, 
  GerarReciboModal, 
  GerarRelatorioModal, 
  AgendarConsultaModal,
  AdicionarPacienteModal
} from './components/Modals';

export default function App() {
  // Tabs & Patient selection
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedPatientId, setSelectedPatientId] = useState('joao-silva');

  // Core Clinical State
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [evolutions, setEvolutions] = useState<Record<string, ClinicalEvolution[]>>(INITIAL_EVOLUTIONS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [prescribedExercises, setPrescribedExercises] = useState(INITIAL_PRESCRIBED_EXERCISES);

  // Modal Open states
  const [isNovaEvolucaoOpen, setIsNovaEvolucaoOpen] = useState(false);
  const [isReciboOpen, setIsReciboOpen] = useState(false);
  const [isRelatorioOpen, setIsRelatorioOpen] = useState(false);
  const [isAgendarOpen, setIsAgendarOpen] = useState(false);
  const [isAdicionarPacienteOpen, setIsAdicionarPacienteOpen] = useState(false);

  // Derive active patient object
  const activePatient = patients.find(p => p.id === selectedPatientId) ?? patients[0];
  const activeEvolutions = evolutions[activePatient.id] ?? [];

  // Register a new patient
  const handleAddPatient = (newPatient: Patient) => {
    setPatients(prev => [...prev, newPatient]);
    setSelectedPatientId(newPatient.id);
  };

  // Update a patient's clinical status (e.g. EM RECUPERAÇÃO -> ALTA CLÍNICA)
  const handleUpdateStatus = (status: Patient['status']) => {
    setPatients(prev => prev.map(p => {
      if (p.id === activePatient.id) {
        return { ...p, status };
      }
      return p;
    }));
  };

  // Update clinical history / anamnesis
  const handleUpdateAnamnesis = (queixa: string, diagnostico: string, observacoes: string[]) => {
    setPatients(prev => prev.map(p => {
      if (p.id === activePatient.id) {
        return {
          ...p,
          queixaPrincipal: queixa,
          diagnosticoClinico: diagnostico,
          observacoes
        };
      }
      return p;
    }));
  };

  // Update live functional metrics directly
  const handleUpdateMetrics = (mobility: number, pain: number) => {
    setPatients(prev => prev.map(p => {
      if (p.id === activePatient.id) {
        let updatedHistory = [...p.recoveryProgressHistory];
        
        // Update the last progress node or append
        if (updatedHistory.length > 0 && mobility !== -1) {
          updatedHistory[updatedHistory.length - 1] = {
            ...updatedHistory[updatedHistory.length - 1],
            value: mobility
          };
        }

        return {
          ...p,
          functionalCapacity: mobility !== -1 ? mobility : p.functionalCapacity,
          recoveryProgressHistory: updatedHistory
        };
      }
      return p;
    }));
  };

  // Log a brand-new daily evolution note
  const handleAddEvolution = (newEv: Omit<ClinicalEvolution, 'id' | 'sessionNumber' | 'practitionerName' | 'practitionerCrefito'>) => {
    const nextSessionNum = activeEvolutions.length > 0 
      ? Math.max(...activeEvolutions.map(e => e.sessionNumber)) + 1 
      : 1;

    const fullEvolution: ClinicalEvolution = {
      ...newEv,
      id: `ev-${Date.now()}`,
      sessionNumber: nextSessionNum,
      practitionerName: 'Sheyla Oechsler',
      practitionerCrefito: '75323-F'
    };

    // Update evolutions index
    setEvolutions(prev => ({
      ...prev,
      [activePatient.id]: [fullEvolution, ...(prev[activePatient.id] ?? [])]
    }));

    // Update patient sessions counter and append a new recovery graph node
    setPatients(prev => prev.map(p => {
      if (p.id === activePatient.id) {
        const updatedHistory = [
          ...p.recoveryProgressHistory,
          { session: `Sessão ${nextSessionNum}`, value: newEv.mobilityPercentage }
        ];

        return {
          ...p,
          sessionsCount: p.sessionsCount + 1,
          functionalCapacity: newEv.mobilityPercentage,
          recoveryProgressHistory: updatedHistory
        };
      }
      return p;
    }));
  };

  // Schedule appointment(s)
  const handleAddAppointment = (newAppointments: Omit<Appointment, 'id' | 'status'> | Omit<Appointment, 'id' | 'status'>[]) => {
    const appointmentArray = Array.isArray(newAppointments) ? newAppointments : [newAppointments];
    const fullAppointments: Appointment[] = appointmentArray.map(app => ({
      ...app,
      id: `app-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      status: 'Confirmado'
    }));

    setAppointments(prev => [...fullAppointments, ...prev]);
  };

  // Confirm/cancel appointment status
  const handleUpdateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, status };
      }
      return a;
    }));
  };

  // Prescribe a home-care exercise
  const handlePrescribeExercise = (ex: Exercise, frequency: string) => {
    const newPrescription = {
      id: `presc-${Date.now()}`,
      patientId: activePatient.id,
      exerciseId: ex.id,
      name: ex.name,
      category: ex.category,
      sets: ex.sets,
      description: ex.description,
      frequency
    };
    setPrescribedExercises(prev => [...prev, newPrescription]);
  };

  // Remove prescribed exercise
  const handleRemovePrescribedExercise = (id: string) => {
    setPrescribedExercises(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="bg-background text-on-surface flex flex-col min-h-screen font-sans">
      
      {/* Interactive sticky Navigation Header with Logo */}
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        patients={patients}
        selectedPatientId={selectedPatientId}
        setSelectedPatientId={setSelectedPatientId}
        onOpenAgendarModal={() => setIsAgendarOpen(true)}
        onOpenAdicionarPacienteModal={() => setIsAdicionarPacienteOpen(true)}
      />

      <main className="max-w-7xl w-full mx-auto px-4 md:px-16 py-8 md:py-12 flex-1">
        
        {/* Dynamic page tab switcher */}
        {activeTab === 'dashboard' && (
          <div className="space-y-10">
            
            {/* Header section with Breadcrumb & Action buttons */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <nav className="flex items-center gap-1.5 text-[11px] text-on-surface-variant mb-2">
                  <span className="hover:text-primary cursor-pointer transition-colors">Início</span>
                  <ChevronRight size={12} className="text-slate-400" />
                  <span className="hover:text-primary cursor-pointer transition-colors">Pacientes</span>
                  <ChevronRight size={12} className="text-slate-400" />
                  <span className="text-primary font-bold">{activePatient.name}</span>
                </nav>
                <h1 className="font-display font-black text-3xl md:text-4xl text-primary" id="page-title">
                  Prontuário do Paciente
                </h1>
              </div>

              {/* Functional Actions */}
              <div className="flex flex-wrap gap-2.5">
                <button 
                  onClick={() => setIsReciboOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 bg-white clinical-card rounded-lg font-display text-xs font-bold text-slate-700 hover:text-primary shadow-sm hover:border-primary transition-all cursor-pointer"
                  id="action-btn-recibo"
                >
                  <Receipt size={14} className="text-slate-400" />
                  Gerar Recibo
                </button>
                <button 
                  onClick={() => setIsRelatorioOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 bg-white clinical-card rounded-lg font-display text-xs font-bold text-slate-700 hover:text-primary shadow-sm hover:border-primary transition-all cursor-pointer"
                  id="action-btn-relatorio"
                >
                  <FileText size={14} className="text-slate-400" />
                  Gerar Relatório
                </button>
                <button 
                  onClick={() => setIsAdicionarPacienteOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 bg-white clinical-card rounded-lg font-display text-xs font-bold text-slate-700 hover:text-primary shadow-sm hover:border-primary transition-all cursor-pointer"
                  id="action-btn-novo-paciente"
                >
                  <UserPlus size={14} className="text-slate-400" />
                  Cadastrar Atleta
                </button>
                <button 
                  onClick={() => setIsNovaEvolucaoOpen(true)}
                  className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-on-primary rounded-lg font-display text-xs font-black hover:bg-primary-container hover:scale-[1.01] transition-all shadow-md cursor-pointer"
                  id="action-btn-nova-evolucao"
                >
                  <Plus size={14} />
                  Nova Evolução
                </button>
              </div>
            </div>

            {/* Bento Grid: Patient Profile & Recovery graph */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              {/* Profile Card */}
              <div className="md:col-span-4 h-full">
                <PatientProfile 
                  patient={activePatient}
                  onUpdateStatus={handleUpdateStatus}
                />
              </div>

              {/* Recovery Progress Graph */}
              <div className="md:col-span-8 h-full">
                <RecoveryProgress 
                  patient={activePatient}
                  onUpdateMetrics={handleUpdateMetrics}
                />
              </div>
            </div>

            {/* Bento Grid: Clinical History Anamnesis & Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Anamnesis details */}
              <div className="lg:col-span-7 h-full">
                <ClinicalHistory 
                  patient={activePatient}
                  onUpdateAnamnesis={handleUpdateAnamnesis}
                />
              </div>

              {/* Evolution list timeline */}
              <div className="lg:col-span-5 h-full">
                <EvolutionTimeline 
                  evolutions={activeEvolutions}
                  onOpenNovaEvolucaoModal={() => setIsNovaEvolucaoOpen(true)}
                />
              </div>
            </div>

            {/* Athletic stats foot block */}
            <PerformanceStats patient={activePatient} />

          </div>
        )}

        {/* Tab APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <AppointmentsTab 
            appointments={appointments}
            patients={patients}
            onAddAppointment={handleAddAppointment}
            onOpenAgendarModal={() => setIsAgendarOpen(true)}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
          />
        )}

        {/* Tab EXERCISES */}
        {activeTab === 'exercises' && (
          <ExercisesTab 
            availableExercises={AVAILABLE_EXERCISES}
            prescribedExercises={prescribedExercises}
            activePatient={activePatient}
            onPrescribeExercise={handlePrescribeExercise}
            onRemovePrescribedExercise={handleRemovePrescribedExercise}
          />
        )}

        {/* Tab CLINIC STATS REPORTS */}
        {activeTab === 'reports' && (
          <ReportsTab 
            patients={patients}
            appointments={appointments}
          />
        )}

      </main>

      {/* Footer block with details */}
      <footer className="bg-primary-container py-12 border-t-4 border-tertiary-container mt-12 text-on-primary">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-16 max-w-7xl mx-auto items-center">
          
          {/* Section 1: Logo & details */}
          <div className="flex flex-col gap-3">
            <div className="h-10 overflow-hidden opacity-90 grayscale brightness-[200%] contrast-[100%]">
              <img 
                alt="Sheyla Oechsler Logo Footer" 
                className="h-full object-contain" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXlFea9fhyO9TMOTlFO6z2LMZBuSnHvuRh35HtLULOCH9QCnKwCsS3-I8nf_5w_K2v-v-QFkqT06GPWCiBCaVpG_nM5VX29d6YS107Y7oAtiqjsGDR-gjfQUdQiXJxhu6pV63RpDDuLcyfPmX-9Uudm5Jnnn6wVQRqQNNjudfA3CfgXNEcPqfkNDAT9BsNCRo7rubPq0g2UMhFkY1T8sLFfDMpn5BfM9E6inojXNCM65KeLSCC_C7iOXSKGQV1r6vG2W21srfgWg"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="font-sans text-xs text-on-primary-container opacity-80 leading-relaxed">
              Especialista em Fisioterapia Desportiva e <br /> Reabilitação de Alta Performance.
            </p>
          </div>

          {/* Section 2: Contact Icons & address */}
          <div className="flex flex-col md:items-center gap-3">
            <div className="flex gap-4">
              <a href="#" className="text-on-primary-container hover:text-secondary-fixed transition-colors">
                <MapPin size={18} />
              </a>
              <a href="mailto:juliocarlos1981@gmail.com" className="text-on-primary-container hover:text-secondary-fixed transition-colors">
                <Mail size={18} />
              </a>
              <a href="#" className="text-on-primary-container hover:text-secondary-fixed transition-colors">
                <Phone size={18} />
              </a>
            </div>
            <p className="font-sans text-[11px] text-on-primary-container opacity-60 text-center leading-relaxed">
              Rua 3450, 222 – Sala 1, Centro <br /> Balneário Camboriú - SC
            </p>
          </div>

          {/* Section 3: Copyright info */}
          <div className="md:text-right text-xs">
            <p className="font-display font-semibold text-on-primary-container mb-1">© 2024 Sheyla Oechsler</p>
            <p className="text-[10px] text-on-primary-container opacity-60">CREFITO 75323-F | Fisioterapia Desportiva</p>
            <div className="mt-3.5 space-x-4">
              <a href="#" className="text-[10px] text-on-primary-container hover:underline opacity-80">Privacidade</a>
              <a href="#" className="text-[10px] text-on-primary-container hover:underline opacity-80">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Button for Mobile */}
      <button 
        onClick={() => setIsNovaEvolucaoOpen(true)}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-secondary text-on-secondary rounded-full shadow-lg flex items-center justify-center z-30 cursor-pointer hover:scale-105 active:scale-95 transition-all"
        id="fab-mobile-add-evolution"
      >
        <Plus size={24} />
      </button>

      {/* Modals Mounting */}
      <NovaEvolucaoModal 
        isOpen={isNovaEvolucaoOpen}
        onClose={() => setIsNovaEvolucaoOpen(false)}
        patient={activePatient}
        onAddEvolution={handleAddEvolution}
      />

      <GerarReciboModal 
        isOpen={isReciboOpen}
        onClose={() => setIsReciboOpen(false)}
        patient={activePatient}
      />

      <GerarRelatorioModal 
        isOpen={isRelatorioOpen}
        onClose={() => setIsRelatorioOpen(false)}
        patient={activePatient}
        evolutions={activeEvolutions}
      />

      <AgendarConsultaModal 
        isOpen={isAgendarOpen}
        onClose={() => setIsAgendarOpen(false)}
        patients={patients}
        onAddAppointment={handleAddAppointment}
      />

      <AdicionarPacienteModal 
        isOpen={isAdicionarPacienteOpen}
        onClose={() => setIsAdicionarPacienteOpen(false)}
        onAddPatient={handleAddPatient}
      />

    </div>
  );
}

