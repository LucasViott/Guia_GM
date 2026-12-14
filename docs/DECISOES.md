# Registro de decisões – Guia GM Financial

Atualizado em 14/12/2026.

**Base oficial do projeto a partir do Lote 5:** o código exportado do AI Studio em 14/12/2026 (`guia_certo.zip`), que é a versão publicada (V3). O zip anterior (V1) serviu só de referência para reaplicar as correções.

## Implementado
| # | Decisão | Arquivos | Situação |
|---|---|---|---|
| D1 | Tirar de `public/` o material interno (scripts, atalhos e imagens que estavam acessíveis por URL) | `public/` | Publicado |
| D2 | Remover restos do modelo do AI Studio (`@google/genai`, `express`, `dotenv`, `tsx`, `autoprefixer`, `.env.example`, `.aistudio/`) | `package.json` | Publicado |
| D3 | Regra de entrega: enviar os arquivos editados com o caminho de cada um e indicar o que apagar ou adicionar | – | Regra |
| D4 | C6: o botão "Finalizar" vira lembrete para tabular 1549 no sistema (antes simulava o registro) | `ScriptLinearView.tsx` | Lote 2 |
| D5 | C5: dados da ligação só no `sessionStorage`; os dados antigos do `localStorage` são apagados; "Reiniciar Roteiro" volta os campos para os dados fictícios de exemplo | `App.tsx`, `ScriptLinearView.tsx` | Lote 2 |
| D6 | C2: as 14 objeções apontam para códigos oficiais de tabulação | `guideData.ts` | Lote 2 |
| D7 | Nova fala de consequências do não pagamento (Etapa 3.3, "Fala Formal de Sanções no Não Acordo"), com o texto oficial enviado pela usuária; o parágrafo de canais e horários foi mantido | `ScriptLinearView.tsx` | Lote 3. **Não estava na V3** (a V3 mantinha a fala antiga); reaplicada no Lote 5 |
| D8 | R1: busca ignora acentos e não quebra mais com `(` ou `[` (antes deixava a tela em branco) | `search.ts`, `SearchResultsView.tsx`, `TabulacoesView.tsx`, `InformacoesSistemaView.tsx` | Lote 4 |
| D9 | R2: logotipo dentro do projeto | `public/assets/logo-gm-financial.png`, `App.tsx` | Lote 4 |
| D10 | R3: acessibilidade (rótulos ligados aos campos, descrições em botões de ícone, `aria-current` no menu) | vários | Lote 4 |
| D11 | R4: `metadata.json` sem o recurso de IA (Gemini) que o site não usava | `metadata.json` | Publicado (confirmado pela usuária: a publicação no AI Studio funciona) |
| D12 | Arquitetura: um site por carteira; este projeto é só GM Financial | – | Aprovado |
| D16 | Lote 5 (opção B, aprovada em 14/12/2026): V3 vira a base; reaplicadas sobre ela as correções D1, D2, D4, D5, D6, D7, D9, D10, D11 e a D8 nos filtros de Tabulações e de Informações do Sistema (`src/utils/search.ts` só com `normalizeText`). A busca global nova da V3 (`searchDatabase.ts`) foi mantida como está. Conteúdo, layout e CSS não mudaram (o CSS gerado é idêntico ao publicado). O pedido de atualização da monitoria foi guardado em `docs/referencia/Prompt_Atualizacao_Monitoria.txt` | vários | Implementado e verificado; aguardando publicação |
| D17 | Opção B (14/12/2026): canais oficiais da GM (Central e WhatsApp 0800 728 0613, SAC 0800 721 5394, deficientes auditivos 0800 727 0640, Ouvidoria 0800 722 6022 e site www.gmfinancial.com.br) num cartão novo da aba Canais, no mesmo padrão dos outros, com "Copiar Contatos", e cadastrados na busca global. Texto conforme o Script de Cobrança Administrativa (situação "cliente informa que não recebeu o boleto original"). Números do escritório mantidos | `CanaisAtendimentoView.tsx`, `searchDatabase.ts` | Implementado e verificado (Lote 6) |
| D13 | Contatos: os agentes devem ter à disposição os números do escritório (0800 056 2410 e WhatsApp (11) 3185-8052) **e** os da GM do script oficial (Central/WhatsApp 0800 728 0613, SAC 0800 721 5394, deficientes auditivos 0800 727 0640, Ouvidoria 0800 722 6022). Manter os dois | – | Aprovado (14/12/2026); falta decidir onde exibir os números da GM (ver P8) |
| D14 | Seção "5 Pilares Comportamentais de Conversão" (versão antiga) não será recuperada. Ela já não existe no site atual; os trechos espalhados em Dicas e Monitoria continuam como estão | – | Decidido (14/12/2026) |
| D15 | Hospedagem: o AI Studio publica, mas não será o local definitivo do site | – | Informado (14/12/2026); destino ainda não definido (ver P9) |

