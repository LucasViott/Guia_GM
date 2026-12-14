import {
  DICAS_ARGUMENTACAO,
  OBJECTIONS_CATALOG,
  TERMOS_JURIDICOS,
  TABULACOES_DATA,
  MONITORIA_DATA
} from './guideData';

export type SearchTopicCategory =
  | 'canais_robbu'
  | 'sistema_atalhos'
  | 'procedimentos'
  | 'scripts'
  | 'dicas'
  | 'objecoes'
  | 'termos_juridicos'
  | 'tabulacoes'
  | 'monitoria'
  | 'institucional';

export interface GlobalSearchItem {
  id: string;
  category: SearchTopicCategory;
  categoryLabel: string;
  categoryIcon: string;
  tabTarget:
    | 'canais'
    | 'sistema'
    | 'procedimentos'
    | 'script'
    | 'dicas'
    | 'termos_judiciais'
    | 'tabulacoes'
    | 'monitoria'
    | 'institucional';
  stageId?: number;
  title: string;
  subtitle?: string;
  content: string;
  tags: string[];
  badge?: string;
  extraInfo?: string;
}

// 1. Canais de Atendimento & Carteiro Digital Robbu
const CANAIS_ROBBU_DATA: GlobalSearchItem[] = [
  {
    id: 'robbu-disparo-em-linha',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Send',
    tabTarget: 'canais',
    title: 'Carteiro Digital Robbu: Disparo em Linha (Tempo Real)',
    subtitle: 'Envio imediato de boletos mantendo o cliente na chamada',
    content:
      'Ao formalizar o acordo ou a 2ª via, o operador deve realizar o disparo pelo Carteiro Digital Robbu mantendo o cliente na chamada. Confirme o recebimento instantâneo no WhatsApp ou SMS do cliente. Solicite que o cliente abra a notificação e confira os primeiros dígitos da linha digitável: 34191 (Banco Itaú). Evita que o cliente esqueça ou alegue não ter recebido o documento.',
    tags: [
      'robbu',
      'carteiro digital',
      'carteiro digital robbu',
      'disparo',
      'em linha',
      'tempo real',
      'whatsapp',
      'sms',
      '34191',
      'itau',
      'boleto',
      'notificacao'
    ],
    badge: 'Carteiro Robbu',
    extraInfo: 'Canal Homologado GM'
  },
  {
    id: 'robbu-multicanalidade',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Smartphone',
    tabTarget: 'canais',
    title: 'Carteiro Digital Robbu: Multicanalidade (WhatsApp, SMS e E-mail)',
    subtitle: 'Formatos de entrega protegidos por senha e linha digitável',
    content:
      'O Carteiro Digital Robbu entrega a cobrança na modalidade mais conveniente: WhatsApp Oficial Verificado com linha digitável copiável e PDF anexo protegido com senha (número completo do CPF/CNPJ sem pontos); SMS com linha digitável para pagamento imediato via internet banking; E-mail com PDF autenticado, demonstrativo completo e aviso formal de quitação.',
    tags: [
      'robbu',
      'carteiro digital',
      'multicanalidade',
      'whatsapp',
      'sms',
      'email',
      'pdf',
      'senha',
      'cpf',
      'cnpj',
      'linha digitavel'
    ],
    badge: 'Carteiro Robbu',
    extraInfo: 'WhatsApp, SMS e E-mail'
  },
  {
    id: 'robbu-antifraude',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'ShieldCheck',
    tabTarget: 'canais',
    title: 'Carteiro Digital Robbu: Blindagem Antifraude no Acionamento',
    subtitle: 'Validação obrigatória com o cliente durante o disparo digital',
    content:
      'Mesmo disparando pelo Robbu, o operador é obrigado a instruir o cliente verbalmente: Beneficiário Oficial deve ser exclusivamente BANCO GM S/A; Início 34191 no código de barras sempre do Banco Itaú; Proibição de Pix ou TED: a GM Financial NÃO envia QR Code Pix para pessoas físicas nem aceita transferências para terceiros.',
    tags: [
      'robbu',
      'carteiro digital',
      'antifraude',
      'blindagem',
      '34191',
      'itau',
      'banco gm s/a',
      'pix',
      'sem pix',
      'ted',
      'seguranca',
      'golpe'
    ],
    badge: 'Segurança Antifraude',
    extraInfo: 'Banco Itaú 34191'
  },
  {
    id: 'robbu-horarios-tabulacoes',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Clock',
    tabTarget: 'canais',
    title: 'Carteiro Digital Robbu: Horários de Envio & Tabulações CSLOG',
    subtitle: 'Janela de acionamento permitida e códigos no sistema',
    content:
      'O Carteiro Digital Robbu segue os mesmos limites legais de acionamento: Segunda a Sexta das 08h00 às 20h00, Sábados das 08h00 às 14h00. Domingos e feriados nacionais bloqueados. Tabulações no CSLOG: Registrar PROMESSA DE PAGAMENTO (Cód. 1549) ou REENVIO DE BOLETO (Cód. 1547) conforme o caso.',
    tags: [
      'robbu',
      'carteiro digital',
      'horario',
      'janela',
      'sabado',
      'domingo',
      'tabulacao',
      '1549',
      '1547',
      'cslog',
      'promessa',
      'reenvio'
    ],
    badge: 'Regulatório & CSLOG',
    extraInfo: 'Tabulações 1549 e 1547'
  },
  {
    id: 'canal-email-bulgarelli',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Mail',
    tabTarget: 'canais',
    title: 'E-mail Bulgarelli Advogados: Evidências & Fraudes',
    subtitle: 'atendimento.gmac@bulgarellidig.com.br',
    content:
      'Canal oficial da assessoria Bulgarelli para envio de comprovantes de pagamento sob suspeita de fraude, boletos adulterados por golpistas, alegação de pagamento indevido e documentos de apuração.',
    tags: [
      'email',
      'bulgarelli',
      'evidencias',
      'fraude',
      'atendimento.gmac@bulgarellidig.com.br',
      'comprovante',
      'alega pagamento',
      'golpe'
    ],
    badge: 'Canal Oficial',
    extraInfo: 'atendimento.gmac@bulgarellidig.com.br'
  },
  {
    id: 'canal-email-cac',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Mail',
    tabTarget: 'canais',
    title: 'E-mail CAC GM Financial: Documentos & Óbito',
    subtitle: 'documentos.cac@central.gmfinancial.com',
    content:
      'Canal do Banco GM utilizado para encaminhar boletins de ocorrência de fraude, documentos de identificação em casos de desconhecimento de dívida e certidões de óbito do titular.',
    tags: [
      'email',
      'cac',
      'gm financial',
      'documentos.cac@central.gmfinancial.com',
      'boletim de ocorrencia',
      'obito',
      'certidao',
      'fraude',
      'desconhece divida'
    ],
    badge: 'Banco GM',
    extraInfo: 'documentos.cac@central.gmfinancial.com'
  },
  {
    id: 'canal-telefone-0800',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Phone',
    tabTarget: 'canais',
    title: 'Central Telefônica Gratuita: 0800 056 2410',
    subtitle: 'Linha oficial gratuita para retorno de clientes e recados',
    content:
      'Linha telefônica 0800 056 2410 fornecida obrigatoriamente no fechamento dos atendimentos e transmitida em recados deixados com terceiros para retorno do titular.',
    tags: [
      '0800',
      '0800 056 2410',
      'telefone',
      'central',
      'fechamento',
      'recado',
      'gratuito',
      'contato'
    ],
    badge: 'Telefonia Gratuita',
    extraInfo: '0800 056 2410'
  },
  {
    id: 'canal-whatsapp-oficial',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Smartphone',
    tabTarget: 'canais',
    title: 'WhatsApp Oficial Bulgarelli Advogados',
    subtitle: '(11) 3185-8052',
    content:
      'Canal digital oficial para envio autorizado de boletos em formato PDF, código de barras digitável e suporte de negociação da assessoria Bulgarelli.',
    tags: [
      'whatsapp',
      '11 3185-8052',
      'celular',
      'boleto',
      'linha digitavel',
      'suporte',
      'pdf'
    ],
    badge: 'Canal Homologado',
    extraInfo: '(11) 3185-8052'
  },
  {
    id: 'canal-seguro-metlife',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Shield',
    tabTarget: 'canais',
    title: 'Central de Sinistros MetLife (Seguro Prestamista)',
    subtitle: '3004-9329 (Capitais) / 0800 727 9329 (Demais Regiões)',
    content:
      'Canal da seguradora parceira MetLife para abertura de processo de sinistro por falecimento do titular, garantindo a liquidação do saldo devedor nos contratos com cobertura de seguro prestamista ativa.',
    tags: [
      'metlife',
      'seguro prestamista',
      'sinistro',
      'falecido',
      'morte',
      '3004-9329',
      '0800 727 9329',
      'herdeiros',
      'quitacao'
    ],
    badge: 'Seguro Prestamista',
    extraInfo: '3004-9329 / 0800 727 9329'
  },
  {
    id: 'canal-gm-oficiais',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Phone',
    tabTarget: 'canais',
    title: 'Canais Oficiais GM Financial: Central, SAC e Ouvidoria',
    subtitle: 'Central e WhatsApp 0800 728 0613 · SAC 0800 721 5394 · Ouvidoria 0800 722 6022',
    content:
      'WhatsApp 0800 728 0613: assistente virtual no número oficial e verificado. Central de Relacionamento com o Cliente 0800 728 0613, atendimento eletrônico 24h. SAC 0800 721 5394 e Deficientes Auditivos 0800 727 0640, para informações sobre produtos e serviços, reclamações, cancelamentos ou elogios. Ouvidoria 0800 722 6022: necessário contato prévio na Central de Relacionamento com o Cliente ou SAC; será solicitado protocolo. Site: www.gmfinancial.com.br. Indicados no script oficial quando o cliente informa que não recebeu o boleto original.',
    tags: [
      'gm financial',
      'banco gm',
      'central de relacionamento',
      'sac',
      'ouvidoria',
      'deficientes auditivos',
      '0800',
      '0800 728 0613',
      '0800 721 5394',
      '0800 727 0640',
      '0800 722 6022',
      'whatsapp gm',
      'site gm',
      'gmfinancial.com.br',
      'nao recebeu boleto',
      'reclamacao',
      'cancelamento'
    ],
    badge: 'Banco GM',
    extraInfo: 'Central 0800 728 0613 · SAC 0800 721 5394 · Ouvidoria 0800 722 6022'
  },
  {
    id: 'canal-horarios-discador',
    category: 'canais_robbu',
    categoryLabel: 'Carteiro Digital Robbu & Canais',
    categoryIcon: 'Clock',
    tabTarget: 'canais',
    title: 'Horários Regulamentares do Discador & Acionamentos',
    subtitle: 'Segunda a Sexta das 08h às 20h · Sábados das 08h às 14h',
    content:
      'Diretrizes da regulação de cobrança e órgãos de defesa do consumidor: acionamentos ativos permitidos de segunda a sexta-feira das 08h00 às 20h00 e aos sábados das 08h00 às 14h00. É expressamente vedado o acionamento aos domingos e feriados nacionais.',
    tags: [
      'horario',
      'discador',
      'sabado',
      'domingo',
      'feriado',
      'limite',
      'procon',
      'regulamento',
      'acionamento'
    ],
    badge: 'Norma Regulamentar',
    extraInfo: 'Seg-Sex 08-20h / Sáb 08-14h'
  }
];

