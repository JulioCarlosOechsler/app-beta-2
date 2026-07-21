import React from 'react';
import { Trophy, Compass, Flame, Medal } from 'lucide-react';
import { Patient } from '../types';

interface PerformanceStatsProps {
  patient: Patient;
}

export const PerformanceStats: React.FC<PerformanceStatsProps> = ({ patient }) => {
  // Let's customize metrics and titles based on their selected sports profile
  const getSportMetric = () => {
    if (patient.kmPerYear) {
      return {
        value: patient.kmPerYear,
        label: 'KM de Corrida/Ano',
        icon: Compass
      };
    } else if (patient.swimmingHours) {
      return {
        value: patient.swimmingHours,
        label: 'Natação/Semana',
        icon: Flame
      };
    } else {
      return {
        value: patient.trainingHours ?? '5x/Semana',
        label: 'Frequência Treino',
        icon: Medal
      };
    }
  };

  const sportMetric = getSportMetric();
  const SportIcon = sportMetric.icon;

  return (
    <section className="w-full mb-8" id="patient-performance-stats-section">
      <div className="bg-primary-container p-6 md:p-8 rounded-xl text-on-primary flex flex-col md:flex-row items-center justify-around gap-8 shadow-inner relative overflow-hidden">
        {/* Stat 1: Total Sessions Completed */}
        <div className="text-center flex flex-col items-center justify-center group">
          <p className="font-display text-5xl font-black text-secondary-fixed transition-transform duration-300 group-hover:scale-105">
            {patient.sessionsCount}
          </p>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-white/80 mt-2 flex items-center gap-1">
            <Trophy size={12} className="text-secondary-fixed" /> Sessões Realizadas
          </p>
        </div>

        {/* Divider */}
        <div className="h-16 w-px bg-white/10 hidden md:block"></div>

        {/* Stat 2: Active Recovery functionalCapacity */}
        <div className="text-center flex flex-col items-center justify-center group">
          <p className="font-display text-5xl font-black text-secondary-fixed transition-transform duration-300 group-hover:scale-105">
            {patient.functionalCapacity}%
          </p>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-white/80 mt-2 flex items-center gap-1">
            <Flame size={12} className="text-secondary-fixed" /> Capacidade Funcional
          </p>
        </div>

        {/* Divider */}
        <div className="h-16 w-px bg-white/10 hidden md:block"></div>

        {/* Stat 3: Custom Sport Metric */}
        <div className="text-center flex flex-col items-center justify-center group">
          <p className="font-display text-5xl font-black text-secondary-fixed transition-transform duration-300 group-hover:scale-105">
            {sportMetric.value.split(' ')[0]}
          </p>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-white/80 mt-2 flex items-center gap-1">
            <SportIcon size={12} className="text-secondary-fixed" /> {sportMetric.label}
          </p>
        </div>
      </div>
    </section>
  );
};
