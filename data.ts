import { Patient, ClinicalEvolution, Appointment, Exercise, PrescribedExercise } from './types';

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'joao-silva',
    name: 'João Silva',
    sport: 'Atleta de Corrida de Rua',
    cpf: '039.104.296-80',
    age: 32,
    phone: '(47) 99973-1903',
    status: 'EM RECUPERAÇÃO',
    avatarInitials: 'JS',
    queixaPrincipal: 'Dor aguda no tendão de Aquiles após treino de tiros (10x400m). Sensação de rigidez matinal persistente.',
    diagnosticoClinico: 'Tendinopatia de Aquiles insercional leve. Alteração biomecânica de retropé durante a fase de propulsão.',
    observacoes: ['Hipertenso controlado', 'Cirurgia LCA (2018)', 'Sem alergias'],
    sessionsCount: 12,
    functionalCapacity: 85,
    kmPerYear: '2.5k KM',
    recoveryProgressHistory: [
      { session: 'Sessão 1', value: 20 },
      { session: 'Sessão 2', value: 45 },
      { session: 'Sessão 3', value: 65 },
      { session: 'Sessão 4', value: 85 },
      { session: 'Sessão 5', value: 95 }
    ]
  },
  {
    id: 'mariana-souza',
    name: 'Mariana Souza',
    sport: 'Atleta de Natação (Nado Borboleta)',
    cpf: '085.234.567-12',
    age: 26,
    phone: '(47) 98845-3211',
    status: 'EM RECUPERAÇÃO',
    avatarInitials: 'MS',
    queixaPrincipal: 'Dor na face anterior do ombro direito ao realizar a fase de recuperação do nado. Início insidioso há 3 semanas.',
    diagnosticoClinico: 'Síndrome do impacto subacromial grau I (Ombro de Nadador). Discinésia escapular associada.',
    observacoes: ['Asma leve sob controle', 'Sem cirurgias prévias', 'Alergia a AINEs'],
    sessionsCount: 8,
    functionalCapacity: 75,
    swimmingHours: '15h/semana',
    recoveryProgressHistory: [
      { session: 'Sessão 1', value: 30 },
      { session: 'Sessão 2', value: 40 },
      { session: 'Sessão 3', value: 55 },
      { session: 'Sessão 4', value: 70 },
      { session: 'Sessão 5', value: 75 }
    ]
  },
  {
    id: 'pedro-santos',
    name: 'Pedro Santos',
    sport: 'Praticante de CrossFit',
    cpf: '102.394.885-44',
    age: 29,
    phone: '(47) 99122-3838',
    status: 'ALTA CLÍNICA',
    avatarInitials: 'PS',
    queixaPrincipal: 'Dor lombar aguda incapacitante após realizar levantamento de peso (Deadlift) com carga elevada.',
    diagnosticoClinico: 'Estiramento muscular paravertebral lombar. Déficit de ativação do complexo Core e instabilidade pélvica.',
    observacoes: ['Nenhuma comorbidade', 'Sem cirurgias', 'Sem alergias'],
    sessionsCount: 15,
    functionalCapacity: 100,
    trainingHours: '5x/semana',
    recoveryProgressHistory: [
      { session: 'Sessão 1', value: 15 },
      { session: 'Sessão 2', value: 30 },
      { session: 'Sessão 3', value: 50 },
      { session: 'Sessão 4', value: 80 },
      { session: 'Sessão 5', value: 100 }
    ]
  }
];