// 2. Informações do Sistema / CSLOG Atalhos "F"
const SISTEMA_CSLOG_DATA: GlobalSearchItem[] = [
  {
    id: 'cslog-f1',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F1 - Cadastro (Dados Pessoais)',
    subtitle: 'Aba de cadastro do titular no CSLOG',
    content:
      'Consultar dados pessoais do cliente: Nome completo, CPF/CNPJ, RG, Filiação, Profissão, Idade, Score e dados básicos da proposta original.',
    tags: ['f1', 'cadastro', 'nome', 'cpf', 'cnpj', 'rg', 'filiacao', 'score', 'dados pessoais', 'cslog'],
    badge: 'Atalho CSLOG F1',
    extraInfo: 'Dados Pessoais'
  },
  {
    id: 'cslog-f2',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F2 - Endereço (Contatos & Telefones)',
    subtitle: 'Aba de contatos, logradouro e e-mails',
    content:
      'Verificar e atualizar contatos do cliente (Logradouros, Telefones fixos e celulares, E-mails) e checar o status de confirmação e higienização cadastral.',
    tags: ['f2', 'endereco', 'telefone', 'celular', 'email', 'contato', 'logradouro', 'cep', 'cslog'],
    badge: 'Atalho CSLOG F2',
    extraInfo: 'Contatos & Telefones'
  },
  {
    id: 'cslog-f3',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F3 - Avalista (Garantidores)',
    subtitle: 'Aba de co-obrigados e fiadores',
    content:
      'Consultar os dados cadastrais de fiadores, co-obrigados ou garantidores solidários vinculados à cédula de crédito bancário do financiamento.',
    tags: ['f3', 'avalista', 'fiador', 'garantidor', 'co-obrigado', 'garantia', 'cslog'],
    badge: 'Atalho CSLOG F3',
    extraInfo: 'Garantidores'
  },
  {
    id: 'cslog-f4',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F4 - Dados Bem (Veículo & Garantia)',
    subtitle: 'Informações do veículo financiado',
    content:
      'Visualizar informações da garantia fiduciária do contrato: Marca, Modelo, Ano de Fabricação/Modelo, Placa, Renavam e Chassi do veículo.',
    tags: ['f4', 'dados bem', 'veiculo', 'carro', 'placa', 'chassi', 'renavam', 'modelo', 'garantia', 'cslog'],
    badge: 'Atalho CSLOG F4',
    extraInfo: 'Veículo & Garantia'
  },
  {
    id: 'cslog-f5',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F5 - Histórico (Log de Ações)',
    subtitle: 'Histórico de acionamentos e andamentos',
    content:
      'Acompanhar o log de ações e acionamentos anteriores, negociações passadas, andamentos de cobrança (ex: sem condições, envio de e-mail) e andamentos jurídicos do contrato.',
    tags: ['f5', 'historico', 'log', 'andamentos', 'acionamentos passados', 'juridico', 'observacoes', 'cslog'],
    badge: 'Atalho CSLOG F5',
    extraInfo: 'Log de Ações'
  },
  {
    id: 'cslog-f6',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F6 - Movimento (Composição da Dívida)',
    subtitle: 'Saldo devedor, juros e dias de atraso',
    content:
      'Conferir detalhadamente a composição da dívida: valor principal das parcelas, juros de mora, multas, correções, dias de atraso exatos e saldo devedor consolidado.',
    tags: ['f6', 'movimento', 'saldo devedor', 'juros', 'multa', 'dias atraso', 'divida', 'parcelas', 'cslog'],
    badge: 'Atalho CSLOG F6',
    extraInfo: 'Composição da Dívida'
  },
  {
    id: 'cslog-f7',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F7 - Cálculo (Simulação & Descontos)',
    subtitle: 'Simulação de propostas e aplicação de alçadas',
    content:
      'Simular opções de negociação, aplicar alçadas de desconto autorizadas pelo banco GM, calcular valores para pagamento à vista ou parcelado e projetar vencimentos.',
    tags: ['f7', 'calculo', 'simulacao', 'desconto', 'alcada', 'vencimento', 'proposta', 'renegociacao', 'cslog'],
    badge: 'Atalho CSLOG F7',
    extraInfo: 'Simulação & Descontos'
  },
  {
    id: 'cslog-f8',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F8 - Acordo (Efetivação de Acordo & Gravação)',
    subtitle: 'Gravação da promessa e forma de envio do boleto',
    content:
      'Efetivar a negociação concluída no CSLOG, definir a forma de envio do boleto (ex: FC E-MAIL, Robbu) e gravar formalmente a promessa de pagamento do cliente.',
    tags: ['f8', 'acordo', 'efetivacao', 'promessa', 'gravar', 'fc email', 'envio boleto', 'cslog'],
    badge: 'Atalho CSLOG F8',
    extraInfo: 'Efetivação de Acordo'
  },
  {
    id: 'cslog-f9',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F9 - Busca (Pesquisa na Carteira)',
    subtitle: 'Pesquisa de clientes, CPFs e contratos',
    content:
      'Pesquisar clientes, CPFs, CNPJs ou números de contratos específicos dentro da base de dados e carteira operacional.',
    tags: ['f9', 'busca', 'pesquisar', 'localizar', 'cpf', 'cnpj', 'contrato', 'carteira', 'cslog'],
    badge: 'Atalho CSLOG F9',
    extraInfo: 'Pesquisa na Carteira'
  },
  {
    id: 'cslog-f10',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F10 - Últimos (Contratos Recentes)',
    subtitle: 'Acesso rápido aos últimos contratos abertos',
    content:
      'Acessar rapidamente o histórico recente de contratos ou fichas de clientes trabalhados pelo operador na sessão atual.',
    tags: ['f10', 'ultimos', 'recentes', 'historico sessao', 'contratos abertos', 'cslog'],
    badge: 'Atalho CSLOG F10',
    extraInfo: 'Contratos Recentes'
  },
  {
    id: 'cslog-f11',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'F11 - Próximo (Fila do Discador)',
    subtitle: 'Avançar para a próxima ligação do discador',
    content:
      'Avançar automaticamente para o próximo cliente/contrato na fila de acionamento do discador preditivo ou régua de cobrança.',
    tags: ['f11', 'proximo', 'fila', 'discador', 'avancar', 'proxima ligacao', 'cslog'],
    badge: 'Atalho CSLOG F11',
    extraInfo: 'Fila do Discador'
  },
  {
    id: 'cslog-ctrl-f1',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'Ctrl + F1 - Anotações (Bloco de Notas do Operador)',
    subtitle: 'Observações livres salvas no login do operador',
    content:
      'Inserir anotações e particularidades do contato em bloco de notas textual livre, mantendo as anotações associadas ao login do operador para consultas posteriores.',
    tags: ['ctrl f1', 'anotacoes', 'bloco de notas', 'observacoes', 'login', 'particularidades', 'cslog'],
    badge: 'Atalho CSLOG Ctrl+F1',
    extraInfo: 'Bloco de Notas'
  },
  {
    id: 'cslog-ctrl-f12',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Keyboard',
    tabTarget: 'sistema',
    title: 'Ctrl + F12 - Sair / Encerramento de Sessão',
    subtitle: 'Fechar tela ou módulo com segurança',
    content:
      'Encerrar a tela operacional com segurança e retornar à tela inicial ou tela de autenticação do sistema CSLOG.',
    tags: ['ctrl f12', 'sair', 'fechar', 'logout', 'encerramento', 'seguranca', 'cslog'],
    badge: 'Atalho CSLOG Ctrl+F12',
    extraInfo: 'Logout / Encerramento'
  },
  {
    id: 'cslog-robbu-integracao',
    category: 'sistema_atalhos',
    categoryLabel: 'Sistema CSLOG & Atalhos',
    categoryIcon: 'Send',
    tabTarget: 'sistema',
    title: 'Integração CSLOG com Carteiro Digital Robbu',
    subtitle: 'Fluxo sincronizado F7 Cálculo -> F8 Acordo -> Disparo Robbu',
    content:
      'Após calcular a proposta na tecla F7 (Cálculo) e formalizar o acordo na tecla F8 (Acordo), acione o Carteiro Digital Robbu para disparo imediato do boleto via WhatsApp/SMS/E-mail com o cliente em linha, garantindo validação em tempo real dos dígitos 34191 do Banco Itaú.',
    tags: [
      'cslog',
      'robbu',
      'carteiro digital',
      'integracao',
      'f7',
      'f8',
      'disparo em linha',
      '34191',
      'itau',
      'tempo real'
    ],
    badge: 'Fluxo Sistêmico',
    extraInfo: 'F7 -> F8 -> Robbu'
  }
];

