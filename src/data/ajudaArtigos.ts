/**
 * Conteúdo da Central de Ajuda pública (/ajuda).
 *
 * FONTE OFICIAL: guia MIDHAS, revisão bf86de6 (ramo revisao/guia-ajuda), texto
 * fornecido pelo usuário. Os nomes de telas, menus e botões são transcritos
 * exatamente como no guia (ex.: "Importar para conciliar", "Qual coluna é qual",
 * "Efetivar na Movimentação Financeira", "Arquivo → Backup → Fazer Backup").
 * Nenhum passo foi inventado: o que não está no guia está na seção de pendências
 * da página /ajuda.
 */

export interface CategoriaAjuda {
  id: string
  nome: string
  descricao: string
}

export interface ArtigoAjuda {
  id: string
  categoria: string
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
  {
    id: 'primeiros-passos',
    nome: 'Primeiros passos',
    descricao: 'Instalação, acesso e os primeiros cliques no sistema.',
  },
  {
    id: 'extrato-conciliacao',
    nome: 'Extrato e conciliação',
    descricao: 'Importar o extrato do banco e conciliar com os lançamentos.',
  },
  {
    id: 'importacao-planilhas',
    nome: 'Importação de planilhas',
    descricao: 'Trazer lançamentos de planilhas de outros sistemas.',
  },
  {
    id: 'envio-documentos',
    nome: 'Envio e conferência de documentos',
    descricao: 'Envio pela equipe do campo e conferência no escritório.',
  },
  {
    id: 'backup-recuperacao',
    nome: 'Backup e recuperação',
    descricao: 'Cópias de segurança e restauração dos dados.',
  },
]

