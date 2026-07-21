import React, { useState } from 'react';
import { X, Calendar, Clock, DollarSign, FileText, Printer, Check, Shield, AlertCircle, Download } from 'lucide-react';
import { Patient, ClinicalEvolution, Appointment, Exercise } from '../types';
import AppLogo from '../assets/images/logoapp_hq.png';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// 1. NOVA EVOLUÇÃO MODAL
interface NovaEvolucaoModalProps extends ModalProps {
  patient: Patient;
  onAddEvolution: (evolution: Omit<ClinicalEvolution, 'id' | 'sessionNumber' | 'practitionerName' | 'practitionerCrefito'>) => void;
}

export const NovaEvolucaoModal: React.FC<NovaEvolucaoModalProps> = ({ isOpen, onClose, patient, onAddEvolution }) => {
  const [notes, setNotes] = useState('');
  const [mobility, setMobility] = useState(85);
  const [pain, setPain] = useState(2);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('14:00');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) return;
    onAddEvolution({
      date,
      time,
      notes,
      mobilityPercentage: Number(mobility),
      painLevel: Number(pain)
    });
    setNotes('');
    setMobility(85);
    setPain(2);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-outline-variant flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 bg-primary text-on-primary">
          <div className="flex items-center gap-2">
            <span className="p-1 bg-white/10 rounded-lg">
              <FileText size={20} className="text-secondary-fixed" />
            </span>
            <h3 className="font-display font-semibold text-lg text-white">Nova Evolução - {patient.name}</h3>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Data</label>
              <input 
                type="date" 
                value={date} 
                onChange={e => setDate(e.target.value)}
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                required
              />
            </div>
            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Hora</label>
              <input 
                type="time" 
                value={time} 
                onChange={e => setTime(e.target.value)}
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Notas Clínicas / Conduta</label>
            <textarea 
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Descreva a terapia manual realizada, exercícios executados, resposta de dor, testes aplicados e feedback do atleta..."
              className="w-full h-32 p-3 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm resize-none"
              required
            ></textarea>
          </div>

          <div className="space-y-4 pt-2 border-t border-outline-variant">
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Mobilidade Articular</label>
                <span className="font-semibold text-secondary text-sm">{mobility}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={mobility} 
                onChange={e => setMobility(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-secondary"
              />
              <div className="flex justify-between text-[10px] text-on-surface-variant px-1 mt-0.5">
                <span>Déficit Severo</span>
                <span>Normal</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Escala de Dor (EVA)</label>
                <span className="font-semibold text-error text-sm">{pain}/10 (EVA)</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="10" 
                value={pain} 
                onChange={e => setPain(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-error"
              />
              <div className="flex justify-between text-[10px] text-on-surface-variant px-1 mt-0.5">
                <span>0 - Sem Dor</span>
                <span>5 - Moderada</span>
                <span>10 - Intensa</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 border border-outline-variant rounded-lg font-display text-sm font-semibold hover:bg-slate-50 text-on-surface-variant cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="px-5 py-2 bg-primary text-on-primary rounded-lg font-display text-sm font-semibold hover:bg-primary-container transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <Check size={16} /> Salvar Evolução
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 2. GERAR RECIBO MODAL (WITH HIGH-FIDELITY PRINT PREVIEW)
interface GerarReciboModalProps extends ModalProps {
  patient: Patient;
}

export const GerarReciboModal: React.FC<GerarReciboModalProps> = ({ isOpen, onClose, patient }) => {
  const [value, setValue] = useState('180,00');
  const [treatment, setTreatment] = useState('Sessão de Fisioterapia Desportiva e Reabilitação Funcional');
  const [date, setDate] = useState(new Date().toLocaleDateString('pt-BR'));
  const [showPreview, setShowPreview] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden border border-outline-variant flex flex-col my-8 max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 bg-primary text-on-primary">
          <div className="flex items-center gap-2">
            <DollarSign size={20} className="text-secondary-fixed" />
            <h3 className="font-display font-semibold text-lg text-white">Gerar Recibo de Reembolso</h3>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {!showPreview ? (
          <div className="p-6 space-y-4 overflow-y-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded flex gap-3 text-sm text-primary-container">
              <AlertCircle className="shrink-0 text-blue-600" size={18} />
              <div>
                <span className="font-bold">Informação para Reembolso:</span> Recibos em conformidade com o CREFITO facilitam a solicitação de reembolso de planos de saúde para atendimentos de fisioterapia.
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Paciente</label>
                <input 
                  type="text" 
                  value={patient.name} 
                  disabled 
                  className="w-full p-2.5 bg-slate-50 border border-outline-variant rounded-lg text-sm font-medium text-slate-600"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">CPF do Paciente</label>
                <input 
                  type="text" 
                  value={patient.cpf} 
                  disabled 
                  className="w-full p-2.5 bg-slate-50 border border-outline-variant rounded-lg text-sm font-medium text-slate-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Valor do Atendimento (R$)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-on-surface-variant font-semibold">R$</span>
                  <input 
                    type="text" 
                    value={value} 
                    onChange={e => setValue(e.target.value)}
                    className="w-full p-2.5 pl-9 bg-surface border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Data de Emissão</label>
                <input 
                  type="text" 
                  value={date} 
                  onChange={e => setDate(e.target.value)}
                  className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Serviço / Tratamento Realizado</label>
              <input 
                type="text" 
                value={treatment} 
                onChange={e => setTreatment(e.target.value)}
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div className="border-t border-outline-variant pt-4 flex justify-end gap-3">
              <button 
                onClick={onClose}
                className="px-4 py-2 border border-outline-variant rounded-lg font-display text-sm font-semibold hover:bg-slate-50 text-on-surface-variant cursor-pointer"
              >
                Voltar
              </button>
              <button 
                onClick={() => setShowPreview(true)}
                className="px-5 py-2 bg-primary text-on-primary rounded-lg font-display text-sm font-semibold hover:bg-primary-container transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Visualizar Recibo
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col flex-1 overflow-hidden">
            {/* Real Recibo Printable Layout */}
            <div className="p-8 bg-slate-100 overflow-y-auto flex-1">
              <div id="printable-area" className="bg-white p-8 max-w-xl mx-auto border border-outline-variant shadow-lg rounded relative font-sans text-on-surface print:border-none print:shadow-none print:p-0">
                {/* Header */}
                <div className="flex justify-between items-start border-b-2 border-primary pb-4 mb-6">
                  <div>
                    <h4 className="font-display font-bold text-primary text-lg">SHEYLA OECHSLER</h4>
                    <p className="text-[11px] text-on-surface-variant font-medium">CREFITO 75323-F | Fisioterapia Desportiva</p>
                    <p className="text-[10px] text-on-surface-variant">Rua 3450, 222 – Sala 1, Centro, Balneário Camboriú - SC</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-primary text-on-primary font-display font-bold text-sm rounded">RECIBO</span>
                    <p className="text-[10px] text-on-surface-variant mt-1">Nº: {Math.floor(100000 + Math.random() * 900000)}</p>
                  </div>
                </div>

                {/* Recibo Body */}
                <div className="space-y-4 text-xs leading-relaxed text-slate-800">
                  <p>
                    Recebi do(a) Sr.(a) <strong className="text-on-surface">{patient.name}</strong>, inscrito(a) no CPF sob o nº <strong className="text-on-surface">{patient.cpf}</strong>, a importância líquida de:
                  </p>
                  <div className="bg-slate-50 border border-slate-200 p-3 rounded text-center my-2">
                    <span className="font-display text-lg font-bold text-primary">R$ {value}</span>
                  </div>
                  <p>
                    Referente a: <span className="font-semibold text-on-surface">{treatment}</span>.
                  </p>
                  <p className="text-right pt-6">
                    Balneário Camboriú, {date}.
                  </p>
                </div>

                {/* Sign and Stamp Area */}
                <div className="mt-12 flex flex-col items-center border-t border-slate-200 pt-6">
                  <div className="w-48 border-b border-dashed border-slate-400 h-8"></div>
                  <p className="font-display font-semibold text-[11px] text-primary mt-2">Dra. Sheyla Oechsler</p>
                  <p className="text-[10px] text-on-surface-variant">Fisioterapeuta - CREFITO 75323-F</p>
                </div>

                {/* Credentials / Security Check */}
                <div className="mt-8 flex items-center gap-1.5 justify-center border-t border-slate-100 pt-4 text-[9px] text-slate-400">
                  <Shield size={12} className="text-green-600" />
                  <span>Documento em conformidade com as normas reguladoras do CREFITO-10.</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="px-6 py-4 bg-slate-50 border-t border-outline-variant flex justify-between items-center">
              <button 
                onClick={() => setShowPreview(false)}
                className="px-4 py-2 border border-outline-variant rounded-lg font-display text-sm font-semibold hover:bg-slate-100 text-on-surface-variant cursor-pointer"
              >
                Editar Informações
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={onClose}
                  className="px-4 py-2 border border-outline-variant rounded-lg font-display text-sm font-semibold hover:bg-slate-100 text-on-surface-variant cursor-pointer"
                >
                  Fechar
                </button>
                <button 
                  onClick={handlePrint}
                  className="px-5 py-2 bg-secondary text-on-secondary rounded-lg font-display text-sm font-semibold hover:bg-opacity-90 transition-all flex items-center gap-1.5 shadow cursor-pointer"
                >
                  <Printer size={16} /> Imprimir / PDF
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 3. GERAR RELATÓRIO CLÍNICO MODAL
interface GerarRelatorioModalProps extends ModalProps {
  patient: Patient;
  evolutions: ClinicalEvolution[];
}

export const GerarRelatorioModal: React.FC<GerarRelatorioModalProps> = ({ isOpen, onClose, patient, evolutions }) => {
  const [reportTitle, setReportTitle] = useState('LAUDO E PARECER DE EVOLUÇÃO FISIOTERAPÊUTICA');
  const [diagnosticCode, setDiagnosticCode] = useState('CID10 - M76.6 (Tendinite de Aquiles)');
  const [recommendations, setRecommendations] = useState('Recomendado retorno gradual às atividades de corrida com controle de volume. Manter protocolo domiciliar de fortalecimento excêntrico e mobilidade ativa.');
  const [showPreview, setShowPreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const exportToPDF = async () => {
    const element = document.getElementById('printable-report');
    if (!element) return;

    try {
      setIsExporting(true);
      await new Promise(resolve => setTimeout(resolve, 150));

      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      
      const imgHeight = (canvasHeight * pdfWidth) / canvasWidth;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      const fileName = `Prontuario_${patient.name.replace(/\s+/g, '_')}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden border border-outline-variant flex flex-col my-8 max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 bg-primary text-on-primary">
          <div className="flex items-center gap-2">
            <FileText size={20} className="text-secondary-fixed" />
            <h3 className="font-display font-semibold text-lg text-white">Gerar Relatório de Evolução</h3>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {!showPreview ? (
          <div className="p-6 space-y-4 overflow-y-auto">
            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Título do Relatório</label>
              <input 
                type="text" 
                value={reportTitle} 
                onChange={e => setReportTitle(e.target.value)}
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Paciente</label>
                <input 
                  type="text" 
                  value={patient.name} 
                  disabled 
                  className="w-full p-2.5 bg-slate-50 border border-outline-variant rounded-lg text-sm font-medium text-slate-600"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Diagnóstico Clínico / CID</label>
                <input 
                  type="text" 
                  value={diagnosticCode} 
                  onChange={e => setDiagnosticCode(e.target.value)}
                  className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Recomendações e Parecer Final</label>
              <textarea 
                value={recommendations}
                onChange={e => setRecommendations(e.target.value)}
                className="w-full h-32 p-3 bg-surface border border-outline-variant rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                required
              ></textarea>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded text-xs text-on-surface-variant space-y-2">
              <span className="font-semibold block uppercase text-primary">Resumo Automático do Prontuário:</span>
              <ul className="list-disc pl-4 space-y-1">
                <li>Total de sessões registradas no histórico recente: {evolutions.length}</li>
                <li>Último status de dor (EVA): {evolutions[0]?.painLevel ?? 0}/10</li>
                <li>Última Mobilidade Articular medida: {evolutions[0]?.mobilityPercentage ?? 0}%</li>
              </ul>
            </div>

            <div className="border-t border-outline-variant pt-4 flex justify-end gap-3">
              <button 
                onClick={onClose}
                className="px-4 py-2 border border-outline-variant rounded-lg font-display text-sm font-semibold hover:bg-slate-50 text-on-surface-variant cursor-pointer"
              >
                Cancelar
              </button>
              <button 
                onClick={() => setShowPreview(true)}
                className="px-5 py-2 bg-primary text-on-primary rounded-lg font-display text-sm font-semibold hover:bg-primary-container transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Gerar Parecer Completo
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col flex-1 overflow-hidden">
            {/* Printable Report Layout */}
            <div className="p-8 bg-slate-100 overflow-y-auto flex-1">
              <div id="printable-report" className="bg-white p-8 max-w-2xl mx-auto border border-outline-variant shadow-lg rounded font-sans text-on-surface print:border-none print:shadow-none print:p-0">
                {/* Header */}
                <div className="flex justify-between items-center border-b-2 border-primary pb-3 mb-6">
                  <div className="flex items-center gap-4">
                    <img 
                      src={AppLogo} 
                      alt="Sheyla Oechsler Fisioterapia Desportiva" 
                      className="h-16 object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">CREFITO 75323-F</p>
                    <p className="text-[10px] text-slate-400">Balneário Camboriú - SC</p>
                  </div>
                </div>

                {/* Report Title */}
                <div className="text-center mb-6">
                  <h5 className="font-display font-bold text-primary text-sm uppercase tracking-wide border-b border-slate-200 pb-2">{reportTitle}</h5>
                </div>

                {/* Patient Information Section */}
                <div className="bg-slate-50 p-4 rounded border border-slate-100 mb-6 text-xs grid grid-cols-2 gap-y-2 gap-x-4">
                  <div><span className="font-bold text-primary">Atleta:</span> {patient.name}</div>
                  <div><span className="font-bold text-primary">Idade:</span> {patient.age} anos</div>
                  <div><span className="font-bold text-primary">CPF:</span> {patient.cpf}</div>
                  <div><span className="font-bold text-primary">Modalidade:</span> {patient.sport}</div>
                  <div><span className="font-bold text-primary">Contato:</span> {patient.phone}</div>
                  <div><span className="font-bold text-primary">Status do Tratamento:</span> {patient.status}</div>
                  <div className="col-span-2"><span className="font-bold text-primary">Diagnóstico Fisioterapêutico / CID:</span> {diagnosticCode}</div>
                </div>

                {/* Patient History and Objective */}
                <div className="space-y-4 text-xs leading-relaxed text-slate-800 mb-6">
                  <div>
                    <h6 className="font-display font-bold text-primary text-xs uppercase mb-1">1. Histórico Clínico & Anamnese (Queixa Principal)</h6>
                    <p className="text-slate-600 bg-slate-50/50 p-2 border-l-2 border-slate-300 rounded-r">{patient.queixaPrincipal}</p>
                  </div>
                  <div>
                    <h6 className="font-display font-bold text-primary text-xs uppercase mb-1">2. Biomecânica & Diagnóstico Clínico</h6>
                    <p className="text-slate-600 bg-slate-50/50 p-2 border-l-2 border-slate-300 rounded-r">{patient.diagnosticoClinico}</p>
                  </div>
                  
                  {patient.observacoes && patient.observacoes.length > 0 && (
                    <div>
                      <h6 className="font-display font-bold text-primary text-xs uppercase mb-1">3. Histórico de Comorbidades, Cirurgias & Observações</h6>
                      <ul className="list-disc pl-5 text-slate-600 space-y-0.5">
                        {patient.observacoes.map((obs, index) => (
                          <li key={index}>{obs}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h6 className="font-display font-bold text-primary text-xs uppercase mb-1">4. Métricas e Status Atual de Desempenho</h6>
                    <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded border border-slate-100">
                      <div>
                        <span className="text-[10px] text-slate-500 block uppercase font-semibold">Capacidade Funcional</span>
                        <span className="text-sm font-bold text-secondary">{patient.functionalCapacity}%</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block uppercase font-semibold">Total de Sessões</span>
                        <span className="text-sm font-bold text-primary">{patient.sessionsCount} sessões</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Evolution History Timeline in report */}
                  <div>
                    <h6 className="font-display font-bold text-primary text-xs uppercase mb-2">5. Histórico Completo de Evolução Diária</h6>
                    <table className="w-full border-collapse text-[11px]">
                      <thead>
                        <tr className="bg-slate-100 text-left text-primary">
                          <th className="p-1.5 border border-slate-200">Sessão</th>
                          <th className="p-1.5 border border-slate-200">Data</th>
                          <th className="p-1.5 border border-slate-200">Conduta / Nota de Tratamento</th>
                          <th className="p-1.5 border border-slate-200 text-center">Mobilidade</th>
                          <th className="p-1.5 border border-slate-200 text-center">EVA (Dor)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {evolutions.map((ev, idx) => (
                          <tr key={ev.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}>
                            <td className="p-1.5 border border-slate-200 font-semibold">#{ev.sessionNumber}</td>
                            <td className="p-1.5 border border-slate-200 whitespace-nowrap">{new Date(ev.date).toLocaleDateString('pt-BR')}</td>
                            <td className="p-1.5 border border-slate-200 text-slate-600">{ev.notes}</td>
                            <td className="p-1.5 border border-slate-200 text-center font-medium text-secondary">{ev.mobilityPercentage}%</td>
                            <td className="p-1.5 border border-slate-200 text-center font-medium text-error">{ev.painLevel}/10</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <h6 className="font-display font-bold text-primary text-xs uppercase mb-1">6. Parecer Clínico & Recomendações Futuras</h6>
                    <p className="text-slate-700 bg-emerald-50/40 p-2.5 border-l-2 border-secondary rounded-r font-medium">{recommendations}</p>
                  </div>
                </div>

                {/* Signature */}
                <div className="mt-12 flex flex-col items-center border-t border-slate-200 pt-6">
                  <div className="w-48 border-b border-dashed border-slate-400 h-8"></div>
                  <p className="font-display font-semibold text-[11px] text-primary mt-2">Dra. Sheyla Oechsler</p>
                  <p className="text-[10px] text-on-surface-variant">CREFITO 75323-F | Fisioterapeuta Especialista</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="px-6 py-4 bg-slate-50 border-t border-outline-variant flex justify-between items-center flex-wrap gap-3">
              <button 
                onClick={() => setShowPreview(false)}
                className="px-4 py-2 border border-outline-variant rounded-lg font-display text-sm font-semibold hover:bg-slate-100 text-on-surface-variant cursor-pointer"
              >
                Editar Informações
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={onClose}
                  className="px-4 py-2 border border-outline-variant rounded-lg font-display text-sm font-semibold hover:bg-slate-100 text-on-surface-variant cursor-pointer"
                >
                  Fechar
                </button>
                <button 
                  onClick={exportToPDF}
                  disabled={isExporting}
                  className="px-5 py-2 bg-primary text-white rounded-lg font-display text-sm font-semibold hover:bg-opacity-90 transition-all flex items-center gap-1.5 shadow cursor-pointer disabled:opacity-50"
                >
                  {isExporting ? (
                    <>
                      <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-1"></span>
                      Exportando...
                    </>
                  ) : (
                    <>
                      <Download size={16} /> Exportar PDF
                    </>
                  )}
                </button>
                <button 
                  onClick={handlePrint}
                  className="px-5 py-2 bg-secondary text-on-secondary rounded-lg font-display text-sm font-semibold hover:bg-opacity-90 transition-all flex items-center gap-1.5 shadow cursor-pointer"
                >
                  <Printer size={16} /> Imprimir Relatório
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 4. AGENDAR CONSULTA MODAL
interface AgendarConsultaModalProps extends ModalProps {
  patients: Patient[];
  onAddAppointment: (appointments: Omit<Appointment, 'id' | 'status'>[]) => void;
}

interface AppointmentDateRow {
  date: string;
  time: string;
}

export const AgendarConsultaModal: React.FC<AgendarConsultaModalProps> = ({ isOpen, onClose, patients, onAddAppointment }) => {
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id ?? '');
  const [dateRows, setDateRows] = useState<AppointmentDateRow[]>([
    { date: new Date().toISOString().split('T')[0], time: '14:00' }
  ]);
  const [type, setType] = useState('Reabilitação Funcional');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleAddDateRow = () => {
    setDateRows(prev => [...prev, { date: new Date().toISOString().split('T')[0], time: '14:00' }]);
  };

  const handleRemoveDateRow = (index: number) => {
    setDateRows(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleDateRowChange = (index: number, field: keyof AppointmentDateRow, value: string) => {
    setDateRows(prev => prev.map((row, idx) => idx === index ? { ...row, [field]: value } : row));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const patientObj = patients.find(p => p.id === selectedPatientId);
    if (!patientObj) return;

    const validRows = dateRows.filter(row => row.date.trim() && row.time.trim());
    if (validRows.length === 0) return;

    onAddAppointment(validRows.map(row => ({
      patientId: selectedPatientId,
      patientName: patientObj.name,
      date: row.date,
      time: row.time,
      type,
      notes: notes.trim() ? notes : undefined
    })));

    setNotes('');
    setDateRows([{ date: new Date().toISOString().split('T')[0], time: '14:00' }]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden border border-outline-variant flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-primary text-on-primary">
          <div className="flex items-center gap-2">
            <Calendar size={20} className="text-secondary-fixed" />
            <h3 className="font-display font-semibold text-lg text-white">Agendar Nova Consulta</h3>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Selecionar Paciente</label>
            <select 
              value={selectedPatientId}
              onChange={e => setSelectedPatientId(e.target.value)}
              className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              required
            >
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.sport})</option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Datas e horários</label>
                <p className="text-xs text-on-surface-variant">Adicione uma ou mais datas para o mesmo paciente.</p>
              </div>
              <button
                type="button"
                onClick={handleAddDateRow}
                className="px-3 py-2 bg-secondary text-on-secondary rounded-lg text-sm font-semibold hover:bg-secondary-container transition-all"
              >
                + Adicionar Data
              </button>
            </div>

            {dateRows.map((row, index) => (
              <div key={index} className="grid grid-cols-2 gap-4 items-end">
                <div>
                  <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Data</label>
                  <input
                    type="date"
                    value={row.date}
                    onChange={e => handleDateRowChange(index, 'date', e.target.value)}
                    className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Horário</label>
                    <input
                      type="time"
                      value={row.time}
                      onChange={e => handleDateRowChange(index, 'time', e.target.value)}
                      className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                      required
                    />
                  </div>
                  {dateRows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveDateRow(index)}
                      className="mt-6 p-2 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 transition"
                      aria-label="Remover data"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Tipo de Atendimento</label>
            <select 
              value={type}
              onChange={e => setType(e.target.value)}
              className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
            >
              <option value="Reabilitação Funcional">Reabilitação Funcional</option>
              <option value="Avaliação Cinemática / Biomecânica">Avaliação Cinemática / Biomecânica</option>
              <option value="Prevenção de Lesões">Prevenção de Lesões</option>
              <option value="Recovery / Recuperação Pós-Treino">Recovery / Recuperação Pós-Treino</option>
            </select>
          </div>

          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Observações (Opcional)</label>
            <textarea 
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Ex: Foco em terapia manual, paciente queixou de rigidez..."
              className="w-full h-20 p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary resize-none"
            ></textarea>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 border border-outline-variant rounded-lg font-display text-sm font-semibold hover:bg-slate-50 text-on-surface-variant cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="px-5 py-2 bg-primary text-on-primary rounded-lg font-display text-sm font-semibold hover:bg-primary-container transition-all flex items-center gap-1.5 shadow cursor-pointer"
            >
              Confirmar Agendamento
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 5. ADICIONAR PACIENTE MODAL
interface AdicionarPacienteModalProps extends ModalProps {
  onAddPatient: (patient: Patient) => void;
}

export const AdicionarPacienteModal: React.FC<AdicionarPacienteModalProps> = ({ isOpen, onClose, onAddPatient }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [cpf, setCpf] = useState('');
  const [phone, setPhone] = useState('');
  const [sport, setSport] = useState('Atleta de Corrida de Rua');
  const [status, setStatus] = useState<Patient['status']>('EM AVALIAÇÃO');
  const [queixaPrincipal, setQueixaPrincipal] = useState('');
  const [diagnosticoClinico, setDiagnosticoClinico] = useState('');
  const [observacoesText, setObservacoesText] = useState('');
  const [functionalCapacity, setFunctionalCapacity] = useState('50');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Generate avatar initials (e.g. "João Silva" -> "JS")
    const initials = name
      .trim()
      .split(/\s+/)
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'P';

    const cleanCpf = cpf.trim() || '---.---.------';
    const cleanPhone = phone.trim() || '(47) ---------';

    // Parse observations
    const observacoes = observacoesText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    const newPatient: Patient = {
      id: `patient-${Date.now()}`,
      name: name.trim(),
      age: parseInt(age, 10) || 30,
      cpf: cleanCpf,
      phone: cleanPhone,
      sport,
      status,
      avatarInitials: initials,
      queixaPrincipal: queixaPrincipal.trim() || 'Nenhuma queixa inicial relatada.',
      diagnosticoClinico: diagnosticoClinico.trim() || 'A ser avaliado.',
      observacoes,
      sessionsCount: 0,
      functionalCapacity: parseInt(functionalCapacity, 10) || 50,
      recoveryProgressHistory: [
        { session: 'Inicial', value: parseInt(functionalCapacity, 10) || 50 }
      ]
    };

    onAddPatient(newPatient);

    // Reset Form
    setName('');
    setAge('');
    setCpf('');
    setPhone('');
    setSport('Atleta de Corrida de Rua');
    setStatus('EM AVALIAÇÃO');
    setQueixaPrincipal('');
    setDiagnosticoClinico('');
    setObservacoesText('');
    setFunctionalCapacity('50');
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-outline-variant flex flex-col my-8">
        <div className="flex items-center justify-between px-6 py-4 bg-primary text-on-primary">
          <div className="flex items-center gap-2">
            <Shield size={20} className="text-secondary-fixed" />
            <h3 className="font-display font-semibold text-lg text-white">Cadastrar Novo Atleta</h3>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 md:col-span-1">
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Nome Completo *</label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                placeholder="Ex: Carlos Alberto"
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                required
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Idade *</label>
              <input 
                type="number" 
                value={age} 
                onChange={e => setAge(e.target.value)}
                placeholder="Ex: 34"
                min="1"
                max="120"
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">CPF</label>
              <input 
                type="text" 
                value={cpf} 
                onChange={e => setCpf(e.target.value)}
                placeholder="Ex: 000.000.000-00"
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Telefone / Celular</label>
              <input 
                type="text" 
                value={phone} 
                onChange={e => setPhone(e.target.value)}
                placeholder="Ex: (47) 99999-9999"
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Esporte / Modalidade</label>
              <input 
                type="text" 
                value={sport} 
                onChange={e => setSport(e.target.value)}
                placeholder="Ex: Atleta de Corrida de Rua"
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Status Inicial</label>
              <select 
                value={status}
                onChange={e => setStatus(e.target.value as Patient['status'])}
                className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              >
                <option value="EM AVALIAÇÃO">EM AVALIAÇÃO</option>
                <option value="EM RECUPERAÇÃO">EM RECUPERAÇÃO</option>
                <option value="MANUTENÇÃO">MANUTENÇÃO</option>
                <option value="ALTA CLÍNICA">ALTA CLÍNICA</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Capacidade Funcional Inicial ({functionalCapacity}%)</label>
            <input 
              type="range" 
              min="0" 
              max="100"
              value={functionalCapacity} 
              onChange={e => setFunctionalCapacity(e.target.value)}
              className="w-full accent-primary cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-medium">
              <span>0% (Incapacidade)</span>
              <span>50%</span>
              <span>100% (Funcionalidade Máxima)</span>
            </div>
          </div>

          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Queixa Principal / Anamnese</label>
            <textarea 
              value={queixaPrincipal}
              onChange={e => setQueixaPrincipal(e.target.value)}
              placeholder="Descreva a queixa principal e histórico de dor do atleta..."
              className="w-full h-20 p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary resize-none"
            ></textarea>
          </div>

          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Diagnóstico Clínico / Fisioterapêutico</label>
            <input 
              type="text" 
              value={diagnosticoClinico}
              onChange={e => setDiagnosticoClinico(e.target.value)}
              placeholder="Ex: Tendinopatia patelar grau I com desequilíbrio muscular de quadríceps..."
              className="w-full p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Comorbidades / Cirurgias / Obs (Uma por linha)</label>
            <textarea 
              value={observacoesText}
              onChange={e => setObservacoesText(e.target.value)}
              placeholder="Ex: Cirurgia LCA (2020)&#10;Asma controlada&#10;Hipertenso"
              className="w-full h-20 p-2.5 bg-surface border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary resize-none"
            ></textarea>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 border border-outline-variant rounded-lg font-display text-sm font-semibold hover:bg-slate-50 text-on-surface-variant cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="px-5 py-2 bg-primary text-on-primary rounded-lg font-display text-sm font-semibold hover:bg-primary-container transition-all flex items-center gap-1.5 shadow cursor-pointer"
            >
              Confirmar Cadastro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