// 3. Procedimentos Operacionais (8.* Diretrizes & Políticas)
const PROCEDIMENTOS_DATA: GlobalSearchItem[] = [
  {
    id: 'proc-8-1-fraude',
    category: 'procedimentos',
    categoryLabel: 'Procedimentos & Situações Específicas',
    categoryIcon: 'ShieldAlert',
    tabTarget: 'procedimentos',
    title: '8.1 Desconhece Dívida / Suspeita de Fraude',
    subtitle: 'Procedimento mandatório para contratos fraudulentos',
    content:
      'Quando o cliente alega desconhecer o financiamento ou ser vítima de fraude/golpe: Solicitar Boletim de Ocorrência (B.O.), documento de identificação com foto e comprovante de endereço. Orientar envio para documentos.cac@central.gmfinancial.com e atendimento.gmac@bulgarellidig.com.br. Tabular Cód. 898 (Desconhece Dívida) ou Cód. 10 (Suspeita de Fraude).',
    tags: [
      'fraude',
      'desconhece divida',
      'golpe',
      'boletim de ocorrencia',
      'bo',
      'documentos.cac@central.gmfinancial.com',
      'atendimento.gmac@bulgarellidig.com.br',
      '898',
      '10',
      'procedimento'
    ],
    badge: 'Diretriz 8.1',
    extraInfo: 'Tabulações 898 ou 10'
  },
  {
    id: 'proc-8-2-acao-contraria',
    category: 'procedimentos',
    categoryLabel: 'Procedimentos & Situações Específicas',
    categoryIcon: 'Scale',
    tabTarget: 'procedimentos',
    title: '8.2 Alega Ação Contrária (Processo Judicial)',
    subtitle: 'Condução quando o cliente acionou a GM judicialmente',
    content:
      'Quando o cliente afirma ter contratado advogado ou movido ação judicial contra o Banco GM: Solicitar educadamente o número do processo, vara cível e comarca. Jamais entrar em confronto ou ameaçar apreensão. Registrar todas as informações no CSLOG e tabular Cód. 1491 (Alega Ação Contrária).',
    tags: [
      'acao contraria',
      'processo judicial',
      'advogado',
      'vara',
      'comarca',
      'revisional',
      '1491',
      'procedimento'
    ],
    badge: 'Diretriz 8.2',
    extraInfo: 'Tabulação 1491'
  },
  {
    id: 'proc-8-3-falecido',
    category: 'procedimentos',
    categoryLabel: 'Procedimentos & Situações Específicas',
    categoryIcon: 'FileText',
    tabTarget: 'procedimentos',
    title: '8.3 Cliente Falecido & Acionamento Seguro MetLife',
    subtitle: 'Protocolo humanizado de óbito e cobertura securitária',
    content:
      'Atendimento empático com herdeiros/familiares: Solicitar envio da Certidão de Óbito para documentos.cac@central.gmfinancial.com. Verificar se o contrato possui seguro prestamista e orientar abertura de sinistro junto à MetLife pelos telefones 3004-9329 (Capitais) ou 0800 727 9329. Tabular Cód. 89 (Cliente Falecido).',
    tags: [
      'falecido',
      'obito',
      'morte',
      'herdeiros',
      'certidao de obito',
      'metlife',
      'seguro prestamista',
      'sinistro',
      '89',
      'procedimento'
    ],
    badge: 'Diretriz 8.3',
    extraInfo: 'Tabulação 89'
  },
  {
    id: 'proc-8-4-reclame-aqui',
    category: 'procedimentos',
    categoryLabel: 'Procedimentos & Situações Específicas',
    categoryIcon: 'AlertTriangle',
    tabTarget: 'procedimentos',
    title: '8.4 Reclame Aqui, Procon e BACEN',
    subtitle: 'Tratativa de reclamações em órgãos reguladores',
    content:
      'Identificar o canal de manifestação (Reclame Aqui, Procon, Bacen ou Ouvidoria). Acolher o relato do cliente com total urbanidade, sem rebater. Encaminhar para o setor responsável e tabular Cód. 1120 (SAC - Reclamação).',
    tags: [
      'reclame aqui',
      'procon',
      'bacen',
      'ouvidoria',
      'sac',
      'reclamacao',
      '1120',
      'procedimento'
    ],
    badge: 'Diretriz 8.4',
    extraInfo: 'Tabulação 1120'
  },
  {
    id: 'proc-8-5-gravacao',
    category: 'procedimentos',
    categoryLabel: 'Procedimentos & Situações Específicas',
    categoryIcon: 'FileCheck',
    tabTarget: 'procedimentos',
    title: '8.5 Solicitação de Gravação & Sigilo Bancário (LGPD)',
    subtitle: 'Direito à cópia de gravação e proteção de dados',
    content:
      'O cliente tem direito ao fornecimento da gravação do atendimento. Informar que a solicitação é gratuita e formalizada pelo 0800 056 2410. Reforçar o sigilo bancário estrito: nunca divulgar valores, dívidas ou dados do contrato para terceiros não autorizados.',
    tags: [
      'gravacao',
      'copia gravacao',
      'sigilo bancario',
      'lgpd',
      '0800 056 2410',
      'terceiros',
      'privacidade'
    ],
    badge: 'Diretriz 8.5',
    extraInfo: 'Sigilo Bancário & LGPD'
  },
  {
    id: 'proc-8-6-calamidade',
    category: 'procedimentos',
    categoryLabel: 'Procedimentos & Situações Específicas',
    categoryIcon: 'Shield',
    tabTarget: 'procedimentos',
    title: '8.6 Calamidade Pública Decretada pelo Poder Público',
    subtitle: 'Enchentes, catástrofes climáticas e alinhamento com Banco GM',
    content:
      'Para clientes em municípios sob decreto oficial de calamidade pública: demonstrar empatia sincera em nome da GM Financial. Sondar se há capacidade de pagamento residual. Caso não haja qualquer condição financeira no momento, o gestor do escritório acionará imediatamente o banco para verificar a política de contingência aplicável.',
    tags: [
      'calamidade',
      'calamidade publica',
      'enchente',
      'desastre',
      'clima',
      'gestao gm',
      'empatia',
      'contingencia'
    ],
    badge: 'Diretriz 8.6',
    extraInfo: 'Sensibilidade & Gestão GM'
  },
  {
    id: 'proc-antifraude-regras',
    category: 'procedimentos',
    categoryLabel: 'Procedimentos & Situações Específicas',
    categoryIcon: 'ShieldCheck',
    tabTarget: 'procedimentos',
    title: 'Regras Oficiais de Conferência Antifraude do Boleto',
    subtitle: '4 pilares mandatórios de segurança do pagamento',
    content:
      '1. Senha do arquivo PDF: CPF ou CNPJ completo do titular sem pontos ou traço. 2. Beneficiário Oficial: exclusivamente BANCO GM S/A. 3. Banco emissor: Banco ITAÚ com início 34191 na linha digitável. 4. Proibição absoluta de Pix ou transferências bancárias TED.',
    tags: [
      'antifraude',
      'senha pdf',
      'cpf titular',
      'beneficiario',
      'banco gm s/a',
      'itau',
      '34191',
      'proibicao pix',
      'ted',
      'seguranca'
    ],
    badge: 'Segurança Operacional',
    extraInfo: '4 Pilares Antifraude'
  },
  {
    id: 'proc-prazos-baixas',
    category: 'procedimentos',
    categoryLabel: 'Procedimentos & Situações Específicas',
    categoryIcon: 'Clock',
    tabTarget: 'procedimentos',
    title: 'Prazos Operacionais e Baixas Sistêmicas',
    subtitle: 'Compensação bancária, Serasa/SPC e Detran Gravame',
    content:
      'Compensação bancária: 02 dias úteis após pagamento; Baixa no Serasa/SPC: 05 a 07 dias úteis após compensação no sistema; Baixa de Gravame no Detran: até 10 dias corridos após a liquidação total de todas as parcelas do financiamento.',
    tags: [
      'prazos',
      'compensacao',
      '2 dias uteis',
      'serasa',
      'spc',
      '5 a 7 dias',
      'gravame',
      'detran',
      '10 dias',
      'baixa'
    ],
    badge: 'Prazos Oficiais',
    extraInfo: '2 dias / 5-7 dias / 10 dias'
  },
  {
    id: 'proc-antecipacao-mes',
    category: 'procedimentos',
    categoryLabel: 'Procedimentos & Situações Específicas',
    categoryIcon: 'RefreshCw',
    tabTarget: 'procedimentos',
    title: 'Antecipação do Mês (Pagamento Invertido de Parcela)',
    subtitle: 'Procedimentos quando o cliente paga a parcela futura por engano',
    content:
      'Cenário 1 (acionou no mesmo mês): Gestão do Banco GM estorna o valor na conta corrente em até 7 dias úteis. Cenário 2 (percebido no mês seguinte): Parcela atrasada do mês anterior permanece pendente e deve ser quitada; no mês futuro não haverá cobrança pois já está liquidada.',
    tags: [
      'antecipacao',
      'pagamento invertido',
      'parcela adiantada',
      'estorno',
      '7 dias uteis',
      'mes seguinte',
      'procedimento'
    ],
    badge: 'Diretriz Financeira',
    extraInfo: 'Estorno ou Compensação'
  }
];

