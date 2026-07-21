export interface ClinicalEvolution {
  id: string;
  sessionNumber: number;
  date: string; // e.g., "2026-07-19" or "Ontem"
  time: string; // e.g., "14:00"
  notes: string;
  mobilityPercentage: number;
  painLevel: number; // EVA scale 0-10
  practitionerName: string;
  practitionerCrefito: string;
}

export interface Patient {
  id: string;
  name: string;
  sport: string; // e.g., "Atleta de Corrida de Rua"
  cpf: string;
  age: number;
  phone: string;
  status: 'EM RECUPERAÇÃO' | 'ALTA CLÍNICA' | 'EM AVALIAÇÃO' | 'MANUTENÇÃO';
  avatarInitials: string;
  // Clinical History
  queixaPrincipal: string;
  diagnosticoClinico: string;
  observacoes: string[];
  // Stats
  sessionsCount: number;
  functionalCapacity: number; // percentage
  kmPerYear?: string; // e.g., "2.5k"
  swimmingHours?: string; // customized based on sport
  trainingHours?: string;
  // Progress history for chart
  recoveryProgressHistory: {
    session: string;
    value: number; // 0-100 progress
  }[];
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  type: string; // e.g., "Reabilitação", "Avaliação"
  notes?: string;
  status: 'Confirmado' | 'Pendente' | 'Cancelado';
}

export interface Exercise {
  id: string;
  name: string;
  category: 'Mobilidade' | 'Fortalecimento' | 'Estabilidade' | 'Propriocepção';
  description: string;
  sets: string; // e.g., "3x12"
  holdTime?: string; // e.g., "30s"
  restTime?: string; // e.g., "1 min"
}

export interface PrescribedExercise {
  id: string;
  patientId: string;
  exerciseId: string;
  name: string;
  category: string;
  sets: string;
  description: string;
  frequency: string; // e.g., "2x ao dia"
}