export const ARTIGOS: ArtigoAjuda[] = [
  // ---------------- Primeiros passos ----------------
  {
    id: 'entrar-no-sistema',
    categoria: 'primeiros-passos',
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
    termos: ['login', 'entrar', 'senha', 'e-mail', 'acesso', 'conta', 'esqueci minha senha'],
  },
  {
    id: 'ativar-conta-empresa',
    categoria: 'primeiros-passos',
    titulo: 'Ativar conta e empresa',
    resumo: 'Primeiro acesso: dados da empresa, e-mail do administrador e código de convite.',
    oQueFaz:
      'Cria a conta do administrador e os vínculos operacionais e financeiros da sua empresa no MIDHAS.',
    ondeEncontrar:
      'Tela "Ativar Conta e Empresa", pelo link "Ativar conta agora" da tela de login.',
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
    categoria: 'primeiros-passos',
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
    id: 'instalacao-primeiro-acesso',
    categoria: 'primeiros-passos',
    titulo: 'Instalação e primeiro acesso',
    resumo:
      'Baixar o instalador com segurança e escolher entre demonstração, empresa própria ou vínculo.',
    oQueFaz:
      'Orienta o download do instalador pelo portal MIDHAS e os três caminhos do primeiro acesso: a empresa de demonstração, o cadastro da sua própria empresa ou o vínculo com uma conta criada no site.',
    ondeEncontrar:
      'Instalador no portal MIDHAS; no primeiro acesso, os botões "Ver empresa de demonstração", "Configurar minha empresa" e "Vincular à conta Midhas".',
    passos: [
      'Baixe o instalador pelo portal MIDHAS.',
      'Se o SmartScreen mostrar um aviso, confira a origem do download e, se houver assinatura digital, o editor.',
      'Em caso de dúvida, consulte o suporte antes de prosseguir.',
      'Antes de atualizar uma instalação em uso, faça uma cópia de segurança (veja o artigo "Backup e recuperação").',
      'No primeiro acesso, clique em "Ver empresa de demonstração" para abrir a Horizonte Serviços, com dados fictícios.',
      'Clique em "Configurar minha empresa" para iniciar o cadastro próprio, com os cadastros padrão e sem movimentações de exemplo.',
      'Se o cadastro foi feito no site, use "Vincular à conta Midhas".',
    ],
    confirmacao:
      'A demonstração abre a Horizonte Serviços com dados fictícios; a configuração própria abre com os cadastros padrão e sem movimentações de exemplo.',
    termos: [
      'instalação',
      'instalador',
      'download',
      'portal midhas',
      'smartscreen',
      'assinatura digital',
      'primeiro acesso',
      'ver empresa de demonstração',
      'configurar minha empresa',
      'vincular à conta midhas',
      'horizonte serviços',
      'demonstração',
      'empresa de demonstração',
    ],
  },

  // ---------------- Extrato e conciliação ----------------
  {
    id: 'importar-extrato-ofx',
    categoria: 'extrato-conciliacao',
    titulo: 'Importar extrato bancário (OFX, CSV, Excel ou PDF)',
    resumo: 'Trazer o extrato real do banco para dentro do sistema.',
    oQueFaz:
      'Cria um novo lote de extrato bancário a partir de um arquivo do seu banco, para a conciliação. Prefira OFX.',
    ondeEncontrar: 'Menu "Arquivo → Importar → Extrato Bancário".',
    passos: [
      'Em "Arquivo → Importar → Extrato Bancário", escolha a conta e o arquivo.',
      'Clique em "Importar para conciliar". Prefira OFX.',
      'A tela também aceita CSV e Excel nos formatos compatíveis e PDF com texto do internet banking.',
      'Ao usar PDF, confira as linhas extraídas.',
      'Para extrato escaneado, baixe o OFX do banco.',
    ],
    confirmacao:
      'O extrato entra na conciliação com as linhas extraídas do arquivo. No PDF, confira cada linha extraída antes de conciliar.',
    termos: [
      'OFX',
      'extrato',
      'extrato bancário',
      'CSV',
      'Excel',
      'PDF',
      'banco',
      'bancário',
      'importar',
      'Importar para conciliar',
      'internet banking',
      'escaneado',
      'conta',
    ],
  },
  {
    id: 'conciliacao-bancaria',
    categoria: 'extrato-conciliacao',
    titulo: 'Conciliação bancária',
    resumo: 'Compara a linha do banco com os registros do MIDHAS antes de confirmar o vínculo.',
    oQueFaz:
      'Compara cada linha do extrato do banco com os registros do MIDHAS e confirma o vínculo após a conferência.',
    ondeEncontrar:
      'Menu "Lançamentos → Financeiro → Conciliação bancária"; resultado em "Relatórios → Financeiro → Relatório de Conciliação".',
    passos: [
      'Abra "Lançamentos → Financeiro → Conciliação bancária".',
      'Compare a linha do banco com os registros do MIDHAS.',
      'Confirme o vínculo após a conferência.',
      'Se houver dúvida, deixe a linha pendente.',
      'Consulte "Relatórios → Financeiro → Relatório de Conciliação" para conferir saldo, diferença e pendências.',
    ],
    confirmacao:
      'Saldos iguais podem coexistir com linhas pendentes. O Relatório de Conciliação mostra saldo, diferença e pendências.',
    termos: [
      'conciliação',
      'conciliação bancária',
      'vínculo',
      'pendente',
      'pendências',
      'saldo',
      'diferença',
      'relatório de conciliação',
      'extrato',
    ],
  },
  {
    id: 'desfazer-conciliacao',
    categoria: 'extrato-conciliacao',
    titulo: 'Desfazer uma conciliação',
    resumo: 'A linha volta para pendente e os lançamentos criados pela conciliação são removidos.',
    oQueFaz:
      'Reverte uma conciliação confirmada: a linha do banco retorna para pendente, as baixas e os lançamentos criados pela conciliação são removidos e os registros anteriores continuam disponíveis.',
    ondeEncontrar: 'Mesma tela da conciliação: "Lançamentos → Financeiro → Conciliação bancária".',
    passos: [
      'Abra a conciliação do extrato que deseja reverter.',
      'Desfaça a conciliação da linha.',
    ],
    confirmacao:
      'A linha volta para pendente. As baixas e os lançamentos criados pela conciliação são removidos, e os registros anteriores continuam disponíveis.',
    termos: ['desfazer', 'reverter', 'conciliação', 'pendente', 'baixas', 'lançamentos', 'remover'],
  },

  // ---------------- Importação de planilhas ----------------
  {
    id: 'importar-planilha',
    categoria: 'importacao-planilhas',
    titulo: 'Importar planilha de outro sistema',
    resumo:
      'Traz os lançamentos de uma planilha XLSX ou CSV com mapeamento e conferência antes de gravar.',
    oQueFaz:
      'Traz para o MIDHAS os lançamentos de uma planilha XLSX ou CSV vinda de outro sistema, com mapeamento de colunas e conferência das linhas antes de gravar.',
    ondeEncontrar: 'Menu "Arquivo → Importar → Planilha de outro sistema".',
    passos: [
      'Em "Arquivo → Importar → Planilha de outro sistema", escolha um XLSX ou CSV.',
      'Selecione a Aba da planilha e confira a Linha dos títulos.',
      'Em "Qual coluna é qual", revise o mapeamento e clique em "Conferir as linhas".',
      'Corrija os erros e verifique as sugestões de conta, categoria e pessoa antes de clicar em "Gravar".',
    ],
    confirmacao:
      'As linhas conferidas são gravadas e o lote passa a aparecer em "Importações feitas" (veja o artigo a seguir).',
    termos: [
      'planilha',
      'XLSX',
      'CSV',
      'importação',
      'importar',
      'mapeamento',
      'qual coluna é qual',
      'conferir as linhas',
      'gravar',
      'aba',
      'linha dos títulos',
      'conta',
      'categoria',
      'pessoa',
      'outro sistema',
    ],
  },
  {
    id: 'importacoes-feitas',
    categoria: 'importacao-planilhas',
    titulo: 'Importações feitas: conferir e desfazer',
    resumo: 'Compara o arquivo importado com o MIDHAS e desfaz o lote inteiro quando necessário.',
    oQueFaz:
      'Reúne os lotes de planilha já importados, permite comparar o arquivo com o MIDHAS e desfazer o lote.',
    ondeEncontrar: 'Painel "Importações feitas", a partir da importação de planilha.',
    passos: [
      'Em "Importações feitas", clique em "Conferir" para comparar o arquivo com o MIDHAS.',
      'Se necessário, clique em "Desfazer" para remover os lançamentos do lote.',
    ],
    confirmacao:
      'Após o "Desfazer", os lançamentos do lote são removidos; os cadastros criados durante a importação continuam disponíveis.',
    termos: [
      'importações feitas',
      'conferir',
      'desfazer',
      'lote',
      'lançamentos',
      'cadastros',
      'remover',
      'importação',
    ],
  },

  // ---------------- Envio e conferência de documentos ----------------
  {
    id: 'enviar-documentos-campo',
    categoria: 'envio-documentos',
    titulo: 'Enviar documentos do campo',
    resumo: 'A equipe envia foto, PDF ou XML pelo celular e aguarda a confirmação.',
    oQueFaz:
      'Permite à equipe enviar do celular os documentos da operação (foto, PDF ou XML) direto para a fila de conferência do escritório.',
    ondeEncontrar: 'Link de envio da empresa, aberto pelo celular.',
    passos: [
      'A equipe abre o link da empresa pelo celular.',
      'Envia a foto, o PDF ou o XML.',
      'Aguarda a confirmação do envio.',
    ],
    confirmacao:
      'A confirmação do recebimento indica que o arquivo entrou na fila do Monitor de Lançamentos no escritório.',
    termos: [
      'enviar',
      'envio',
      'comprovante',
      'documento',
      'foto',
      'PDF',
      'XML',
      'celular',
      'campo',
      'link da empresa',
    ],
  },
  {
    id: 'conferir-monitor',
    categoria: 'envio-documentos',
    titulo: 'Conferir envios no Monitor de Lançamentos',
    resumo: 'Do recebimento na fila ao lançamento criado na Movimentação Financeira.',
    oQueFaz:
      'No escritório, recebe os envios da equipe, guarda a conferência dos campos revisados e cria o lançamento na Movimentação Financeira.',
    ondeEncontrar: '"Monitor de Lançamentos → Ver monitor".',
    passos: [
      'Abra "Monitor de Lançamentos → Ver monitor".',
      'Se necessário, clique em "Buscar envios agora".',
      'O recebimento confirma que o arquivo entrou na fila.',
      'Revise o documento original e os campos de conferência.',
      'Clique em "Salvar conferência" para guardar os campos revisados.',
      'Clique em "Efetivar na Movimentação Financeira" para criar o lançamento.',
      'Confirme o resultado em "Consultar Lançamentos".',
    ],
    confirmacao: 'O lançamento criado pela conferência aparece em "Consultar Lançamentos".',
    termos: [
      'monitor',
      'monitor de lançamentos',
      'ver monitor',
      'conferência',
      'buscar envios agora',
      'salvar conferência',
      'efetivar na movimentação financeira',
      'consultar lançamentos',
      'efetivar',
      'lançamento',
      'fila',
      'recebimento',
    ],
  },
  {
    id: 'tres-momentos',
    categoria: 'envio-documentos',
    titulo: 'Receber, salvar a conferência e efetivar: três momentos diferentes',
    resumo:
      'Entenda a diferença entre o arquivo recebido na fila, a conferência salva e o lançamento efetivado.',
    oQueFaz:
      'Explica os três momentos do documento no Monitor: receber o arquivo, salvar a conferência e efetivar o lançamento são etapas diferentes — o dinheiro só entra no financeiro no último deles.',
    ondeEncontrar:
      'Monitor de Lançamentos, com os botões "Salvar conferência", "Efetivar na Movimentação Financeira" e "Consultar Lançamentos".',
    passos: [
      'Receber: o arquivo enviado pela equipe entra na fila do Monitor. O recebimento confirma que o arquivo entrou na fila — ainda não é um lançamento financeiro.',
      'Salvar a conferência: após revisar os campos, clique em "Salvar conferência" para guardar o que foi revisado.',
      'Efetivar: clique em "Efetivar na Movimentação Financeira" para criar o lançamento e confirme o resultado em "Consultar Lançamentos".',
    ],
    confirmacao:
      'O lançamento aparece em "Consultar Lançamentos". Até a efetivação, o documento segue na fila do Monitor sem mexer no saldo.',
    termos: [
      'comprovante',
      'efetivar',
      'conferência',
      'recebimento',
      'lançamento',
      'movimentação financeira',
      'consultar lançamentos',
      'salvar conferência',
      'estados',
    ],
    destaque: true,
  },
  {
    id: 'leitura-xml-situacao-fiscal',
    categoria: 'envio-documentos',
    titulo: 'Leitura de XML e situação fiscal',
    resumo: 'O que o sistema lê do XML, o que conferir e onde consultar a situação fiscal.',
    oQueFaz:
      'Lê automaticamente os XMLs recebidos por e-mail no Monitor, sugere os campos para conferência e orienta a consulta de autorização, cancelamento e situação fiscal nos portais oficiais.',
    ondeEncontrar:
      'Botão "Importar XML" no Monitor de Lançamentos; o aviso "Possível duplicado" e os eventos de cancelamento aparecem na conferência.',
    passos: [
      'Para XMLs recebidos por e-mail, use "Importar XML" no Monitor.',
      'A leitura automática atende NF-e (modelo 55), NFC-e (modelo 65) e CT-e (modelo 57).',
      'Confira os campos sugeridos e os dados disponíveis no arquivo, como chave, itens, parcelas e placa.',
      'Para fotos, PDFs, NFS-e e romaneios, use o original na conferência manual.',
      'Se aparecer "Possível duplicado", verifique se o documento já foi registrado.',
      'Se aparecer um evento de cancelamento, confira a chave e a situação no portal fiscal antes de registrar qualquer movimentação.',
      '"Lido do XML" confirma a extração.',
      'Para verificar autorização, cancelamento ou situação fiscal, consulte o portal oficial da NF-e, da NFC-e ou do CT-e, conforme o documento.',
      'Para NFS-e, consulte o emissor competente ou o Portal Nacional da NFS-e, conforme a emissão.',
    ],
    confirmacao:
      '"Lido do XML" confirma a extração dos dados. A autorização, o cancelamento e a situação fiscal são confirmados no portal oficial da NF-e, da NFC-e ou do CT-e — ou no Portal Nacional da NFS-e, para notas de serviço.',
    termos: [
      'XML',
      'importar XML',
      'lido do XML',
      'NF-e',
      'modelo 55',
      'NFC-e',
      'modelo 65',
      'CT-e',
      'modelo 57',
      'NFS-e',
      'portal nacional da nfs-e',
      'possível duplicado',
      'duplicado',
      'cancelamento',
      'evento de cancelamento',
      'situação fiscal',
      'portal fiscal',
      'SEFAZ',
      'chave',
      'itens',
      'parcelas',
      'placa',
      'romaneio',
      'autorização',
    ],
  },

  // ---------------- Backup e recuperação ----------------
  {
    id: 'backup-recuperacao',
    categoria: 'backup-recuperacao',
    titulo: 'Backup e recuperação',
    resumo: 'Criar uma cópia de segurança e restaurá-la quando necessário.',
    oQueFaz:
      'Cria uma cópia de segurança dos dados do MIDHAS e permite restaurá-la, inclusive em outro computador.',
    ondeEncontrar:
      'Menu "Arquivo → Backup → Fazer Backup" e menu "Arquivo → Backup → Restaurar Backup".',
    passos: [
      'Para criar uma cópia, vá a "Arquivo → Backup → Fazer Backup" e clique em "Fazer cópia agora".',
      'Confira a data em "Últimas cópias" e mantenha uma cópia fora do computador do escritório.',
      'Para recuperar, vá a "Arquivo → Backup → Restaurar Backup".',
      'Escolha o arquivo e informe o login e a senha do Dono que tinha acesso quando a cópia foi feita.',
      'Para backups antigos feitos com frase de recuperação, use "Cópia antiga".',
    ],
    confirmacao:
      'A cópia aparece com a data em "Últimas cópias". Após a restauração, os dados voltam ao estado em que estavam quando a cópia foi feita.',
    termos: [
      'backup',
      'cópia',
      'cópia de segurança',
      'restaurar',
      'restaurar backup',
      'recuperação',
      'fazer cópia agora',
      'fazer backup',
      'últimas cópias',
      'cópia antiga',
      'frase de recuperação',
      'dono',
      'senha',
    ],
  },
]

// Alias de compatibilidade com a página CentralAjuda (mesmas listas, nome longo).
export const AJUDA_CATEGORIAS = CATEGORIAS
export const AJUDA_ARTIGOS = ARTIGOS
export type AjudaArtigo = ArtigoAjuda

/** Busca simples por palavra(s): todas as palavras digitadas precisam aparecer no artigo. */
export function buscarArtigos(termo: string): ArtigoAjuda[] {
  const q = termo.trim().toLowerCase()
  if (!q) return []
  const palavras = q.split(/\s+/).filter(Boolean)
  return ARTIGOS.filter((artigo) => {
    const alvo = [
      artigo.categoria,
      artigo.titulo,
      artigo.resumo,
      artigo.oQueFaz,
      artigo.ondeEncontrar,
      ...artigo.passos,
      artigo.confirmacao,
      ...artigo.termos,
    ]
      .join(' ')
      .toLowerCase()
    return palavras.every((p) => alvo.includes(p))
  })
}
