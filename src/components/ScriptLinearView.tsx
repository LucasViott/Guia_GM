import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  UserCheck,
  CreditCard,
  FileText,
  AlertOctagon,
  ChevronRight,
  ShieldAlert,
  PhoneForwarded,
  Shield,
  PhoneOutgoing,
  PhoneIncoming,
  ShieldCheck
} from 'lucide-react';
import { DynamicVars, SCRIPT_STAGES, OBJECTIONS_CATALOG } from '../data/guideData';
import { SpeechCard } from './SpeechCard';
import { QualityAlertBox } from './QualityAlertBox';
import { ScriptReceptivoView } from './ScriptReceptivoView';
import { ScriptPreventivoView } from './ScriptPreventivoView';

interface ScriptLinearViewProps {
  vars: DynamicVars;
  activeStage: number;
  onSelectStage: (stage: number) => void;
  onToast: (msg: string) => void;
  onResetCall?: () => void;
}

export const ScriptLinearView: React.FC<ScriptLinearViewProps> = ({
  vars,
  activeStage,
  onSelectStage,
  onToast,
  onResetCall
}) => {
  // Modalidade de Atendimento: Ativo, Receptivo ou Preventivo
  const [modalidadeAtendimento, setModalidadeAtendimento] = useState<'ativo' | 'receptivo' | 'preventivo'>('ativo');

  // Branch sub-selections
  const [selectedBranchStage1, setSelectedBranchStage1] = useState<string | null>(null);
  const [selectedBranchStage2, setSelectedBranchStage2] = useState<string | null>(null);
  const [selectedObjectionId, setSelectedObjectionId] = useState<string | null>(null);

  // Group filter for Stage 3 objections
  const [objectionTab, setObjectionTab] = useState<'propostas' | 'reclamacoes'>('propostas');

  const filteredObjections = OBJECTIONS_CATALOG.filter(obj => obj.group === objectionTab);
  const selectedObjection = OBJECTIONS_CATALOG.find(obj => obj.id === selectedObjectionId);

  return (
    <div className="space-y-6">
      {/* CAMPO DE SELEÇÃO: ATENDIMENTO ATIVO, RECEPTIVO E PREVENTIVO */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              Modalidade do Contato
            </span>
            <span className="font-bold text-sm text-slate-800">
              Selecione o Roteiro Operacional:
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200 max-w-md w-full sm:w-auto">
            <button
              onClick={() => setModalidadeAtendimento('ativo')}
              className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                modalidadeAtendimento === 'ativo'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <PhoneOutgoing className="w-3.5 h-3.5 shrink-0" />
              <span>Ativo</span>
            </button>

            <button
              onClick={() => setModalidadeAtendimento('receptivo')}
              className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                modalidadeAtendimento === 'receptivo'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <PhoneIncoming className="w-3.5 h-3.5 shrink-0" />
              <span>Receptivo</span>
            </button>

            <button
              onClick={() => setModalidadeAtendimento('preventivo')}
              className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                modalidadeAtendimento === 'preventivo'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Preventivo</span>
            </button>
          </div>
        </div>
      </div>

      {/* RENDERIZAÇÃO CONFORME A MODALIDADE */}
      {modalidadeAtendimento === 'receptivo' && (
        <ScriptReceptivoView vars={vars} onToast={onToast} />
      )}

      {modalidadeAtendimento === 'preventivo' && (
        <ScriptPreventivoView vars={vars} onToast={onToast} />
      )}

      {modalidadeAtendimento === 'ativo' && (
        <>
          {/* Indicador de Passos das 4 Etapas */}
          <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-xs">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {SCRIPT_STAGES.map(stage => {
            const isActive = activeStage === stage.id;
            const isCompleted = activeStage > stage.id;

            return (
              <button
                key={stage.id}
                onClick={() => onSelectStage(stage.id)}
                className={`flex items-center gap-2.5 p-2.5 rounded-lg text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 hover:bg-emerald-100'
                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isActive
                      ? 'bg-white text-blue-700'
                      : isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {isCompleted ? '✓' : stage.id}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">
                    {stage.shortTitle}
                  </div>
                  <div
                    className={`text-[10px] truncate ${
                      isActive ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    Passo {stage.id} de 4
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= ESTÁGIO 1 ================= */}
      {activeStage === 1 && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Etapa 1.1 · Apresentação & Identificação Positiva
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  Abertura Segura sem Quebra de Sigilo Bancário
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8">
                <SpeechCard
                  speech={`Bom dia/Boa tarde, posso falar com o(a) Sr.(a) ${vars.nomeCliente}? Meu nome é ${vars.primeiroNomeOperador} do escritório Bulgarelli Advogados em nome da GM Financial. Informo que este contato está sendo gravado, e para seguirmos com o atendimento com total segurança, poderia por gentileza confirmar os 06 (seis) primeiros números do seu CPF?`}
                  note={`Se o cliente indagar o que é a GM Financial, esclareça que é o novo nome de relacionamento da Chevrolet Serviços Financeiros. Em casos de PJ, solicite os 6 dígitos do CNPJ ou CPF do avalista.`}
                  onCopySuccess={() => onToast('Fala da Etapa 1 copiada!')}
                />
              </div>
              <div className="lg:col-span-4">
                <QualityAlertBox
                  alert={{
                    title: 'Abertura & Confirmação (NCG)',
                    badge: 'NCG (100) / -1 Pt',
                    type: 'critical',
                    pointsDeduction: 'Zera (NCG 100) na confirmação | -1 pt por item de abertura',
                    items: [
                      'Confirmar 6 dígitos do CPF/CNPJ + 1 pergunta de segurança (modelo, ano ou 2 últimos dígitos da placa) [NCG 100].',
                      'Confirmar nome completo do cliente ou responsável pelo pagamento (-1 pt).',
                      'Apresentar seu primeiro nome no início do contato (-1 pt).',
                      'Informar escritório Bulgarelli e separar do credor GM Financial (-1 pt).',
                      'Informar que o contato está sendo gravado/monitorado (-1 pt).'
                    ]
                  }}
                />
              </div>
            </div>
          </div>

          {/* Atualização Cadastral */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Etapa 1.2 · Confirmação dos Dados Cadastrais
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  Atualização Cadastral (Telefone & E-mail Obrigatórios · Endereço Facultativo)
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8">
                <SpeechCard
                  speech={`Para mantermos seu cadastro protegido e garantir o envio correto de segundas vias e comprovantes, vamos confirmar seus dados: seu e-mail cadastrado continua sendo ${vars.emailCliente}? Este telefone ${vars.telefoneCliente} possui WhatsApp ativo para receber o código de barras e o boleto em PDF? Gostaria de adicionar outro número para recados?`}
                  note="A confirmação de endereço passou a não ser obrigatória pela diretriz operacional. Mantenha o foco em validar Telefone (WhatsApp) e E-mail ativo para envio do boleto."
                  onCopySuccess={() => onToast('Fala cadastral copiada!')}
                />
              </div>
              <div className="lg:col-span-4">
                <QualityAlertBox
                  alert={{
                    title: 'Confirmação de Contato',
                    badge: '-1 Pt',
                    type: 'warning',
                    pointsDeduction: '-1 ponto se não confirmar telefone e e-mail',
                    items: [
                      '1. Confirmar telefone válido de contato / WhatsApp (Obrigatório — Peso 1).',
                      '2. Confirmar e-mail de contato durante o atendimento (Obrigatório — Peso 1).',
                      '3. Endereço completo com CEP (Facultativo / Não Obrigatório).',
                      '*Nota: Não confirmar endereço NÃO desconta pontos na monitoria.'
                    ]
                  }}
                />
              </div>
            </div>

            {/* Caminhos de Resposta do Passo 1 */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                ➔ Qual foi o desfecho da identificação? (Selecione o Próximo Caminho):
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <button
                  onClick={() => onSelectStage(2)}
                  className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/60 hover:bg-blue-100/70 text-left transition-colors group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-blue-900">
                    <span>Confirmou Dados</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="text-[11px] text-blue-700 mt-1">
                    Avançar para Apresentação do Débito (Etapa 2).
                  </div>
                </button>

                <button
                  onClick={() => setSelectedBranchStage1('terceiro_responsavel')}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedBranchStage1 === 'terceiro_responsavel'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-800">Terceiro Responsável</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Quem atendeu responde financeiramente pelo veículo.
                  </div>
                </button>

                <button
                  onClick={() => setSelectedBranchStage1('terceiro_recado')}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedBranchStage1 === 'terceiro_recado'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-800">Recado com Terceiro</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Não responsável; deixar 0800 sem expor valores.
                  </div>
                </button>

                <button
                  onClick={() => setSelectedBranchStage1('falecido')}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedBranchStage1 === 'falecido'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-800">Cliente Falecido</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Certidão de óbito e seguro MetLife Prestamista.
                  </div>
                </button>
              </div>

              {/* Detalhe da Ramificação do Estágio 1 */}
              {selectedBranchStage1 === 'terceiro_responsavel' && (
                <div className="mt-4 p-4 rounded-xl border border-blue-200 bg-white grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-8">
                    <SpeechCard
                      label="Fala com Terceiro Responsável pelo Pagamento"
                      speech={`Bom dia/Boa tarde. Gostaria de falar com o(a) Sr.(a) [NOME RESPONSÁVEL]. Meu nome é ${vars.primeiroNomeOperador} do escritório Bulgarelli Advogados em nome da GM Financial. Este contato é gravado. O contato diz respeito ao contrato do cliente ${vars.nomeCliente}. O(a) senhor(a) é quem responde pelo pagamento? Para darmos continuidade com segurança, poderia confirmar os 6 primeiros dígitos do CPF do titular e modelo do carro?`}
                    />
                    <div className="mt-3">
                      <button
                        onClick={() => onSelectStage(2)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs flex items-center gap-1.5"
                      >
                        <span>Dados Confirmados · Avançar para Apresentação do Débito</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="lg:col-span-4">
                    <QualityAlertBox
                      alert={{
                        title: 'Atenção com Terceiro',
                        badge: 'NCG (100) / -1 Pt',
                        type: 'critical',
                        pointsDeduction: 'Zera (NCG 100) se não validar ou vazar dados',
                        items: [
                          'Confirmar nome completo do responsável e se responde pelo pagamento (-1 pt).',
                          '6 primeiros dígitos do CPF do titular + 1 pergunta de segurança [NCG 100].',
                          'Confirmar telefone e e-mail do responsável durante o atendimento (-1 pt).'
                        ]
                      }}
                    />
                  </div>
                </div>
              )}

              {selectedBranchStage1 === 'terceiro_recado' && (
                <div className="mt-4 p-4 rounded-xl border border-slate-200 bg-white grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-8">
                    <SpeechCard
                      label="Fala para Recado (Sigilo Bancário)"
                      speech={`Sr.(a) [NOME DO INTERLOCUTOR], meu nome é ${vars.primeiroNomeOperador} da Bulgarelli Advogados em nome da GM Financial. Por gentileza, o(a) senhor(a) poderia anotar um recado importante para que o(a) Sr.(a) ${vars.nomeCliente} nos retorne no telefone gratuito 0800 056 2410 ou WhatsApp oficial (11) 3185-8052? Nosso horário é de segunda a sexta das 08h às 20h e sábados das 08h às 14h.`}
                    />
                  </div>
                  <div className="lg:col-span-4">
                    <QualityAlertBox
                      alert={{
                        title: 'Sigilo Bancário',
                        badge: 'Regra Absoluta',
                        type: 'critical',
                        items: [
                          'NUNCA informe valores, parcelas ou ajuizamento a terceiros.',
                          'Tabulação obrigatória: RECADO COM TERCEIROS.',
                          'Perguntar melhor horário para encontrar o titular.'
                        ]
                      }}
                    />
                  </div>
                </div>
              )}

              {selectedBranchStage1 === 'falecido' && (
                <div className="mt-4 p-4 rounded-xl border border-slate-200 bg-white grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-8">
                    <SpeechCard
                      label="Procedimento para Cliente Falecido"
                      speech={`Meus sinceros sentimentos à família. Para registrarmos o óbito no contrato e suspendermos as cobranças, peço por gentileza que nos informe a data do falecimento e encaminhe uma cópia da Certidão de Óbito para o e-mail oficial: documentos.cac@central.gmfinancial.com.\n\nConsta em sistema que o contrato possui Seguro Prestamista contratado. Orientamos que a família entre em contato com a seguradora MetLife pelos telefones 3004-9329 ou 0800 727 9329 para abertura do sinistro de cobertura do saldo devedor.`}
                    />
                  </div>
                  <div className="lg:col-span-4">
                    <QualityAlertBox
                      alert={{
                        title: 'Sinistro MetLife Óbito',
                        badge: 'Tabular Falecido',
                        type: 'info',
                        items: [
                          'Coletar data do óbito e nome do inventariante/responsável.',
                          'Orientar envio da certidão para documentos.cac.',
                          'Fornecer telefones MetLife (3004-9329 / 0800 727 9329).'
                        ]
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= ESTÁGIO 2 ================= */}
      {activeStage === 2 && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Etapa 2.1 · Apresentação das Parcelas e Valores
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  Verbalização Completa das Pendências Financeiras
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8">
                <SpeechCard
                  speech={`Sr.(a) ${vars.nomeCliente}, entramos em contato referente ao seu contrato de financiamento com a GM Financial. Identificamos atraso de ${vars.diasAtraso} dias na(s) parcela(s) de número ${vars.parcelasAtraso}, com vencimento original desde ${vars.vencimentoOriginal}, totalizando o valor atualizado com encargos de R$ ${vars.valorAtualizado}. Podemos realizar o envio para pagamento hoje no seu E-mail?`}
                  note="Na apresentação da dívida NÃO é necessário verbalizar dados do veículo (marca/modelo/placa). A pergunta final padrão é: 'Podemos realizar o envio para pagamento hoje no seu E-mail?'"
                  onCopySuccess={() => onToast('Fala da apresentação do débito copiada!')}
                />
              </div>
              <div className="lg:col-span-4 space-y-3">
                <QualityAlertBox
                  alert={{
                    title: 'Verbalização Obrigatória',
                    badge: '-6 Pts Total',
                    type: 'warning',
                    pointsDeduction: 'Até -6 pontos se omitir itens do débito',
                    items: [
                      'Verbalizar qual(is) a(s) parcela(s) em aberto (-2 pts).',
                      'Informar dia e mês da parcela mais antiga + total de dias em atraso (-2 pts).',
                      'Informar o valor da dívida atualizada (-2 pts).',
                      'Dados do veículo NÃO precisam ser verbalizados na apresentação.'
                    ]
                  }}
                />
                <QualityAlertBox
                  alert={{
                    title: 'Urgência no Pagamento',
                    badge: '-8 Pts',
                    type: 'critical',
                    pointsDeduction: '-8 pontos se não ofertar envio imediato',
                    items: [
                      'Obrigatório ofertar o envio do boleto imediato logo após apresentar a dívida.',
                      'Finalizar perguntando: "Podemos realizar o envio para pagamento hoje no seu E-mail?"'
                    ]
                  }}
                />
              </div>
            </div>

            {/* Caminhos da Resposta no Estágio 2 */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                ➔ O que o cliente respondeu sobre as parcelas?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <button
                  onClick={() => setSelectedBranchStage2('alega_pago')}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedBranchStage2 === 'alega_pago'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-800">Afirma que Já Pagou</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Verificar prazo de compensação (D+2) ou evidência de fraude.
                  </div>
                </button>

                <button
                  onClick={() => setSelectedBranchStage2('quer_pagar_imediato')}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedBranchStage2 === 'quer_pagar_imediato'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-800">Quer Pagar Hoje</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Sem objeção; avançar direto para Fechamento e Antifraude.
                  </div>
                </button>

                <button
                  onClick={() => setSelectedBranchStage2('mes_invertido')}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedBranchStage2 === 'mes_invertido'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-800">Pagou Mês Invertido</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Antecipou parcela futura e deixou antiga aberta.
                  </div>
                </button>

                <button
                  onClick={() => onSelectStage(3)}
                  className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/60 hover:bg-blue-100/70 text-left transition-colors group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-blue-900">
                    <span>Sem Condições / Dúvida</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="text-[11px] text-blue-700 mt-1">
                    Avançar para Sondagem e Quebra de Objeções (Passo 3).
                  </div>
                </button>
              </div>

              {/* Ramificações do Estágio 2 */}
              {selectedBranchStage2 === 'alega_pago' && (
                <div className="mt-4 p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-8">
                    <SpeechCard
                      label="Procedimento: Cliente Alega Pagamento / Suspeita de Fraude"
                      speech={`Pode me confirmar a data em que o pagamento foi realizado e o valor exato pago?\n\n• Se pago há menos de 2 dias úteis: O prazo bancário de compensação é de até 48h úteis. Agradeça e aguarde a baixa sistêmica.\n• Se pago há mais de 2 dias úteis ou Suspeita de Fraude/Golpe: Solicite o envio imediato do comprovante autenticado e da cópia do boleto para os e-mails oficiais de evidências:\n  - Bulgarelli Advogados: atendimento.gmac@bulgarellidig.com.br\n  - CAC GM Financial: documentos.cac@central.gmfinancial.com\n\nNossa auditoria localizará a compensação ou abrirá apuração de segurança caso o boleto tenha sido fraudado.`}
                      onCopySuccess={() => onToast('Fala de alega pagamento copiada!')}
                    />
                  </div>
                  <div className="lg:col-span-4">
                    <QualityAlertBox
                      alert={{
                        title: 'Alega Pagamento & Fraude',
                        badge: 'Registrar Data/Valor',
                        type: 'info',
                        items: [
                          'Registrar data e valor informado pelo cliente.',
                          'Em suspeita de fraude/golpe, passar o e-mail da Bulgarelli: atendimento.gmac@bulgarellidig.com.br e documentos.cac@central.gmfinancial.com.',
                          'Avisar que ações de cobrança seguem até a baixa efetiva.',
                          'Tabulação: ALEGA PAGAMENTO (ou SUSPEITA DE FRAUDE se comprovante for falso).'
                        ]
                      }}
                    />
                  </div>
                </div>
              )}

              {selectedBranchStage2 === 'quer_pagar_imediato' && (
                <div className="mt-4 p-4 rounded-xl border border-blue-200 bg-white grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-8">
                    <SpeechCard
                      label="Pagamento Imediato sem Objeção"
                      speech={`Perfeito, Sr.(a) ${vars.nomeCliente}! Vamos gerar o código com vencimento para hoje no valor acordado de R$ ${vars.valorAcordo} e enviar imediatamente para seu ${vars.canalEnvio}.\n\nPara seguirmos com total segurança, vamos repassar os dados de conferência do boleto contra fraudes.`}
                    />
                    <div className="mt-3">
                      <button
                        onClick={() => onSelectStage(4)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs flex items-center gap-1.5"
                      >
                        <span>Avançar para Fechamento & Antifraude (Passo 4)</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="lg:col-span-4">
                    <QualityAlertBox
                      alert={{
                        title: 'Antifraude & Sanções Obrigatórios',
                        badge: '-20 Pts Total',
                        type: 'critical',
                        pointsDeduction: '-10 pts (Antifraude) + -10 pts (Sanções)',
                        items: [
                          'Mesmo pagando na hora, é OBRIGATÓRIO passar as orientações antifraude (-10 pts)!',
                          'Informar as sanções pelo não pagamento no Sucesso e Insucesso (-10 pts).'
                        ]
                      }}
                    />
                  </div>
                </div>
              )}

              {selectedBranchStage2 === 'mes_invertido' && (
                <div className="mt-4 p-4 rounded-xl border border-purple-200 bg-purple-50/40 grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-8">
                    <SpeechCard
                      label="Regra de Mês Invertido"
                      speech={`Identificamos que houve o pagamento da parcela futura em vez da mais antiga. Caso o senhor tenha efetuado o pagamento do mês 10 no mês 08 e esteja entrando em contato ainda no mês 08, direcionamos o estorno em até 7 dias úteis. Caso já estejamos no mês 09, a parcela 08 continua pendente e deve ser quitada, não havendo boleto de cobrança no mês 10.`}
                    />
                  </div>
                  <div className="lg:col-span-4">
                    <QualityAlertBox
                      alert={{
                        title: 'Regra GM Mês Invertido',
                        badge: 'Regra Financeira',
                        type: 'info',
                        items: [
                          'No mês anterior: Estorno em 7 dias úteis pelo Banco GM.',
                          'No mês atual: Deve quitar a atrasada; a futura já consta paga.'
                        ]
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= ESTÁGIO 3 ================= */}
      {activeStage === 3 && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Sondagem & Desconto */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Etapa 3.1 · Sondagem Assertiva & Desconto Progressivo
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  Investigação da Inadimplência e Flexibilidade Estratégica
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8">
                <SpeechCard
                  speech={`Compreendo sua situação, Sr.(a) ${vars.nomeCliente}. Para que possamos encontrar uma condição especial que caiba no seu momento financeiro e mantenha seu contrato e seu veículo ${vars.modeloVeiculo} protegidos, o que aconteceu que motivou esse atraso e qual o valor que o(a) senhor(a) possui disponível hoje para regularizarmos?`}
                  onCopySuccess={() => onToast('Fala de sondagem copiada!')}
                />
              </div>
              <div className="lg:col-span-4 space-y-3">
                <QualityAlertBox
                  alert={{
                    title: 'Sondagem, Opções & Desconto',
                    badge: '-36 Pts Total',
                    type: 'critical',
                    pointsDeduction: '-12 pts por cada item omitido',
                    items: [
                      'Sondar o motivo da inadimplência com perguntas assertivas (-12 pts).',
                      'Explorar opções de negociação: Atualização, Parcial, Quita+, Extensão, Renegociação (-12 pts).',
                      'Desconto Progressivo: não dar na 1ª sem objeção; verbalizar valor com desconto sempre que não houver acordo (-12 pts).'
                    ]
                  }}
                />
                <QualityAlertBox
                  alert={{
                    title: 'Devolução Amigável',
                    badge: '-10 Pts',
                    type: 'warning',
                    pointsDeduction: '-10 pontos se omitir ou citar sem vantagens',
                    items: [
                      'Obrigatório ofertar devolução amigável sempre que não for possível obter previsão.',
                      'Explicar detalhadamente as vantagens (não apenas citar superficialmente).'
                    ]
                  }}
                />
              </div>
            </div>

            {/* Caixas Complementares de Monitoria: Condução (Parte B) + Postura NCG / Termos NCB */}
            <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
              <QualityAlertBox
                alert={{
                  title: 'Condução, Empatia & Tempo (Parte B)',
                  badge: '-8 Pts Total',
                  type: 'info',
                  pointsDeduction: '-2 pontos por cada item abaixo',
                  items: [
                    'Comunicação clara e objetiva: evitar jargões, gírias e gerundismo (-2 pts).',
                    'Tom de voz e ritmo: amigável, respeitoso e sem estilo mecanizado (-2 pts).',
                    'Empatia e escuta ativa: não interromper nem minimizar o relato (-2 pts).',
                    'Tempo de resposta: atendimento ágil sem pausas acima de 30 segundos (-2 pts).'
                  ]
                }}
              />
              <QualityAlertBox
                alert={{
                  title: 'Termos Técnicos (NCB) & Postura (NCG)',
                  badge: 'NCB 40 / NCG 100',
                  type: 'critical',
                  pointsDeduction: 'NCB (-40 pts) | NCG (100 - Zera a ligação)',
                  items: [
                    'NCB · Termos Técnicos (Peso 40): PROIBIDO usar termos internos ("Você recebeu boletagem", "O sistema não permite", "O sistema bloqueou").',
                    'NCG · Postura & Ofensas (Peso 100): nunca desligar na cara, ser ríspido/irônico, interromper bruscamente ou ofender.',
                    'NCG · Garantias Indevidas (Peso 100): não prometer prazos menores, aumento de limite ou condições fora da alçada.'
                  ]
                }}
              />
            </div>
          </div>

          {/* Catálogo de Objeções Dividido em 2 Grupos */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Etapa 3.2 · Catálogo Detalhado de Objeções
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  Selecione o Cenário Apresentado pelo Cliente
                </h3>
              </div>

              {/* Alternador de Grupo de Objeção */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs font-semibold">
                <button
                  onClick={() => setObjectionTab('propostas')}
                  className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                    objectionTab === 'propostas'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  💼 Grupo 1: Propostas (7)
                </button>
                <button
                  onClick={() => setObjectionTab('reclamacoes')}
                  className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                    objectionTab === 'reclamacoes'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  🗣️ Grupo 2: Reclamações (7)
                </button>
              </div>
            </div>

            {/* Grid dos Botões de Objeção */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredObjections.map(item => {
                const isSelected = selectedObjectionId === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedObjectionId(item.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/70 shadow-xs ring-1 ring-blue-400'
                        : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 leading-snug">
                        {item.numberLabel}. {item.title}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? 'rotate-90 text-blue-600' : 'text-slate-400'
                        }`}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Exibição Dinâmica do Item Selecionado */}
            {selectedObjection && (
              <div className="mt-5 p-5 rounded-xl border border-blue-200 bg-blue-50/30 grid grid-cols-1 lg:grid-cols-12 gap-5 animate-in fade-in duration-150">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded-full">
                      Cenário Ativo: {selectedObjection.title}
                    </span>
                    {selectedObjection.tabulationCode && (
                      <span className="text-[11px] font-mono font-semibold text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded">
                        Tabulação: {selectedObjection.tabulationCode}
                      </span>
                    )}
                  </div>
                  <SpeechCard
                    speech={selectedObjection.speech.replace('{nomeCliente}', vars.nomeCliente)}
                    onCopySuccess={() => onToast(`Fala de "${selectedObjection.title}" copiada!`)}
                  />
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => onSelectStage(4)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-xs"
                    >
                      <span>Acordo Aceito · Avançar para Fechamento & Antifraude (Passo 4)</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-4">
                  <QualityAlertBox alert={selectedObjection.alert} />
                </div>
              </div>
            )}
          </div>

          {/* Bloco 3.3: Não Acordo e Sanções */}
          <div className="bg-red-50/40 border border-red-200 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-red-200/60">
              <div>
                <span className="text-xs font-bold text-red-700 uppercase tracking-wider">
                  Etapa 3.3 · Conduta e Sanções em Caso de Não Acordo
                </span>
                <h3 className="text-base sm:text-lg font-bold text-red-950 mt-0.5">
                  Comunicação Obrigatória das Consequências Legais em Caso de Recusa
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8">
                <SpeechCard
                  label="Fala Formal de Sanções no Não Acordo"
                  speech={`Gostaria de reforçar a importância da regularização do seu contrato, pois a permanência do atraso pode acarretar as seguintes consequências:\n\nRegistro ou manutenção do nome nos órgãos de proteção ao crédito;\nAtualização dos juros e multas aplicáveis;\nContinuidade das tentativas de contato para negociação;\nPerda da oportunidade de aproveitar a campanha atual de descontos;\nIncidência de honorários advocatícios, conforme as condições aplicáveis ao contrato;\nPossibilidade de acionamento judicial e busca e apreensão do veículo, conforme as condições do contrato e a legislação vigente.\n\nNessa situação, as condições especiais de desconto anteriormente oferecidas poderão perder a validade.\n\nCaso decida regularizar para estancar estas medidas, nossos canais oficiais são o WhatsApp (11) 3185-8052 e o 0800 056 2410, de segunda a sexta das 08h às 20h e sábados das 08h às 14h. Alguma dúvida adicional? Agradeço a atenção e tenha um bom dia.`}
                  onCopySuccess={() => onToast('Fala de sanções copiada!')}
                />
              </div>
              <div className="lg:col-span-4 space-y-3">
                <QualityAlertBox
                  alert={{
                    title: 'Sanções & Canais no Insucesso',
                    badge: '-12 Pts Total',
                    type: 'critical',
                    pointsDeduction: '-10 pts (Sanções) + -2 pts (Canais)',
                    items: [
                      'OBRIGATÓRIO NO INSUCESSO (-10 pts): Informar juros e multas, ligações diárias, honorários, restrição no nome, alienação, possível ajuizamento e perda da campanha de desconto.',
                      'Informar canais e horários (-2 pts): 0800 056 2410, WhatsApp (11) 3185-8052, Seg-Sex 08:00 às 20:00 e Sábado 08:00 às 14:00.',
                      'Devolução Amigável (-10 pts): Ofertar com vantagens se não houver previsão.'
                    ]
                  }}
                />
                <QualityAlertBox
                  alert={{
                    title: 'Tabulação Correta (NCG)',
                    badge: 'NCG (100)',
                    type: 'critical',
                    pointsDeduction: 'Zera a ligação se tabular errado',
                    items: [
                      'Tabular corretamente conforme o resultado (ex: Cód. 743 Sem Previsão de Pagamento).',
                      'Preencher todos os campos obrigatórios antes de finalizar.'
                    ]
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= ESTÁGIO 4 ================= */}
      {activeStage === 4 && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Fechamento */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Etapa 4.1 · Fechamento do Acordo
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  Confirmação Formal dos Dados da Negociação
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8">
                <SpeechCard
                  speech={`Excelente, Sr.(a) ${vars.nomeCliente}! Confirmando os dados do nosso acordo: parcela(s) número ${vars.parcelasAtraso}, no valor final acordado de R$ ${vars.valorAcordo}, com vencimento para o dia ${vars.dataAcordo}. O boleto será disponibilizado através do seu ${vars.canalEnvio} cadastrado (${vars.canalEnvio === 'WhatsApp' ? vars.telefoneCliente : vars.emailCliente}).`}
                  onCopySuccess={() => onToast('Fala do fechamento copiada!')}
                />
              </div>
              <div className="lg:col-span-4">
                <QualityAlertBox
                  alert={{
                    title: 'Dados da Negociação',
                    badge: '-5 Pts',
                    type: 'warning',
                    pointsDeduction: '-5 pontos por omissão em acordo fechado',
                    items: [
                      'Verbalizar valor acordado em reais.',
                      'Verbalizar vencimento (dia/mês).',
                      'Verbalizar canal pelo qual será disponibilizado o boleto (WhatsApp ou E-mail).'
                    ]
                  }}
                />
              </div>
            </div>
          </div>

          {/* Diretrizes Antifraude */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Etapa 4.2 · Orientações Antifraude Obrigatórias
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  Conferência de Segurança Contra Golpes (Sucesso e Insucesso)
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8">
                <SpeechCard
                  label="Orientações Antifraude ao Cliente"
                  speech={`Para a sua total segurança financeira, anote com atenção as orientações de conferência do seu boleto:\n\n1. Senha do PDF: É o número completo do seu CPF ou CNPJ (sem pontos ou traços);\n2. Beneficiário Oficial: Deve constar exclusivamente BANCO GM S/A. Nunca realize pagamentos com beneficiário em nome de pessoa física;\n3. Banco Emissor: É sempre o Banco ITAÚ;\n4. Linha Digitável: O código de barras sempre inicia com 34191 e termina exatamente com os números do valor do boleto;\n5. Sem Pix ou TED: A GM Financial NÃO recebe pagamentos via Pix ou TED, nem por plataformas como Mercado Pago ou PagSeguro;\n6. Ativação: Aguarde 90 minutos após o recebimento para realizar o pagamento devido ao registro bancário;\n7. Compensação: A baixa no sistema ocorre em até 02 dias úteis e a baixa nos órgãos de proteção em até 5 dias úteis.`}
                  onCopySuccess={() => onToast('Roteiro Antifraude copiado!')}
                />
              </div>
              <div className="lg:col-span-4">
                <QualityAlertBox
                  alert={{
                    title: 'Antifraude Obrigatório',
                    badge: '-10 Pts',
                    type: 'critical',
                    pointsDeduction: '-10 pontos se omitir itens antifraude',
                    items: [
                      'Banco emissor: Banco Itaú.',
                      'Código de barras inicial: 34191 (final = valor em reais).',
                      'Banco Beneficiário: exclusivamente BANCO GM S/A.',
                      'Dados pessoais: Senha do PDF = CPF/CNPJ completo sem pontuação.',
                      'NÃO aceitamos Pix ou TED! (Aplicável em Sucesso e Insucesso).'
                    ]
                  }}
                />
              </div>
            </div>
          </div>

          {/* Sanções e Canais */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Etapa 4.3 · Sanções por Quebra e Canais de Retorno
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  Consequências do Descumprimento e Encerramento Cordial
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8">
                <SpeechCard
                  speech={`Ressaltamos que a quebra deste acordo ou a falta de pagamento na data acarretará na perda da campanha de descontos, incidência de juros diários (0,433% ao dia) e multa de 2%, continuidade dos contatos de cobrança e o prosseguimento das medidas judiciais cabíveis, como o ajuizamento da ação e a busca e apreensão do veículo ${vars.modeloVeiculo}.\n\nCaso precise nos contatar para confirmar o recebimento ou tirar dúvidas, nossos canais oficiais são o WhatsApp (11) 3185-8052 e o telefone gratuito 0800 056 2410, de segunda a sexta das 08h às 20h e sábados das 08h às 14h. Alguma dúvida adicional? Agradeço sua atenção e tenha um ótimo dia!`}
                  onCopySuccess={() => onToast('Fala final copiada!')}
                />
              </div>
              <div className="lg:col-span-4 space-y-3">
                <QualityAlertBox
                  alert={{
                    title: 'Sanções e Canais',
                    badge: '-12 Pts Total',
                    type: 'warning',
                    pointsDeduction: '-10 pts (Sanções) + -2 pts (Canais)',
                    items: [
                      'Sanções pelo não pagamento (-10 pts): juros e multas, ligações diárias, honorários, restrição no nome, alienação, possível ajuizamento e perda da campanha de desconto (Sucesso e Insucesso).',
                      'Canais & Horários (-2 pts): informar 0800 056 2410, WhatsApp (11) 3185-8052, segunda a sexta das 08:00 às 20:00 e sábado das 08:00 às 14:00.'
                    ]
                  }}
                />
                <QualityAlertBox
                  alert={{
                    title: 'Tabulação Correta (NCG)',
                    badge: 'NCG (100)',
                    type: 'critical',
                    pointsDeduction: 'Zera a ligação se tabular errado',
                    items: [
                      'Registrar corretamente o tipo e resultado da ligação (ex: Cód. 1549 Promessa de Pagamento).',
                      'Preencher todos os campos obrigatórios e manter coerência com o que foi tratado.'
                    ]
                  }}
                />
              </div>
            </div>

            {/* Ações de Tabulação */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => {
                  onToast('Lembrete: tabule 1549 – Promessa de Pagamento no sistema');
                  onSelectStage(1);
                }}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-xs cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Finalizar Atendimento · Lembrete: tabular 1549 – Promessa de Pagamento no sistema</span>
              </button>

              <button
                onClick={() => {
                  onSelectStage(1);
                  if (onResetCall) onResetCall();
                  onToast('Roteiro reiniciado e dados da ligação anterior apagados');
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar Roteiro para Nova Ligação</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )}
</div>
);
};