## Pendências
| # | Item | Depende de |
|---|---|---|
| P1 | **Resolvido na V3** (pesos somam 100). Histórico: no zip, os pesos da monitoria somam 102 (Bloco 1 = 12, Bloco 2 = 61, Bloco 3 = 29). **No site publicado já somam 100** (ver P13). O checklist repete os pesos escritos à mão | Planilha oficial de monitoria (ainda não está pronta; a usuária envia quando estiver) e P13 |
| P2 | C3: conteúdo sem fonte no script oficial: CAMEC, Renajud, custas de 30–50%, o percentual de 50–70% da FIPE no leilão, horários 08h–20h, prazo de "05 a 07 dias úteis" para baixa no Serasa/SPC (Procedimentos) e "acelera em até 40% o TMA" (Informações do Sistema). A "Cláusula G" e a referência à FIPE têm fonte no PDF. Os números do escritório foram mantidos por decisão da usuária (D13). No Quita+, falta o aviso de que é uma plataforma independente | Fontes oficiais |
| P3 | Validar com a supervisão as tabulações 2600 (Extensão), 930 (Devolução) e 539 (Renegociação) | Supervisão |
| P4 | Alinhar ao novo roteiro de consequências: checklist (item "Sanções"), mural (item 3), critério da monitoria e campo "Restrições" da tabulação 743 | Aprovação; a monitoria espera P1 |
| P5 | R5: tirar o conteúdo de dentro do JSX (com isso a busca passa a cobrir todas as abas) e centralizar contatos e identidade (telefones repetidos em 8 arquivos) | Aprovado em princípio; começar pela fase 1, contatos e identidade |
| P6 | R6: modo escuro por variáveis de cor no lugar das regras com `!important` em `index.css` (65 regras em 14/12/2026). Critério de aceite: comparação visual sem nenhuma diferença nas 9 abas, nos dois modos | Depois de P5 |

| P7 | C1: `npm install` falha numa instalação limpa (conflito entre `esbuild ^0.25` e Vite 8.4, que exige esbuild 0.27 ou 0.28). Só instala ignorando o conflito. Afeta qualquer hospedagem fora do AI Studio e as cópias C6/Amazon | Autorização |
| ~~P8~~ **Resolvido (D17)** | Onde exibir os números oficiais da GM (D13) | – |
| P9 | Local definitivo de hospedagem (afeta C1, o processo de publicação e o controle de acesso ao site) | Adiado pela usuária (14/12/2026) |
| P10 | Dois atalhos do Mural não encontram nada na busca: "Não Acordo (Sanções)" e "Mês Invertido". Causa: a busca não lê o conteúdo escrito direto no JSX (ligado ao P5) | Autorização |
| P11 | O checklist não zera entre ligações: fica salvo no `localStorage`, e o "Reiniciar Roteiro" não o limpa | Autorização |
| P12 | O campo "Canal de envio do boleto" só oferece WhatsApp e E-mail; o script oficial também prevê SMS | Validação de conteúdo |
| ~~ P13 |~~ **Resolvido no Lote 5 (D16)** **Versões divergentes** (comparação feita em 14/12/2026, com o texto de cada aba extraído no navegador). O site publicado tem o **conteúdo mais novo**: monitoria reescrita (pesos somam 100, NCG peso 100, NCB peso 40, novos itens "Devolução Amigável" -10 e "Urgência no pagamento" -8), checklist com 18 itens alinhado a ela, aba Canais com e-mail de evidências da Bulgarelli e Carteiro Digital Robbu, roteiros Ativo, Receptivo e Preventivo atualizados e busca global que cobre todas as abas. Este zip tem as **correções técnicas** que não estão publicadas: D4, D5, D6, D8 (versão do zip), D9 e D10. D7 está nas duas versões. Termos, Dicas, Institucional e o menu são idênticos | Código-fonte atual do AI Studio |
| ~~ P14 |~~ **Resolvido no Lote 5 (D16)** **Crítico (LGPD):** o site publicado grava os dados da ligação (nome, telefone e e-mail do cliente) no `localStorage`, onde ficam salvos de forma permanente no computador do operador. A correção D5 não está publicada | Juntar as versões (P13) |
| P15 | **Crítico (segurança):** o site publicado abre sem login para qualquer pessoa com o link, com procedimentos internos, regras de monitoria e e-mails operacionais | Decisão de hospedagem (P9) |
| ~~ P17 |~~ **Resolvido no Lote 5 (D16)** **Crítico, confirmado em 14/12/2026:** a correção D1 não está publicada. No site publicado, qualquer pessoa baixa sem login, em `/assets/aistudio/`: o script oficial de cobrança (PDF), o resumo de atalhos do CSLOG (PDF), a versão antiga do guia (HTML) e duas imagens da tabela de tabulações. Nenhum trecho do código usa esses arquivos. Também voltaram `@google/genai`, `express`, `dotenv`, `tsx`, `autoprefixer` e `.env.example`, que a D2 tinha removido (o `.env.example` não contém credenciais reais) | Apagar `public/assets/aistudio/` no AI Studio e republicar |
| ~~ P18 |~~ **Resolvido no Lote 5 (D16)** **Três versões do código.** V1 = zip do projeto (conteúdo antigo + correções técnicas). V2 = export do AI Studio de 05/11/2026 14:31 (Canais com Robbu, busca `searchDatabase.ts`, Procedimentos e Informações do Sistema atualizados; monitoria, checklist e roteiros ainda antigos; sem as correções técnicas). V3 = site publicado (V2 + monitoria, checklist e roteiros novos). Comparação feita pelo texto de cada aba no navegador. **V3 obtida em 14/12/2026** (`guia_certo.zip`): o build tem texto idêntico ao do site publicado em todas as abas, etapas, modalidades, checklist, mural e busca, e o CSS gerado tem o mesmo nome de arquivo do site no ar. Na V3 faltam: D1 (arquivos em `public/assets/aistudio/`, agora também o "Cópia de Prompt" com o pedido de atualização da monitoria), D2 (dependências e `.env.example`), D4 (lembrete 1549), D5 (`sessionStorage`), D6 (as objeções apontam para nomes, como "PROMESSA DE PAGAMENTO", em vez de códigos), D9 (logo vem do Wikimedia), D10 (nenhum `aria-label` nem `htmlFor`) e D11 (`metadata.json` voltou a declarar o Gemini). D8 foi substituída pela nova busca da V3 (`searchDatabase.ts`), que já ignora acentos e não quebra com "(" | Decidir a base e o lote de junção |
| ~~ P16 |~~ **Resolvido no Lote 5 (D16)** O logotipo publicado é carregado do Wikimedia (domínio externo); a correção D9 não está publicada | Juntar as versões (P13) |

