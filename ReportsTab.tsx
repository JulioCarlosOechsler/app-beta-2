import React from 'react';
import { BarChart, Heart, Users, CalendarCheck, TrendingUp, Sparkles, Trophy } from 'lucide-react';
import { Patient, Appointment } from '../types';

interface ReportsTabProps {
  patients: Patient[];
  appointments: Appointment[];
}

export const ReportsTab: React.FC<ReportsTabProps> = ({ patients, appointments }) => {
  // Compute global clinic metrics
  const totalPatients = patients.length;
  const activePatientsCount = patients.filter(p => p.status === 'EM RECUPERAÇÃO' || p.status === 'EM AVALIAÇÃO').length;
  const highPerformanceCount = patients.filter(p => p.status === 'ALTA CLÍNICA').length;
  const totalCompletedSessions = patients.reduce((acc, curr) => acc + curr.sessionsCount, 0);

  // Compute average functional capacity
  const avgFunctionalCapacity = Math.round(
    patients.reduce((acc, curr) => acc + curr.functionalCapacity, 0) / totalPatients
  );

  return (
    <div className="space-y-8 animate-fade-in" id="clinical-reports-tab-container">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl border border-outline-variant/30 flex items-center gap-4 shadow-sm">
          <div className="p-3.5 bg-blue-50 text-blue-600 rounded-lg">
            <Users size={22} />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Atletas Cadastrados</span>
            <p className="font-display text-2xl font-black text-primary">{totalPatients}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant/30 flex items-center gap-4 shadow-sm">
          <div className="p-3.5 bg-amber-50 text-amber-600 rounded-lg">
            <TrendingUp size={22} />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Em Tratamento</span>
            <p className="font-display text-2xl font-black text-primary">{activePatientsCount}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant/30 flex items-center gap-4 shadow-sm">
          <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-lg">
            <Trophy size={22} />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Altas Clínicas</span>
            <p className="font-display text-2xl font-black text-primary">{highPerformanceCount}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant/30 flex items-center gap-4 shadow-sm">
          <div className="p-3.5 bg-indigo-50 text-indigo-600 rounded-lg">
            <CalendarCheck size={22} />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Sessões Realizadas</span>
            <p className="font-display text-2xl font-black text-primary">{totalCompletedSessions}</p>
          </div>
        </div>
      </div>

      {/* Grid: Recovery Index Chart & Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recovery Capacity Bar Chart */}
        <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-outline-variant/30 shadow-sm">
          <h3 className="font-display font-semibold text-lg text-primary mb-6 flex items-center gap-1.5">
            <Heart className="text-secondary" size={18} /> Capacidade Funcional Média por Atleta
          </h3>

          <div className="space-y-4">
            {patients.map(p => (
              <div key={p.id} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-primary">{p.name} ({p.sport.split(' (')[0]})</span>
                  <span className="text-secondary">{p.functionalCapacity}%</span>
                </div>
                
                {/* Visual Custom Progress bar */}
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200/40">
                  <div 
                    className="bg-secondary h-full rounded-full transition-all duration-700"
                    style={{ width: `${p.functionalCapacity}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-outline-variant/40 flex justify-between items-center text-xs">
            <span className="text-on-surface-variant font-medium">Capacidade Funcional Média Geral</span>
            <div className="flex items-center gap-1">
              <span className="font-display font-black text-lg text-secondary">{avgFunctionalCapacity}%</span>
              <span className="text-[10px] text-on-surface-variant font-semibold">da capacidade total restabelecida</span>
            </div>
          </div>
        </div>

        {/* Sport Category distribution */}
        <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-outline-variant/30 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-display font-semibold text-lg text-primary mb-4 flex items-center gap-1.5">
              <Sparkles className="text-tertiary-container" size={18} /> Resumo Biomecânico Geral
            </h3>
            
            <p className="text-xs text-on-surface-variant leading-relaxed mb-6">
              Distribuição de atletas de alto rendimento assistidos na clínica esportiva Sheyla Oechsler. Foco em aceleração de reabilitação articular e estabilização proprioceptiva.
            </p>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs p-3 bg-slate-50 border border-outline-variant/20 rounded-lg">
                <span className="font-semibold text-slate-700">Corrida de Rua (Tendão de Aquiles)</span>
                <span className="font-bold text-primary">1 Atleta ativo</span>
              </div>
              <div className="flex justify-between items-center text-xs p-3 bg-slate-50 border border-outline-variant/20 rounded-lg">
                <span className="font-semibold text-slate-700">Natação / Ombro (Manguito Rotador)</span>
                <span className="font-bold text-primary">1 Atleta ativo</span>
              </div>
              <div className="flex justify-between items-center text-xs p-3 bg-slate-50 border border-outline-variant/20 rounded-lg">
                <span className="font-semibold text-slate-700">CrossFit (Estabilização Lombar)</span>
                <span className="font-bold text-primary">1 Atleta de Alta</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-outline-variant/30 text-[10px] text-on-surface-variant italic">
            *Dados atualizados de acordo com as diretrizes de reabilitação desportiva vigentes.
          </div>
        </div>
      </div>
    </div>
  );
};
