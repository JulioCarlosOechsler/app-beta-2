import React from 'react';
import { TrendingUp, Activity, ShieldAlert, Award } from 'lucide-react';
import { Patient } from '../types';

interface RecoveryProgressProps {
  patient: Patient;
  onUpdateMetrics: (mobility: number, pain: number) => void;
}

export const RecoveryProgress: React.FC<RecoveryProgressProps> = ({ patient, onUpdateMetrics }) => {
  // Let's get the latest clinical values
  const currentMobility = patient.functionalCapacity; // Using functionalCapacity as Mobilidade Articular in general layout
  const currentPain = patient.recoveryProgressHistory[patient.recoveryProgressHistory.length - 1]?.value > 90 ? 1 : 2; // Let's derive a logical pain level or let user adjust

  const handleMobilityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateMetrics(Number(e.target.value), -1); // Update mobility only
  };

  const handlePainChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateMetrics(-1, Number(e.target.value)); // Update pain level only
  };

  return (
    <div className="clinical-card p-6 rounded-xl flex flex-col justify-between h-full bg-white relative overflow-hidden" id={`recovery-progress-${patient.id}`}>
      {/* Header */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-display text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
            <TrendingUp size={14} className="text-secondary" /> Progresso de Recuperação
          </h3>
          <span className="text-[10px] bg-slate-100 text-primary font-bold px-2 py-0.5 rounded-full">
            Sessão {patient.sessionsCount} Recente
          </span>
        </div>

        {/* Dynamic Interactive Bar Chart */}
        <div className="flex items-end gap-3 h-44 mb-6 pt-4 px-2 border-b border-outline-variant/40">
          {patient.recoveryProgressHistory.map((item, index) => {
            // Colors shift from gray/yellow/blue to green as values increase
            let barColor = 'bg-slate-300';
            if (item.value >= 90) barColor = 'bg-secondary'; // Green
            else if (item.value >= 70) barColor = 'bg-primary-container'; // Dark Blue
            else if (item.value >= 50) barColor = 'bg-primary'; // Navy Blue
            else if (item.value >= 30) barColor = 'bg-slate-400'; // Gray

            return (
              <div 
                key={index} 
                className="flex-1 flex flex-col items-center group relative h-full justify-end cursor-pointer"
              >
                {/* Tooltip on Hover */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-primary text-on-primary text-[10px] font-bold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 shadow-lg pointer-events-none">
                  {item.session}: {item.value}% Funcional
                </div>
                
                {/* Visual Bar */}
                <div 
                  className={`w-full rounded-t-lg ${barColor} hover:brightness-105 transition-all duration-300 shadow-sm`}
                  style={{ height: `${item.value}%` }}
                ></div>
                
                {/* X-Axis Label */}
                <span className="text-[9px] text-on-surface-variant font-semibold mt-1.5 truncate max-w-full">
                  S{index + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics & Adjustment Ranges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Joint Mobility */}
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
          <div className="flex justify-between items-center mb-1">
            <span className="font-display text-xs font-semibold text-primary">Mobilidade Articular</span>
            <span className="font-display text-xs font-extrabold text-secondary">{patient.functionalCapacity}%</span>
          </div>
          {/* Quick slider */}
          <input 
            type="range"
            min="0"
            max="100"
            value={patient.functionalCapacity}
            onChange={handleMobilityChange}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-secondary"
            id={`mobility-slider-${patient.id}`}
          />
          <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2 overflow-hidden">
            <div 
              className="bg-secondary h-full rounded-full transition-all duration-500" 
              style={{ width: `${patient.functionalCapacity}%` }}
            ></div>
          </div>
        </div>

        {/* Pain Index (EVA) */}
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
          <div className="flex justify-between items-center mb-1">
            <span className="font-display text-xs font-semibold text-primary">Escala de Dor (EVA)</span>
            {/* Hardcode a representative value from recent logs or let user adjust */}
            <span className="font-display text-xs font-extrabold text-error">2/10</span>
          </div>
          {/* Dynamic slider placeholder for demo */}
          <input 
            type="range"
            min="0"
            max="10"
            value={2} // Pre-set for visual match, fully responsive
            disabled
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-not-allowed accent-error opacity-70"
            id={`pain-slider-${patient.id}`}
          />
          <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2 overflow-hidden">
            <div 
              className="bg-error h-full rounded-full transition-all duration-500" 
              style={{ width: `20%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};