## Opcionais anotados
- `README.md` ainda é o modelo do AI Studio (cita a chave do Gemini e o endereço do app no AI Studio). Não é servido pelo site.
- Destaque dos termos na busca global: o `regex.test` com a flag `g` pode deixar de destacar algumas ocorrências (confiança média-alta; não afeta os resultados).
- Classes de animação sem efeito (`animate-in`, `fade-in`), porque o plugin não está instalado.
- Os resultados da busca mostram `{nomeCliente}` sem preencher.
- Largura fixa `w-[1159px]` na área principal.
- O botão "Finalizar" não apaga os dados da ligação (só o "Reiniciar" apaga).
- Cerca de 60 importações sem uso (quase todas de ícones), em 16 arquivos.
- As fontes vêm do Google Fonts; se a rede da empresa bloquear, o site usa a fonte do sistema.
- No celular, o menu lateral abre por cima do conteúdo quando a página carrega.
- `package.json` ainda se chama `react-example`; `vite.config.ts` gera um aviso por usar `__dirname`.
- O mural não prende o foco do teclado nem o devolve ao botão quando fecha (acessibilidade).
| P19 | **Página em branco fora do AI Studio** (relatado em 14/12/2026). Causa: o `index.html` do código-fonte aponta para `/src/main.tsx`, que o navegador não executa; o site precisa passar pelo build (`npm run build`). Reproduzido: no GitHub Pages dá 404 em `main.tsx`; abrindo o arquivo direto (file://) dá erro de CORS. Não é regressão do Lote 5 (o `index.html` não mudou). Depende também de C1 (P7) e do caminho absoluto do logotipo, que quebra quando o site fica numa subpasta | Decisão da usuária sobre a forma de publicação |
| P20 | **Risco:** se o repositório do GitHub for público, `docs/referencia/` (script oficial, atalhos do CSLOG, tabela de tabulações), `CLAUDE.md` e `docs/DECISOES.md` ficam acessíveis a qualquer pessoa. GitHub Pages gratuito exige repositório público | Usuária: tornar o repositório privado ou retirar `docs/` |
| P21 | Modo escuro: o título da seção "E-mails & Canais Oficiais" (aba Canais) fica sobre uma faixa clara de baixo contraste. Já existe no site publicado | Autorização |
