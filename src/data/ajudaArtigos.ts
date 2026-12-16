/**
 * Conteúdo da Central de Ajuda pública (/ajuda).
 * Fonte: telas e textos do próprio MIDHAS Gestão (nomes de menus, botões e estados
 * exatamente como aparecem no sistema). Nenhum passo foi inventado.
 */

export type CategoriaAjuda =
  | 'Primeiros passos'
  | 'Extrato e conciliação'
  | 'Importação de planilhas'
  | 'Envio e conferência de documentos'
  | 'Backup e recuperação'

export interface ArtigoAjuda {
  id: string
  categoria: CategoriaAjuda
  titulo: string
  resumo: string
  oQueFaz: string
  ondeEncontrar: string
  passos: string[]
  confirmacao: string
  termos: string[]
  destaque?: boolean
}

export const CATEGORIAS: CategoriaAjuda[] = [
  'Primeiros passos',
  'Extrato e conciliação',
  'Importação de planilhas',
  'Envio e conferência de documentos',
  'Backup e recuperação',
]

export const ARTIGOS: ArtigoAjuda[] = [
  // ---------------- Primeiros passos ----------------
  {
    id: 'entrar-no-sistema',
    categoria: 'Primeiros passos',
    titulo: 'Entrar no sistema',
    resumo: 'Acesso com o e-mail corporativo para gerenciar suas empresas.',
    oQueFaz:
      'Abre a sessão do MIDHAS Gestão com a sua conta, para gerenciar as empresas em que você tem vínculo ativo.',
    ondeEncontrar: 'Tela "Entrar no sistema" (botão "Entrar" no topo do site).',
    passos: [
      'Informe o E-mail corporativo.',
      'Informe a Senha de acesso (use o ícone de olho para exibir ou ocultar a senha digitada).',
      'Clique em "Entrar no MIDHAS".',
      'Esqueceu a senha? Use "Esqueci minha senha": a redefinição é solicitada ao administrador da sua empresa.',
    ],
    confirmacao:
      'Você é levado à tela "Escolha a Empresa para Operar" e, depois de escolher a empresa, ao Início.',
    termos: ['login', 'entrar', 'senha', 'e-mail', 'acesso', 'conta'],
  },
  {
    id: 'ativar-empresa',
    categoria: 'Primeiros passos',
    titulo: 'Ativar conta e empresa',
    resumo: 'Primeiro acesso: dados da empresa, e-mail do administrador e código de convite.',
    oQueFaz:
      'Cria a conta do administrador e os vínculos operacionais e financeiros da sua empresa no MIDHAS.',
    ondeEncontrar: 'Tela "Ativar Conta e Empresa", pelo link "Ativar conta agora" da tela de login.',
    passos: [
      'Preencha a Razão Social / Nome da Empresa.',
      'Preencha o CNPJ da Empresa.',
      'Informe o E-mail do Administrador.',
      'Crie a Senha de Acesso (mínimo 6 caracteres).',
      'Informe o Código de Convite / Ativação, quando houver.',
      'Clique em "Concluir Ativação e Acessar".',
    ],
    confirmacao:
      'Aparece a mensagem "Conta e Vínculo Ativados!" com o botão "Ir para Escolha da Empresa".',
    termos: ['ativação', 'ativar', 'convite', 'cnpj', 'primeiro acesso', 'cadastro'],
  },
  {
    id: 'escolher-empresa',
    categoria: 'Primeiros passos',
    titulo: 'Escolher a empresa para operar',
    resumo: 'Seleciona com qual empresa do seu vínculo você vai trabalhar.',
    oQueFaz:
      'Define a empresa ativa da sessão. Você acessa apenas as funções e dados autorizados para cada organização.',
    ondeEncontrar:
      'Tela "Escolha a Empresa para Operar", logo após o login ou a ativação (e pelo seletor de empresas no cabeçalho do sistema).',
    passos: [
      'Veja os cartões das empresas com "Vínculo Ativo" na sua conta.',
      'Clique em "Entrar nesta Empresa" (ou "Continuar com Esta" na empresa que já está ativa).',
      'Para trocar depois, use o seletor "Empresas com Vínculo Ativo" no cabeçalho do sistema.',
    ],
    confirmacao:
      'Mensagem "Empresa selecionada com sucesso!" e abertura da tela Início da empresa escolhida.',
    termos: ['empresa', 'vínculo', 'trocar empresa', 'selecionar'],
  },
  {
    id: 'conhecer-inicio',
    categoria: 'Primeiros passos',
    titulo: 'Conhecer o Início',
    resumo: 'Uma única tela com o que precisa de ação hoje.',
    oQueFaz:
      'Reúne em uma única tela os documentos pendentes no Monitor, a saúde financeira e as próximas etapas de ordens de serviço e viagens.',
    ondeEncontrar: 'Tela Início, o primeiro destino depois de escolher a empresa.',
    passos: [
      'Acompanhe a faixa de atenção do Monitor de Lançamentos, com os contadores de documentos Recebido, Em conferência e Aguardando efetivação.',
      'Use os atalhos "Enviar Comprovante" e "Ir para o Monitor" para agir direto.',
      'Veja em "Próximas Ações Operacionais" as ordens de serviço e viagens que pedem decisão.',
    ],
    confirmacao:
      'Os contadores do Monitor refletem a fila real de documentos e os atalhos abrem a tela correspondente.',
    termos: ['início', 'painel', 'pendências', 'monitor', 'atalhos'],
  },

  // ---------------- Extrato e conciliação ----------------
  {
    id: 'importar-extrato-ofx',
    categoria: 'Extrato e conciliação',
    titulo: 'Importar extrato bancário OFX/CSV',
    resumo: 'Trazer o extrato real do banco para dentro do sistema.',
    oQueFaz:
      'Cria um novo lote de extrato bancário a partir de um arquivo OFX ou CSV do seu banco, para a conciliação guiada.',
    ondeEncontrar:
      'Tela "Extratos & Conciliação Guiada" (menu Financeiro), botão "Importar Novo Extrato OFX/CSV".',
    passos: [
      'Abra a tela "Extratos & Conciliação Guiada".',
      'Clique em "Importar Novo Extrato OFX/CSV" e selecione o arquivo OFX ou CSV bancário.',
      'Selecione o extrato importado na barra de extratos do topo.',
    ],
    confirmacao:
      'O extrato aparece na barra do topo com o período, o banco e o total de linhas, no estado "Em conciliação".',
    termos: ['OFX', 'extrato', 'CSV', 'banco', 'bancário', 'importar'],
  },
  {
    id: 'conciliacao-guiada',
    categoria: 'Extrato e conciliação',
    titulo: 'Conciliar com as correspondências sugeridas',
    resumo: 'Compara cada linha do extrato com os lançamentos do sistema.',
    oQueFaz:
      'Compara as linhas do extrato real importado com os lançamentos do sistema. As correspondências sugeridas aparecem com destaque e alto índice de confiança.',
    ondeEncontrar: 'Tela "Extratos & Conciliação Guiada", lista de linhas do extrato selecionado.',
    passos: [
      'Confira as linhas pendentes com "sugestão de correspondência".',
      'Clique em "Confirmar correspondência" para vincular o movimento.',
      'Se o valor ou a descrição não conferirem, clique em "Marcar Divergente" (o item fica em âmbar para conferência manual).',
      'Acompanhe a barra de progresso "X de Y conciliados".',
      'Ao zerar as pendências, clique em "Efetivar conciliação" para fechar o lote.',
    ],
    confirmacao:
      'O extrato passa ao estado "Conciliado" e as movimentações são validadas e consolidadas no saldo.',
    termos: ['conciliação', 'correspondência', 'divergente', 'sugestão', 'extrato', 'OFX'],
  },

  // ---------------- Importação de planilhas ----------------
  {
    id: 'importar-planilha',
    categoria: 'Importação de planilhas',
    titulo: 'Importar planilha própria em 3 passos',
    resumo: 'Aproveite as planilhas Excel/CSV que a equipe já utiliza.',
    oQueFaz:
      'Permite aproveitar planilhas Excel/CSV que a equipe já utiliza no dia a dia, sem necessidade de redigitar linhas. Os dados entram na movimentação financeira da empresa.',
    ondeEncontrar: 'Tela "Importar Planilha em 3 Passos" (menu Financeiro > Importar Planilha).',
    passos: [
      'Passo 1 (Upload): selecione ou arraste seu arquivo Excel ou CSV.',
      'Passo 2 (Mapeamento): associe as colunas da sua planilha aos campos do sistema (Data, Descrição, Categoria e Valor) com pré-visualização ao vivo.',
      'Passo 3 (Resumo): confira as linhas importadas com sucesso e as linhas puladas por inconsistência antes de consolidar no fluxo de caixa.',
      'Linhas com valores inválidos são puladas automaticamente e listadas no resumo, para que nada corrompa seu saldo bancário.',
    ],
    confirmacao:
      'Mensagem "lançamentos importados com sucesso da planilha!" e resumo final com importadas e puladas.',
    termos: ['planilha', 'excel', 'CSV', 'importação', 'mapeamento', 'XLSX', 'planilhas'],
  },

  // ---------------- Envio e conferência de documentos ----------------
  {
    id: 'enviar-comprovante',
    categoria: 'Envio e conferência de documentos',
    titulo: 'Enviar comprovante do campo (3 toques)',
    resumo: 'Envio de recibos e abastecimentos pelo celular, em poucos toques.',
    oQueFaz:
      'Envia comprovantes (recibos, tickets de pedágio e abastecimentos) do celular direto para a central de conferência da empresa.',
    ondeEncontrar: 'Tela "Enviar Comprovante (3 toques)", no campo (celular) ou pelo menu do sistema.',
    passos: [
      'Toque 1: Selecione a empresa de destino (cartões grandes).',
      'Toque 2: Capturar foto ou selecionar comprovante, escolhendo o Tipo do Comprovante: Cupom, Nota, CT-e, Romaneio ou Outro.',
      'Toque 3: Confirmação automática.',
      'Dica: para maior rapidez em trânsito, envie também fotos pelo WhatsApp oficial da empresa credenciada.',
    ],
    confirmacao:
      'A tela de confirmação mostra que o comprovante foi transmitido e cai no Monitor com estado "Recebido".',
    termos: ['comprovante', 'enviar', 'campo', 'celular', 'foto', 'recibo', 'abastecimento'],
  },
  {
    id: 'meus-documentos',
    categoria: 'Envio e conferência de documentos',
    titulo: 'Acompanhar seus envios em Meus Documentos',
    resumo: 'Status de cada comprovante enviado e reenvio dos rejeitados.',
    oQueFaz:
      'Espaço do colaborador para verificar o status de conferência dos seus comprovantes, ver motivos de rejeição e efetuar reenvios.',
    ondeEncontrar: 'Tela "Meus Documentos", no celular (menu Campo).',
    passos: [
      'Veja o status de cada envio pelo selo de estado (Recebido, Em conferência, Efetivado…).',
      'Documentos rejeitados exibem uma tarja com o motivo específico preenchido pela central.',
      'Clique no botão âmbar "Reenviar Comprovante" para submeter uma nova foto corrigida.',
    ],
    confirmacao:
      'O status volta para "Recebido" e o documento reaparece na fila de conferência do escritório.',
    termos: ['comprovante', 'meus documentos', 'rejeitado', 'reenviar', 'status'],
  },
  {
    id: 'conferir-monitor',
    categoria: 'Envio e conferência de documentos',
    titulo: 'Conferir e efetivar no Monitor',
    resumo: 'Conferência humana do documento original antes de efetivar.',
    oQueFaz:
      'Permite ao operador analisar o documento original enviado pelo colaborador e validar os cinco dados essenciais: emissor, valor, data, categoria e empresa destino.',
    ondeEncontrar: 'Tela "Monitor de Lançamentos", ao abrir um documento da fila.',
    passos: [
      'Revise a imagem ou PDF à esquerda.',
      'Marque os 5 checks de validação: Razão Social & CNPJ do Emissor; Valor Total do Documento; Data de Emissão / Competência; Categoria do Plano de Contas; Empresa de Destino & Vínculo Ativo.',
      'Conforme você valida, o estado avança para "Em conferência" e depois "Aguardando efetivação".',
      'Com todos os 5 itens confirmados, o botão "Efetivar em Movimentação Financeira" fica disponível.',
      'No diálogo de efetivação, escolha a Conta Bancária de Débito e a Categoria de Despesa e clique em "Confirmar e Efetivar Lançamento".',
      'Se o comprovante for ilegível, incompleto ou não corporativo, clique em "Rejeitar Documento" e obrigatoriamente preencha o motivo — o colaborador será notificado para reenvio.',
    ],
    confirmacao:
      'O documento fica com o selo "Efetivado" e o link "Ver em Movimentação Financeira" leva ao lançamento criado.',
    termos: ['monitor', 'conferência', 'checklist', 'efetivar', 'comprovante', 'rejeitar', 'XML', 'nota'],
  },
  {
    id: 'tres-momentos',
    categoria: 'Envio e conferência de documentos',
    titulo: 'Receber, salvar a conferência e efetivar: três momentos diferentes',
    resumo:
      'Entenda a diferença entre o documento recebido, a conferência salva e o lançamento efetivado.',
    oQueFaz:
      'Explica os estados do documento no Monitor: receber um comprovante, salvar a conferência e efetivar o lançamento são momentos diferentes — o dinheiro só entra no financeiro no último deles.',
    ondeEncontrar: 'Trilha de estados do documento no Monitor: Recebido → Em conferência → Aguardando efetivação → Efetivado.',
    passos: [
      'Recebido: o documento chegou do campo (Toque 3 do envio). Ele está na fila, mas ainda NÃO é um lançamento financeiro.',
      'Em conferência: a conferência humana está em andamento — cada check validado (emissor, valor, data, categoria e empresa destino) é salvo e o estado avança.',
      'Aguardando efetivação: os 5 checks estão prontos e a conferência está salva, mas o lançamento só nasce quando alguém clica em "Efetivar em Movimentação Financeira" e confirma com "Confirmar e Efetivar Lançamento".',
      'Efetivado: o lançamento foi criado na Movimentação Financeira, na conta bancária escolhida, e passa a valer para o saldo, a conciliação e o fechamento.',
    ],
    confirmacao:
      'No documento efetivado aparecem o selo "Efetivado" e o botão "Ver em Movimentação Financeira"; até lá, ele segue na fila do Monitor sem mexer no saldo.',
    termos: [
      'comprovante',
      'efetivar',
      'conferência',
      'recebido',
      'efetivado',
      'lançamento',
      'movimentação',
      'estados',
    ],
    destaque: true,
  },
  {
    id: 'leitura-ia',
    categoria: 'Envio e conferência de documentos',
    titulo: 'Leitura automática dos documentos (IA em fase piloto)',
    resumo: 'O que o sistema lê sozinho e o que sempre depende da sua validação.',
    oQueFaz:
      'Registra a nota do sistema sobre a leitura automática de dados dos documentos enviados.',
    ondeEncontrar: 'Aviso "Nota do Sistema" na tela de conferência do documento (Monitor).',
    passos: [
      'A leitura por IA está em fase piloto.',
      'Valide todos os campos manualmente antes de efetivar o lançamento — inclusive quando os dados aparecerem já preenchidos.',
    ],
    confirmacao:
      'A efetivação só deve ser feita depois que os 5 checks de conferência humana estiverem confirmados.',
    termos: ['IA', 'leitura', 'piloto', 'validação', 'XML', 'nota', 'fiscal', 'documentos fiscais'],
  },

  // ---------------- Backup e recuperação ----------------
  {
    id: 'fechamento-pacote',
    categoria: 'Backup e recuperação',
    titulo: 'Fechamento do mês e pacote para o contador',
    resumo: 'Audita pendências e exporta o pacote contábil fechado do mês.',
    oQueFaz:
      'Audita se todos os extratos foram conciliados, movimentações conferidas e comprovantes do Monitor efetivados para gerar o pacote fiscal e contábil fechado para a contabilidade.',
    ondeEncontrar: 'Tela "Fechamento Mensal & Pacote para o Contador" (menu Controladoria).',
    passos: [
      'Confira o checklist de prontidão (verde para OK, âmbar para pendências).',
      'Se houver itens pendentes, use o botão da Próxima Ação para resolvê-los.',
      'Clique em "Gerar pacote para o contador" para exportar arquivos OFX, XMLs e relatórios em lote.',
    ],
    confirmacao:
      'Mensagem "Pacote Contábil Gerado com Sucesso!" — o pacote inclui extratos conciliados, livro caixa completo, XMLs de notas e recibos e relatórios compactados em ZIP.',
    termos: ['backup', 'fechamento', 'contador', 'pacote', 'XML', 'OFX', 'ZIP', 'exportar', 'recuperação'],
  },
]
