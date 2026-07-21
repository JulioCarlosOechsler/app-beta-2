import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, Plus, CalendarDays, Search, UserCheck } from 'lucide-react';
import { Appointment, Patient } from '../types';

interface AppointmentsTabProps {
  appointments: Appointment[];
  patients: Patient[];
  onAddAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
  onOpenAgendarModal: () => void;
  onUpdateAppointmentStatus: (id: string, status: Appointment['status']) => void;
}

export const AppointmentsTab: React.FC<AppointmentsTabProps> = ({
  appointments,
  patients,
  onAddAppointment,
  onOpenAgendarModal,
  onUpdateAppointmentStatus,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAppointments = appointments.filter(app => 
    app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadgeClass = (status: Appointment['status']) => {
    switch (status) {
      case 'Confirmado':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Pendente':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Cancelado':
        return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in" id="appointments-tab-container">
      {/* Search & Actions Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-xl border border-outline-variant/40 shadow-sm">
        <div>
          <h2 className="font-display font-bold text-2xl text-primary">Agenda de Atendimentos</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Gerencie os horários e sessões marcadas para os seus atletas de performance.</p>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          {/* Search box */}
          <div className="relative flex-1 md:w-64">
            <Search size={16} className="text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Buscar por atleta ou tipo..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition-all"
            />
          </div>

          <button 
            onClick={onOpenAgendarModal}
            className="px-4 py-2.5 bg-primary text-on-primary rounded-lg font-display text-sm font-semibold hover:bg-primary-container transition-all flex items-center gap-1.5 shadow-md shrink-0 cursor-pointer"
          >
            <Plus size={16} /> Novo Agendamento
          </button>
        </div>
      </div>

      {/* Grid overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric Cards */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant/30 flex items-center gap-4 shadow-sm">
          <div className="p-3.5 bg-blue-50 text-blue-600 rounded-lg">
            <CalendarDays size={22} />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Total Agendados</span>
            <p className="font-display text-2xl font-black text-primary">{appointments.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant/30 flex items-center gap-4 shadow-sm">
          <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-lg">
            <UserCheck size={22} />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Sessões Confirmadas</span>
            <p className="font-display text-2xl font-black text-primary">
              {appointments.filter(a => a.status === 'Confirmado').length}
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant/30 flex items-center gap-4 shadow-sm">
          <div className="p-3.5 bg-amber-50 text-amber-600 rounded-lg">
            <AlertCircle size={22} />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Aguardando Confirmação</span>
            <p className="font-display text-2xl font-black text-primary">
              {appointments.filter(a => a.status === 'Pendente').length}
            </p>
          </div>
        </div>
      </div>

      {/* Table / List View of Schedules */}
      <div className="bg-white rounded-xl border border-outline-variant/30 overflow-hidden shadow-sm">
        {filteredAppointments.length === 0 ? (
          <div className="p-12 text-center text-on-surface-variant italic text-sm">
            Nenhum agendamento encontrado para os filtros selecionados.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-outline-variant/30 text-left text-xs font-bold uppercase tracking-wider text-primary">
                  <th className="p-4">Atleta</th>
                  <th className="p-4">Serviço / Atendimento</th>
                  <th className="p-4">Data & Horário</th>
                  <th className="p-4">Observações</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                {filteredAppointments.map(app => (
                  <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Patient Name */}
                    <td className="p-4 font-semibold text-primary">
                      {app.patientName}
                    </td>

                    {/* Service Category */}
                    <td className="p-4 text-slate-700">
                      {app.type}
                    </td>

                    {/* Date and Time */}
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-800 flex items-center gap-1">
                          <Calendar size={13} className="text-slate-400" /> {new Date(app.date).toLocaleDateString('pt-BR')}
                        </span>
                        <span className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                          <Clock size={13} className="text-slate-400" /> {app.time}
                        </span>
                      </div>
                    </td>

                    {/* Notes */}
                    <td className="p-4 text-on-surface-variant max-w-xs truncate">
                      {app.notes ?? <span className="text-xs italic text-slate-300">Sem notas</span>}
                    </td>

                    {/* Status Pill */}
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 text-xs font-extrabold rounded-full border ${getStatusBadgeClass(app.status)}`}>
                        {app.status}
                      </span>
                    </td>

                    {/* Action buttons */}
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        {app.status !== 'Confirmado' && (
                          <button
                            onClick={() => onUpdateAppointmentStatus(app.id, 'Confirmado')}
                            className="p-1.5 bg-emerald-50 text-emerald-700 rounded hover:bg-emerald-100 transition-colors cursor-pointer"
                            title="Confirmar Agendamento"
                          >
                            <CheckCircle size={16} />
                          </button>
                        )}
                        {app.status !== 'Cancelado' && (
                          <button
                            onClick={() => onUpdateAppointmentStatus(app.id, 'Cancelado')}
                            className="p-1.5 bg-rose-50 text-rose-700 rounded hover:bg-rose-100 transition-colors cursor-pointer"
                            title="Cancelar Agendamento"
                          >
                            <XCircle size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