// 4. Scripts de Atendimento (Ativo, Receptivo, Preventivo)
const SCRIPTS_DATA: GlobalSearchItem[] = [
  {
    id: 'script-etapa-1-abertura',
    category: 'scripts',
    categoryLabel: 'Scripts de Atendimento',
    categoryIcon: 'FileText',
    tabTarget: 'script',
    stageId: 1,
    title: 'Etapa 1: Abertura & Identificação Positiva',
    subtitle: 'Apresentação profissional e confirmação do titular',
    content:
      'Saudação: "Olá, por favor, eu falo com o(a) Sr.(a) [Nome]? Meu nome é [Operador], falo em nome da GM Financial pela Bulgarelli Advogados...". Identificação positiva com 2 dados (CPF e data de nascimento). Confirmação de endereço passou a não ser obrigatória.',
    tags: [
      'abertura',
      'identificacao positiva',
      'etapa 1',
      'saudacao',
      'bulgarelli',
      'gm financial',
      'cpf',
      'nascimento',
      'endereco nao obrigatorio'
    ],
    badge: 'Script Etapa 1',
    extraInfo: 'Abertura & Sigilo'
  },
  {
    id: 'script-etapa-2-debito',
    category: 'scripts',
    categoryLabel: 'Scripts de Atendimento',
    categoryIcon: 'FileText',
    tabTarget: 'script',
    stageId: 2,
    title: 'Etapa 2: Apresentação da Pendência & Sondagem',
    subtitle: 'Exposição da dívida e pergunta final padronizada',
    content:
      'Apresentar as parcelas pendentes e dias de atraso (sem necessidade de verbalizar dados do veículo, como marca ou modelo). Concluir obrigatoriamente com a pergunta: "Podemos realizar o envio para pagamento hoje no seu E-mail?".',
    tags: [
      'apresentacao debito',
      'divida',
      'dias atraso',
      'sem dados do veiculo',
      'podemos realizar o envio para pagamento hoje no seu e-mail',
      'sondagem',
      'etapa 2'
    ],
    badge: 'Script Etapa 2',
    extraInfo: 'Apresentação & Pergunta Final'
  },
  {
    id: 'script-etapa-3-negociacao',
    category: 'scripts',
    categoryLabel: 'Scripts de Atendimento',
    categoryIcon: 'FileText',
    tabTarget: 'script',
    stageId: 3,
    title: 'Etapa 3: Negociação & Quebra de Objeções',
    subtitle: 'Simulações, desconto pontual e flexibilização autorizada',
    content:
      'Negociação estruturada: propor liquidação à vista com desconto de juros na alçada F7, ou regularização do fluxo com parcelamento/refinanciamento. Tratativa assertiva de objeções (desemprego, juros, consultorias, falta de recursos).',
    tags: [
      'negociacao',
      'proposta',
      'desconto',
      'parcelamento',
      'alcada f7',
      'quebra de objecoes',
      'etapa 3'
    ],
    badge: 'Script Etapa 3',
    extraInfo: 'Simulação & Objeções'
  },
  {
    id: 'script-etapa-4-fechamento',
    category: 'scripts',
    categoryLabel: 'Scripts de Atendimento',
    categoryIcon: 'FileText',
    tabTarget: 'script',
    stageId: 4,
    title: 'Etapa 4: Fechamento, Sanções & Blindagem Antifraude',
    subtitle: 'Gravação do acordo, aviso de ajuizamento e código 34191',
    content:
      'Formalização do acordo: reforçar vencimento e valor. Alertar sobre as sanções de descumprimento (ajuizamento e ordem judicial de busca e apreensão do veículo). Instruir validação antifraude dos dígitos 34191 do Banco Itaú, beneficiário Banco GM S/A e canal gratuito 0800 056 2410.',
    tags: [
      'fechamento',
      'sancoes',
      'ajuizamento',
      'busca e apreensao',
      'antifraude',
      '34191',
      'banco gm s/a',
      '0800 056 2410',
      'etapa 4'
    ],
    badge: 'Script Etapa 4',
    extraInfo: 'Fechamento & Antifraude'
  },
  {
    id: 'script-receptivo',
    category: 'scripts',
    categoryLabel: 'Scripts de Atendimento',
    categoryIcon: 'PhoneIncoming',
    tabTarget: 'script',
    title: 'Script de Atendimento Receptivo',
    subtitle: 'Roteiro especializado para chamadas recebidas do cliente',
    content:
      'Acolhimento da chamada: "Bulgarelli Advogados a serviço da GM Financial, bom dia/tarde, com quem eu falo?". Identificação com perguntas abertas sem revelar dados bancários prévios. Localização ágil do contrato e condução amigável para pagamento.',
    tags: [
      'script receptivo',
      'receptivo',
      'cliente ligou',
      'atendimento receptivo',
      'chamada recebida',
      'sigilo'
    ],
    badge: 'Script Receptivo',
    extraInfo: 'Chamadas Recebidas'
  },
  {
    id: 'script-preventivo',
    category: 'scripts',
    categoryLabel: 'Scripts de Atendimento',
    categoryIcon: 'PhoneOutgoing',
    tabTarget: 'script',
    title: 'Script de Acionamento Preventivo',
    subtitle: 'Contato prévio para evitar a entrada em mora',
    content:
      'Abordagem preventiva antes ou no vencimento da parcela: lembrete cordial da fatura, verificação de recebimento do código de barras e reenvio imediato pelo Carteiro Digital Robbu via WhatsApp ou SMS.',
    tags: [
      'script preventivo',
      'preventivo',
      'lembrete',
      'vencimento',
      'reenvio boleto',
      'robbu',
      'evitar mora'
    ],
    badge: 'Script Preventivo',
    extraInfo: 'Prevenção de Atraso'
  }
];