export const INITIAL_EVOLUTIONS: Record<string, ClinicalEvolution[]> = {
  'joao-silva': [
    {
      id: 'e1',
      sessionNumber: 4,
      date: '2026-07-19',
      time: '14:00',
      notes: 'Terapia manual compressiva + Crioterapia. Ganho de 5º de dorsiflexão. Dor reduzida para EVA 2.',
      mobilityPercentage: 85,
      painLevel: 2,
      practitionerName: 'Sheyla Oechsler',
      practitionerCrefito: '75323-F'
    },
    {
      id: 'e2',
      sessionNumber: 3,
      date: '2026-07-12',
      time: '09:30',
      notes: 'Eletroterapia + Exercícios excêntricos de baixa carga. Paciente tolerou bem a carga proposta.',
      mobilityPercentage: 70,
      painLevel: 4,
      practitionerName: 'Sheyla Oechsler',
      practitionerCrefito: '75323-F'
    },
    {
      id: 'e3',
      sessionNumber: 2,
      date: '2026-07-10',
      time: '10:15',
      notes: 'Avaliação inicial e definição de protocolo. Foco em controle de processo inflamatório e analgesia.',
      mobilityPercentage: 55,
      painLevel: 7,
      practitionerName: 'Sheyla Oechsler',
      practitionerCrefito: '75323-F'
    }
  ],
  'mariana-souza': [
    {
      id: 'e4',
      sessionNumber: 5,
      date: '2026-07-18',
      time: '16:00',
      notes: 'Trabalho de fortalecimento de rotadores externos com faixa elástica. Liberação miofascial de peitoral menor. Dor reduzida no gesto esportivo.',
      mobilityPercentage: 75,
      painLevel: 3,
      practitionerName: 'Sheyla Oechsler',
      practitionerCrefito: '75323-F'
    },
    {
      id: 'e5',
      sessionNumber: 4,
      date: '2026-07-15',
      time: '11:00',
      notes: 'Laserterapia de baixa intensidade em tendão do supraespinhal. Exercício de mobilidade torácica com bastão.',
      mobilityPercentage: 60,
      painLevel: 5,
      practitionerName: 'Sheyla Oechsler',
      practitionerCrefito: '75323-F'
    }
  ],
  'pedro-santos': [
    {
      id: 'e6',
      sessionNumber: 10,
      date: '2026-07-11',
      time: '08:00',
      notes: 'Paciente totalmente assintomático durante agachamento e deadlift com carga progressiva. Excelente controle de Core. Recebeu alta clínica.',
      mobilityPercentage: 100,
      painLevel: 0,
      practitionerName: 'Sheyla Oechsler',
      practitionerCrefito: '75323-F'
    },
    {
      id: 'e7',
      sessionNumber: 9,
      date: '2026-07-04',
      time: '15:30',
      notes: 'Dry needling em quadrado lombar bilateral. Treino de estabilização segmentar com pranchas dinâmicas.',
      mobilityPercentage: 90,
      painLevel: 1,
      practitionerName: 'Sheyla Oechsler',
      practitionerCrefito: '75323-F'
    }
  ]
};

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    patientId: 'joao-silva',
    patientName: 'João Silva',
    date: '2026-07-22',
    time: '14:00',
    type: 'Reabilitação',
    notes: 'Manter foco nos exercícios de força e mobilidade',
    status: 'Confirmado'
  },
  {
    id: 'a2',
    patientId: 'mariana-souza',
    patientName: 'Mariana Souza',
    date: '2026-07-23',
    time: '16:00',
    type: 'Reabilitação',
    notes: 'Avaliar amplitude de abdução de ombro',
    status: 'Confirmado'
  },
  {
    id: 'a3',
    patientId: 'joao-silva',
    patientName: 'João Silva',
    date: '2026-07-25',
    time: '09:00',
    type: 'Reabilitação',
    status: 'Pendente'
  }
];

export const AVAILABLE_EXERCISES: Exercise[] = [
  {
    id: 'ex1',
    name: 'Excêntrico de Sóleo no Degrau',
    category: 'Fortalecimento',
    description: 'Subir com os dois pés no degrau, retirar o pé não acometido e descer lentamente o calcanhar do pé lesionado abaixo da linha do degrau.',
    sets: '3 séries de 15 repetições',
    restTime: '1 min'
  },
  {
    id: 'ex2',
    name: 'Mobilidade de Tornozelo na Parede',
    category: 'Mobilidade',
    description: 'Em pé de frente para a parede, avançar o joelho em direção à parede sem retirar o calcanhar do chão.',
    sets: '3 séries de 10 repetições',
    holdTime: '5 segundos por repetição'
  },
  {
    id: 'ex3',
    name: 'Rotação Externa de Ombro com Elástico',
    category: 'Fortalecimento',
    description: 'Cotovelo a 90º colado ao corpo, realizar rotação externa controlando a fase excêntrica de retorno.',
    sets: '3 séries de 12 repetições',
    restTime: '45s'
  },
  {
    id: 'ex4',
    name: 'Estabilização Escapular na Parede (Wall Slides)',
    category: 'Estabilidade',
    description: 'Costas e braços apoiados na parede na posição de candelabro, deslizar os braços para cima mantendo o contato com a parede.',
    sets: '3 séries de 10 repetições'
  },
  {
    id: 'ex5',
    name: 'Prancha Abdominal Dinâmica (Bird Dog)',
    category: 'Estabilidade',
    description: 'Em 4 apoios, estender braço direito e perna esquerda simultaneamente, mantendo a pelve e tronco neutros.',
    sets: '3 séries de 12 repetições alternadas',
    holdTime: '3s por lado'
  }
];

export const INITIAL_PRESCRIBED_EXERCISES: PrescribedExercise[] = [
  {
    id: 'p1',
    patientId: 'joao-silva',
    exerciseId: 'ex1',
    name: 'Excêntrico de Sóleo no Degrau',
    category: 'Fortalecimento',
    sets: '3x15 repetições',
    description: 'Descer calcanhar lentamente. Foco no tendão de Aquiles.',
    frequency: '2 vezes ao dia (Manhã e Noite)'
  },
  {
    id: 'p2',
    patientId: 'joao-silva',
    exerciseId: 'ex2',
    name: 'Mobilidade de Tornozelo na Parede',
    category: 'Mobilidade',
    sets: '3x10 repetições',
    description: 'Alongamento dinâmico sem tirar o calcanhar do solo.',
    frequency: '1 vez ao dia antes de correr'
  },
  {
    id: 'p3',
    patientId: 'mariana-souza',
    exerciseId: 'ex3',
    name: 'Rotação Externa de Ombro com Elástico',
    category: 'Fortalecimento',
    sets: '3x12 repetições',
    description: 'Controlar o retorno. Manter cotovelo fixo na lateral.',
    frequency: 'Todos os dias antes do treino'
  }
];
