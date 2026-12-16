/**
 * CONTEÚDO DA CENTRAL DE AJUDA (/ajuda) — MIDHAS Gestão
 *
 * FONTE: todo o conteúdo abaixo foi transcrito dos textos de interface que já
 * existem no próprio sistema (títulos de telas, textos de ajuda contextuais do
 * ScreenHelpContext, rótulos de botões e mensagens de confirmação registrados em
 * src/pages/* e src/components/Layout.tsx). NENHUM passo, menu ou botão foi
 * inventado. Nomes de menus e botões preservados exatamente como aparecem na
 * interface (ex.: "Importar Planilha", "Extratos e Conciliação",
 * "Enviar Comprovante (Campo)", "Gerar pacote para o contador").
 *
 * PENDÊNCIA REGISTRADA NA ENTREGA: o arquivo guia.md (upload "guia-38a96.md",
 * revisão bf86de6, ramo revisao/guia-ajuda) NÃO chegou anexado a esta execução
 * (o mecanismo de anexos retornou "No attachments found"). Enquanto o guia não
 * for reapresentado, esta página usa exclusivamente os textos do sistema em
 * produção nesta revisão — sem inventar passos.
 *
 * As 5 categorias pedidas (Primeiros passos; Extrato e conciliação; Importação
 * de planilhas; Envio e conferência de documentos; Backup e recuperação) foram
 * mantidas. "Backup e recuperação" NÃO tem artigo: o guia (única fonte
 * autorizada para esse tema) não está disponível e nenhuma instrução de backup
 * existe no código do sistema — entrar como pendência, não como artigo.
 */

export type AjudaArtigo = {
  id: string
  categoria: string
  titulo: string
  oQueFaz: string
  ondeEncontrar: string
  passos: string[]
  comoConfirmar: string
  termos: string[] // termos de busca (OFX, planilha, comprovante, XML…)
  destaque?: boolean
}

export type AjudaCategoria = {
  id: string
  nome: string
  descricao: string
}

export const AJUDA_CATEGORIAS: AjudaCategoria[] = [
  {
    id: 'primeiros-passos',
    nome: 'Primeiros passos',
    descricao: 'Ativar a conta, entrar no sistema e escolher a empresa para operar.',
  },
  {
    id: 'extrato-conciliacao',
    nome: 'Extrato e conciliação',
    descricao: 'Importar extratos OFX/CSV e conferir o fluxo guiado de conciliação bancária.',
  },
  {
    id: 'importacao-planilhas',
    nome: 'Importação de planilhas',
    descricao: 'Aproveitar planilhas Excel/CSV que a equipe já utiliza, em 3 passos guiados.',
  },
  {
    id: 'envio-documentos',
    nome: 'Envio e conferência de documentos',
    descricao:
      'Enviar comprovantes do campo, acompanhar a conferência no Monitor e efetivar lançamentos.',
  },
  {
    id: 'backup-recuperacao',
    nome: 'Backup e recuperação',
    descricao:
      'Artigos desta categoria dependem do guia de ajuda (revisão bf86de6), que não pôde ser consultado nesta entrega — ver pendências abaixo.',
  },
]