// 5. Institucional
const INSTITUCIONAL_DATA: GlobalSearchItem[] = [
  {
    id: 'inst-gm-financial',
    category: 'institucional',
    categoryLabel: 'Institucional & Governança',
    categoryIcon: 'Building2',
    tabTarget: 'institucional',
    title: 'Banco GM Financial (Banco General Motors S/A)',
    subtitle: 'Instituição financeira cativa da montadora Chevrolet',
    content:
      'A GM Financial é o Banco General Motors S/A, responsável pelo financiamento de veículos Chevrolet novos e seminovos no Brasil. Os boletos oficiais são emitidos exclusivamente pelo Banco Itaú (linha digitável iniciando com 34191) e o beneficiário oficial deve ser BANCO GM S/A.',
    tags: [
      'institucional',
      'gm financial',
      'banco gm',
      'general motors',
      'razao social',
      'banco itau',
      '34191',
      'portal oficial'
    ],
    badge: 'Institucional',
    extraInfo: 'Banco GM S/A'
  },
  {
    id: 'inst-bulgarelli-advogados',
    category: 'institucional',
    categoryLabel: 'Institucional & Governança',
    categoryIcon: 'Building2',
    tabTarget: 'institucional',
    title: 'Bulgarelli Advogados · Assessoria Jurídica Credenciada',
    subtitle: 'Recuperação amigável e contencioso judicial da carteira GM',
    content:
      'A Bulgarelli Advogados é a assessoria jurídica autorizada e credenciada pela GM Financial para conduzir a conciliação extrajudicial, recuperação de crédito e fases contenciosas da carteira de veículos. Canais oficiais: 0800 056 2410 e WhatsApp (11) 3185-8052.',
    tags: [
      'institucional',
      'bulgarelli advogados',
      'assessoria',
      'juridico',
      'cobranca amigavel',
      '0800 056 2410',
      '11 3185-8052'
    ],
    badge: 'Institucional',
    extraInfo: 'Bulgarelli Advogados'
  }
];