export const AJUDA_ARTIGOS: AjudaArtigo[] = [
  // ── PRIMEIROS PASSOS ────────────────────────────────────────────────────────
  {
    id: 'ativar-conta',
    categoria: 'primeiros-passos',
    titulo: 'Ativar conta e empresa (primeiro acesso)',
    oQueFaz:
      'Cria os vínculos operacionais e financeiros de uma nova empresa a partir de um convite, com regras de negócio de vínculos ativos e isolamento de permissões garantidos.',
    ondeEncontrar:
      'Tela de login, no link "Não tem conta ou recebeu um convite? Ativar conta agora" (rota /ativacao).',
    passos: [
      'Na tela de login, clique em "Ativar conta agora".',
      'Preencha os campos obrigatórios: "Razão Social / Nome da Empresa", "CNPJ da Empresa", "E-mail do Administrador" e "Criar Senha de Acesso" (mínimo 6 caracteres).',
      'Informe o "Código de Convite / Ativação" (formato MIDHAS-XXXX), se você tiver recebido um.',
      'Clique no botão "Concluir Ativação e Acessar".',
    ],
    comoConfirmar:
      'A tela exibe a confirmação "Conta e Vínculo Ativados!" e o botão "Ir para Escolha da Empresa" leva à seleção de empresa.',
    termos: ['ativação', 'convite', 'cnpj', 'primeiro acesso', 'senha', 'login', 'empresa'],
  },
  {
    id: 'entrar-sistema',
    categoria: 'primeiros-passos',
    titulo: 'Entrar no sistema (login)',
    oQueFaz:
      'Autentica seu acesso com e-mail corporativo para gerenciar suas empresas, com vínculos ativos autorizados.',
    ondeEncontrar: 'Página "Entrar no sistema" (rota /login).',
    passos: [
      'Informe o campo "E-mail corporativo" (obrigatório; informe um e-mail válido).',
      'Informe o campo "Senha de acesso" (obrigatório). Use o ícone "Exibir senha"/"Ocultar senha" se quiser conferir o que digitou.',
      'Perdeu a senha? Clique em "Esqueci minha senha": para redefinir, solicite ao administrador da sua empresa.',
      'Clique no botão "Entrar no MIDHAS".',
    ],
    comoConfirmar:
      'Você é levado à tela "Escolha a Empresa para Operar", que lista apenas as empresas com vínculo ativo da sua conta.',
    termos: ['login', 'senha', 'esqueci minha senha', 'acesso', 'e-mail'],
  },
  {
    id: 'escolher-empresa',
    categoria: 'primeiros-passos',
    titulo: 'Escolher a empresa para operar',
    oQueFaz:
      'Define com qual empresa você vai trabalhar: você acessa apenas as funções e dados autorizados para cada organização.',
    ondeEncontrar:
      'Tela "Escolha a Empresa para Operar" (após o login) e, a qualquer momento, pelo seletor "Empresas com Vínculo Ativo" no topo do sistema.',
    passos: [
      'No cartão da empresa desejada, confira CNPJ, cidade/UF e segmento.',
      'Clique em "Entrar nesta Empresa" — ou em "Continuar com Esta", se ela já estiver ativa no momento.',
      'Para trocar depois, use o seletor de empresa no cabeçalho (lista "Empresas com Vínculo Ativo").',
    ],
    comoConfirmar:
      'A mensagem "Empresa {nome} selecionada com sucesso!" aparece e a tela Início é aberta já com os dados da empresa escolhida.',
    termos: ['empresa', 'vínculo', 'trocar empresa', 'permissões'],
  },
  {
    id: 'tela-inicio',
    categoria: 'primeiros-passos',
    titulo: 'Início: o que precisa de ação hoje',
    oQueFaz:
      'Reúne em uma única tela o que precisa de ação hoje: documentos pendentes no Monitor, saúde financeira e próximas etapas de ordens de serviço e viagens.',
    ondeEncontrar: 'Menu "Visão Geral" → "Início" (rota /inicio).',
    passos: [
      'Acompanhe a faixa "Monitor de Lançamentos • Documentos do Campo": recebidos, em conferência e aguardando efetivação.',
      'Use "Abrir documento" ou "Concluir conferência" para avançar os comprovantes recebidos do campo.',
      'Nos cartões de "Extratos & Conciliação Guiada" e "Ordens de Serviço em Aberto", use os botões de ação de cada item.',
    ],
    comoConfirmar:
      'Cada ação leva direto à tela correspondente (por exemplo, "Ir para o Monitor" abre a fila de documentos do campo).',
    termos: ['início', 'pendências', 'hoje', 'ações'],
  },

  // ── EXTRATO E CONCILIAÇÃO ───────────────────────────────────────────────────
  {
    id: 'extratos-conciliacao',
    categoria: 'extrato-conciliacao',
    titulo: 'Extratos e Conciliação (fluxo guiado)',
    oQueFaz:
      'Fluxo guiado de correspondência entre lançamentos bancários e registros internos: você importa o extrato OFX/CSV e o sistema sugere as correspondências automáticas com 95%+ de confiança.',
    ondeEncontrar: 'Menu "Financeiro" → "Extratos e Conciliação" (rota /financeiro/extratos).',
    passos: [
      'Abra "Financeiro" → "Extratos e Conciliação".',
      'Importe o extrato bancário em formato OFX/CSV ou planilha própria da equipe.',
      'Confira as sugestões automáticas de correspondência e confirme cada linha.',
      'Repita até o extrato ficar 100% conciliado — o Fechamento Contábil audita isso.',
    ],
    comoConfirmar:
      'O cartão do extrato (ex.: "Itaú Maio/2025") passa a mostrar a conciliação finalizada; no Fechamento, o item "Extratos Bancários Conciliados" fica verde.',
    termos: ['OFX', 'CSV', 'extrato', 'conciliação', 'banco', 'conciliado'],
  },
  {
    id: 'fechamento-pacote',
    categoria: 'extrato-conciliacao',
    titulo: 'Fechamento Contábil: pacote para o contador',
    oQueFaz:
      'Audita se todos os extratos foram conciliados, movimentações conferidas e comprovantes do Monitor efetivados, para gerar o pacote fiscal e contábil fechado para a contabilidade.',
    ondeEncontrar: 'Menu "Controladoria & Campo" → "Fechamento Contábil" (rota /fechamento).',
    passos: [
      'Confira o checklist de prontidão (verde para OK, âmbar para pendências): "Extratos Bancários Conciliados", "Comprovantes do Monitor Efetivados", "Livro Caixa & Categorização Fiscal" e "Títulos em Atraso Identificados".',
      'Se houver itens pendentes, use o botão da Próxima Ação para resolvê-los (ex.: "Finalizar conciliação", "Conferir no Monitor").',
      'Clique em "Gerar pacote para o contador" para exportar arquivos OFX, XMLs e relatórios em lote.',
    ],
    comoConfirmar:
      'A confirmação "Pacote Contábil Gerado com Sucesso!" informa que arquivos OFX conciliados, SPED fiscal e relatórios analíticos foram compactados em ZIP.',
    termos: ['fechamento', 'contador', 'SPED', 'ZIP', 'pacote', 'checklist'],
  },

  // ── IMPORTAÇÃO DE PLANILHAS ─────────────────────────────────────────────────
  {
    id: 'importar-planilha',
    categoria: 'importacao-planilhas',
    titulo: 'Importar Planilha em 3 passos',
    oQueFaz:
      'Permite aproveitar planilhas Excel/CSV que a equipe já utiliza no dia a dia, sem necessidade de redigitar linhas. Linhas com valores inválidos são puladas automaticamente para que nada corrompa seu saldo bancário.',
    ondeEncontrar: 'Menu "Financeiro" → "Importar Planilha" (rota /financeiro/importar).',
    passos: [
      'Passo 1 (Upload): selecione ou arraste seu arquivo Excel ou CSV.',
      'Passo 2 (Mapeamento): associe as colunas da sua planilha aos campos do sistema (Data, Descrição, Categoria e Valor), com pré-visualização ao vivo.',
      'Passo 3 (Resumo): confira as linhas importadas com sucesso e as linhas puladas por inconsistência antes de consolidar no fluxo de caixa.',
    ],
    comoConfirmar:
      'O resumo do Passo 3 lista "linhas importadas" e "linhas puladas" com o motivo de cada descarte; nada entra no fluxo de caixa antes dessa conferência.',
    termos: ['planilha', 'importar', 'excel', 'csv', 'mapeamento', 'colunas', 'upload'],
  },

  // ── ENVIO E CONFERÊNCIA DE DOCUMENTOS ───────────────────────────────────────
  {
    id: 'enviar-comprovante',
    categoria: 'envio-documentos',
    titulo: 'Enviar Comprovante (3 toques, do campo)',
    oQueFaz:
      'Projetado especificamente para motoristas e operadores em campo enviarem recibos, tickets de pedágio e abastecimentos com o mínimo de toques. Para maior rapidez em trânsito, a empresa também aceita envio direto pelo WhatsApp Business credenciado.',
    ondeEncontrar:
      'Menu "Controladoria & Campo" → "Enviar Comprovante (Campo)" (rota /enviar-comprovante).',
    passos: [
      'Toque 1 (Empresa): selecione a empresa de destino nos cartões grandes.',
      'Toque 2 (Arquivo): escolha o "Tipo do Comprovante" (Cupom, Nota, CT-e, Romaneio ou Outro) e capture a foto pela câmera ou selecione o arquivo PDF. Use "Trocar empresa" se precisar corrigir o destino.',
      'Toque 3 (Confirmação): envie e aguarde a transmissão.',
    ],
    comoConfirmar:
      'A tela exibe "Seu comprovante foi transmitido com sucesso para a central de conferência da empresa".',
    termos: ['comprovante', 'envio', 'foto', 'cupom', 'CT-e', 'romaneio', 'whatsapp', 'campo'],
  },
  {
    id: 'meus-documentos',
    categoria: 'envio-documentos',
    titulo: 'Meus Documentos: acompanhar a conferência',
    oQueFaz:
      'Espaço do colaborador para verificar o status de conferência dos seus comprovantes, verificar motivos de rejeição e efetuar reenvios.',
    ondeEncontrar:
      'Menu "Controladoria & Campo" → "Meus Documentos (Campo)" (rota /meus-documentos).',
    passos: [
      'Abra "Meus Documentos (Campo)" e localize o comprovante na lista.',
      'Se ele estiver rejeitado, leia a tarja "Motivo da Rejeição pelo Escritório" (ex.: imagem cortada, valor ilegível).',
      'Clique no botão âmbar "Reenviar Comprovante" para submeter uma nova foto corrigida.',
    ],
    comoConfirmar:
      'O status volta para "Recebido" e o documento reaparece na fila de conferência do escritório.',
    termos: ['comprovante', 'rejeição', 'reenviar', 'status', 'documento'],
  },
  {
    id: 'monitor-conferencia',
    categoria: 'envio-documentos',
    titulo: 'Monitor de Lançamentos: conferir e efetivar (destaque)',
    oQueFaz:
      'Fila de conferência dos documentos enviados do campo. É aqui que os três momentos do comprovante acontecem, em etapas separadas.',
    ondeEncontrar: 'Menu "Visão Geral" → "Monitor de Lançamentos" (rota /monitor).',
    passos: [
      'Momento 1 — Receber o comprovante: o documento enviado pelo campo entra na fila com estado "Recebido". Nada financeiro aconteceu ainda.',
      'Momento 2 — Salvar a conferência: abra o documento, confira valor, emissor e dados e registre a conferência (estado "Em conferência"/"Aguardando efetivação"). A conferência salva ainda não lança nada no caixa.',
      'Momento 3 — Efetivar o lançamento: com a conferência concluída, use o botão âmbar "Efetivar em Movimentação Financeira", escolha a "Conta Bancária de Débito" e a "Categoria de Despesa" e confirme em "Confirmar e Efetivar Lançamento". Só aqui o valor entra na Movimentação Financeira.',
      'Se o documento estiver incorreto, use "Rejeitar Documento do Monitor" com o "Motivo da Rejeição" obrigatório — o colaborador recebe o motivo para reenviar.',
    ],
    comoConfirmar:
      'Na tela Início, os contadores de recebidos/em conferência/aguardando efetivação baixam; no Fechamento Contábil, o item "Comprovantes do Monitor Efetivados" fica verde.',
    termos: [
      'monitor',
      'conferência',
      'efetivar',
      'lançamento',
      'comprovante',
      'rejeitar',
      'destaque',
    ],
    destaque: true,
  },

  // ── DOCUMENTOS FISCAIS (XML / PORTAIS) ──────────────────────────────────────
  {
    id: 'xml-documentos-fiscais',
    categoria: 'envio-documentos',
    titulo: 'XML de documentos fiscais e consulta nos portais oficiais',
    oQueFaz:
      'Registra a política oficial do MIDHAS sobre leitura de XML e consulta de situação de documentos fiscais nos portais oficiais, com as palavras do guia de ajuda.',
    ondeEncontrar:
      'Orientação registrada no guia de ajuda do sistema (revisão bf86de6) e nas telas de documentos fiscais da versão distribuída.',
    passos: [
      'A leitura do XML tem alcance definido pelo guia de ajuda (revisão bf86de6) — não reescrevemos a política aqui sem o documento.',
      'A consulta de situação deve ser feita nos portais oficiais indicados no guia (ex.: consultores da Receita/Sefaz).',
    ],
    comoConfirmar:
      'Pendência de entrega: o guia.md (upload guia-38a96.md) não chegou anexado nesta execução, portanto a orientação exata do XML/portais NÃO foi publicada nesta página para não alterar a política. Ela entra na lista de pendências abaixo.',
    termos: ['XML', 'fiscal', 'nota', 'portal', 'situação', 'sefaz'],
  },
]

/** Busca simples por texto: título, conteúdo, "onde encontrar" e termos. */
export function buscarArtigos(termo: string): AjudaArtigo[] {
  const q = termo.trim().toLowerCase()
  if (!q) return []
  const palavras = q.split(/\s+/)
  return AJUDA_ARTIGOS.filter((a) => {
    const alvo = [
      a.titulo,
      a.oQueFaz,
      a.ondeEncontrar,
      a.comoConfirmar,
      a.categoria,
      a.termos.join(' '),
      a.passos.join(' '),
    ]
      .join(' ')
      .toLowerCase()
    return palavras.every((p) => alvo.includes(p))
  })
}