// Combine all datasets into a single searchable array
export function getAllSearchItems(): GlobalSearchItem[] {
  const items: GlobalSearchItem[] = [
    ...CANAIS_ROBBU_DATA,
    ...SISTEMA_CSLOG_DATA,
    ...PROCEDIMENTOS_DATA,
    ...SCRIPTS_DATA,
    ...INSTITUCIONAL_DATA
  ];

  // Adicionar Dicas de Argumentação
  DICAS_ARGUMENTACAO.forEach(d => {
    items.push({
      id: `dica-${d.id}`,
      category: 'dicas',
      categoryLabel: 'Dicas de Argumentação',
      categoryIcon: 'Tag',
      tabTarget: 'dicas',
      title: d.titulo,
      subtitle: d.subtitulo,
      content: `${d.comoAplicar} Benefício Operacional: ${d.beneficioOperacional}`,
      tags: [...d.tags, 'dica', 'argumentacao', d.categoria],
      badge: d.categoria === 'gatilhos' ? 'Gatilho Mental' : 'Venda Calculada',
      extraInfo: d.beneficioOperacional
    });
  });

  // Adicionar Objeções
  OBJECTIONS_CATALOG.forEach(obj => {
    items.push({
      id: `obj-${obj.id}`,
      category: 'objecoes',
      categoryLabel: 'Roteiros & Quebra de Objeções',
      categoryIcon: 'ShieldAlert',
      tabTarget: 'script',
      stageId: 3,
      title: `${obj.numberLabel}: ${obj.title}`,
      subtitle: obj.summary,
      content: `${obj.summary} Argumentação Recomendada: "${obj.speech}" ${obj.alert.items.join(' ')}`,
      tags: [...obj.tags, 'objecao', 'resposta', 'argumento', obj.group],
      badge: obj.group === 'propostas' ? 'Proposta de Negociação' : 'Reclamação do Cliente',
      extraInfo: obj.tabulationCode ? `Tabulação: ${obj.tabulationCode}` : undefined
    });
  });

  // Adicionar Termos Jurídicos
  TERMOS_JURIDICOS.forEach(t => {
    items.push({
      id: `termo-${t.id}`,
      category: 'termos_juridicos',
      categoryLabel: 'Termos Jurídicos',
      categoryIcon: 'BookOpen',
      tabTarget: 'termos_judiciais',
      title: `${t.numero}. ${t.titulo}`,
      subtitle: t.categoria,
      content: `${t.conceito} Impacto no cliente: ${t.impactoNoCliente} ${(t.pontosImportantes || []).join(' ')}`,
      tags: ['termo juridico', t.categoria, t.titulo.toLowerCase()],
      badge: t.categoria,
      extraInfo: t.impactoNoCliente
    });
  });

  // Adicionar Tabulações do CSLOG (todas as 35)
  TABULACOES_DATA.forEach(tab => {
    items.push({
      id: `tab-${tab.codigo}`,
      category: 'tabulacoes',
      categoryLabel: 'Códigos de Tabulação CSLOG',
      categoryIcon: 'Tag',
      tabTarget: 'tabulacoes',
      title: `Código ${tab.codigo}: ${tab.nome}`,
      subtitle: tab.restricoes,
      content: `Quando Usar: ${tab.quandoUsar}. Restrições: ${tab.restricoes}. ${tab.observacao ? `Obs: ${tab.observacao}` : ''}`,
      tags: ['tabulacao', 'codigo', tab.codigo, tab.nome.toLowerCase(), tab.restricoes.toLowerCase()],
      badge: `Cód. ${tab.codigo}`,
      extraInfo: tab.quandoUsar
    });
  });

  // Adicionar Monitoria & Qualidade
  MONITORIA_DATA.forEach(bloco => {
    bloco.rows.forEach((r, idx) => {
      const subtitle =
        r.peso === 'NCG'
          ? 'NCG (100) - Não Conformidade Grave'
          : r.peso === 'NCB'
          ? 'NCB (40) - Não Conformidade Básica'
          : `Peso ${r.peso}`;
      const badge =
        r.peso === 'NCG'
          ? r.pesoLabel || 'NCG (100)'
          : r.peso === 'NCB'
          ? r.pesoLabel || 'NCB (40)'
          : `Peso ${r.peso}`;
      const pesoTag =
        r.peso === 'NCG' ? 'ncg' : r.peso === 'NCB' ? 'ncb' : `peso ${r.peso}`;

      items.push({
        id: `mon-${bloco.id}-${idx}`,
        category: 'monitoria',
        categoryLabel: 'Critérios de Monitoria & Qualidade',
        categoryIcon: 'Scale',
        tabTarget: 'monitoria',
        title: `${bloco.titulo} · ${r.item}`,
        subtitle,
        content: `Critério Avaliado: ${r.criterio}. Bloco: ${bloco.subtitulo}.`,
        tags: ['monitoria', 'qualidade', 'criterio', pesoTag, r.item.toLowerCase()],
        badge,
        extraInfo: r.criterio
      });
    });
  });

  return items;
}

// Utilitário de normalização para busca insensível a acentos e maiúsculas
export function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function searchGlobalCatalog(query: string): GlobalSearchItem[] {
  const cleanQuery = normalizeString(query);
  if (!cleanQuery) return [];

  const tokens = cleanQuery.split(/\s+/).filter(t => t.length > 0);
  const allItems = getAllSearchItems();

  interface ScoredItem {
    item: GlobalSearchItem;
    score: number;
  }

  const scored: ScoredItem[] = [];

  for (const item of allItems) {
    const normTitle = normalizeString(item.title);
    const normSubtitle = normalizeString(item.subtitle || '');
    const normContent = normalizeString(item.content);
    const normBadge = normalizeString(item.badge || '');
    const normTags = item.tags.map(t => normalizeString(t)).join(' ');
    const normExtra = normalizeString(item.extraInfo || '');

    const fullBlob = `${normTitle} ${normSubtitle} ${normContent} ${normBadge} ${normTags} ${normExtra}`;

    // Checar correspondência:
    // Se a query completa bater diretamente
    let score = 0;

    if (normTitle.includes(cleanQuery)) {
      score += 100;
    } else if (normTags.includes(cleanQuery)) {
      score += 60;
    } else if (normSubtitle.includes(cleanQuery)) {
      score += 50;
    } else if (normContent.includes(cleanQuery)) {
      score += 30;
    }

    // Checar cada token
    let matchedTokens = 0;
    for (const token of tokens) {
      if (token.length === 0) continue;
      if (fullBlob.includes(token)) {
        matchedTokens++;
        if (normTitle.includes(token)) score += 20;
        if (normTags.includes(token)) score += 15;
        if (normContent.includes(token)) score += 5;
      }
    }

    // Se todos os tokens casaram ou se for query curta de 1 token
    if (matchedTokens === tokens.length || score > 0) {
      scored.push({
        item,
        score: score + matchedTokens * 10
      });
    }
  }

  // Ordenar por relevância
  scored.sort((a, b) => b.score - a.score);

  return scored.map(s => s.item);
}
