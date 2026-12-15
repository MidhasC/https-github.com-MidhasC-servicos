import type {
  Company,
  MonitorDocument,
  MovimentacaoFinanceira,
  ContaPagarReceber,
  BankStatement,
  BankStatementLine,
  Recorrencia,
  OrdemServico,
  Viagem,
  CadastroEntidade,
  ItemServico,
  Orcamento,
  Pedido,
  Contrato,
  Frete,
  DocumentState,
} from '@/types'
import {
  INITIAL_COMPANIES,
  INITIAL_DOCUMENTS,
  INITIAL_MOVIMENTACOES,
  INITIAL_CONTAS_PAGAR_RECEBER,
  INITIAL_EXTRATOS,
  INITIAL_EXTRATO_LINHAS,
  INITIAL_RECORRENCIAS,
  INITIAL_ORDENS_SERVICO,
  INITIAL_VIAGENS,
  INITIAL_CADASTROS,
  INITIAL_ITENS_SERVICOS,
  INITIAL_ORCAMENTOS,
  INITIAL_PEDIDOS,
  INITIAL_CONTRATOS,
  INITIAL_FRETES,
} from './mockData'

const STORAGE_KEY = 'midhas_gestao_state_v1'

interface MidhasState {
  companies: Company[]
  activeCompanyId: string
  currentUser: {
    nome: string
    email: string
    perfil: string
    avatarUrl: string
  }
  documents: MonitorDocument[]
  movimentacoes: MovimentacaoFinanceira[]
  contasPagarReceber: ContaPagarReceber[]
  extratos: BankStatement[]
  extratoLinhas: BankStatementLine[]
  recorrencias: Recorrencia[]
  ordensServico: OrdemServico[]
  viagens: Viagem[]
  cadastros: CadastroEntidade[]
  itensServicos: ItemServico[]
  orcamentos: Orcamento[]
  pedidos: Pedido[]
  contratos: Contrato[]
  fretes: Frete[]
}

function loadInitialState(): MidhasState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && parsed.companies && parsed.documents) {
        return parsed
      }
    }
  } catch (e) {
    console.error('Failed to parse saved state:', e)
  }

  return {
    companies: INITIAL_COMPANIES,
    activeCompanyId: 'emp-1',
    currentUser: {
      nome: 'Rodrigo Medeiros',
      email: 'rodrigo.medeiros@midhas.com.br',
      perfil: 'Diretor de Operações e Finanças',
      avatarUrl: 'https://img.usecurling.com/ppl/medium?gender=male&seed=44',
    },
    documents: INITIAL_DOCUMENTS,
    movimentacoes: INITIAL_MOVIMENTACOES,
    contasPagarReceber: INITIAL_CONTAS_PAGAR_RECEBER,
    extratos: INITIAL_EXTRATOS,
    extratoLinhas: INITIAL_EXTRATO_LINHAS,
    recorrencias: INITIAL_RECORRENCIAS,
    ordensServico: INITIAL_ORDENS_SERVICO,
    viagens: INITIAL_VIAGENS,
    cadastros: INITIAL_CADASTROS,
    itensServicos: INITIAL_ITENS_SERVICOS,
    orcamentos: INITIAL_ORCAMENTOS,
    pedidos: INITIAL_PEDIDOS,
    contratos: INITIAL_CONTRATOS,
    fretes: INITIAL_FRETES,
  }
}

let currentState: MidhasState = loadInitialState()
const listeners = new Set<() => void>()

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState))
  } catch (e) {
    console.error('Failed to save state to localStorage:', e)
  }
  listeners.forEach((listener) => listener())
}

export const mockStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },

  getState(): MidhasState {
    return currentState
  },

  getActiveCompany(): Company {
    const comp = currentState.companies.find((c) => c.id === currentState.activeCompanyId)
    return comp ?? currentState.companies[0]
  },

  setActiveCompany(companyId: string) {
    if (currentState.companies.some((c) => c.id === companyId)) {
      currentState = { ...currentState, activeCompanyId: companyId }
      persistState()
    }
  },

  // Monitor Documents
  getDocuments(companyId?: string): MonitorDocument[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.documents.filter((d) => d.empresaId === target)
  },

  getDocumentById(id: string): MonitorDocument | undefined {
    return currentState.documents.find((d) => d.id === id)
  },

  updateDocumentCheck(
    docId: string,
    checkKey: keyof NonNullable<MonitorDocument['conferido']>,
    checked: boolean,
  ) {
    currentState = {
      ...currentState,
      documents: currentState.documents.map((d) => {
        if (d.id !== docId) return d
        const conferido = {
          emissor: false,
          valor: false,
          data: false,
          categoria: false,
          empresaDestino: false,
          ...d.conferido,
          [checkKey]: checked,
        }
        // If some checks pass, advance state to 'Em conferência' if was 'Recebido'
        let novoEstado: DocumentState = d.estado
        if (novoEstado === 'Recebido') {
          novoEstado = 'Em conferência'
        }
        // If all 5 pass, advance to 'Aguardando efetivação'
        const allPass = Object.values(conferido).every(Boolean)
        if (allPass && (d.estado === 'Recebido' || d.estado === 'Em conferência')) {
          novoEstado = 'Aguardando efetivação'
        }
        return { ...d, conferido, estado: novoEstado }
      }),
    }
    persistState()
  },

  updateDocumentState(docId: string, estado: DocumentState, motivoRejeicao?: string) {
    currentState = {
      ...currentState,
      documents: currentState.documents.map((d) => {
        if (d.id !== docId) return d
        return {
          ...d,
          estado,
          motivoRejeicao: estado === 'Rejeitado' ? motivoRejeicao : undefined,
        }
      }),
    }
    persistState()
  },

  efetivarDocumento(
    docId: string,
    contaId: string,
    contaNome: string,
    categoria: string,
    descricao?: string,
  ): MovimentacaoFinanceira | undefined {
    const doc = currentState.documents.find((d) => d.id === docId)
    if (!doc) return undefined

    const movId = `mov-${Date.now()}`
    const novoMovimento: MovimentacaoFinanceira = {
      id: movId,
      empresaId: doc.empresaId,
      data: doc.dataRecebimento,
      descricao: descricao || `${doc.tipo} ${doc.numero} - ${doc.emissor || doc.remetente}`,
      categoria: categoria || doc.categoriaSugerida || 'Despesas Diversas',
      contaId,
      contaNome,
      tipo: 'despesa',
      valor: doc.valor || 0,
      documentoRef: doc.id,
      origem: 'Monitor',
    }

    currentState = {
      ...currentState,
      documents: currentState.documents.map((d) => {
        if (d.id !== docId) return d
        return {
          ...d,
          estado: 'Efetivado',
          lancamentoId: movId,
        }
      }),
      movimentacoes: [novoMovimento, ...currentState.movimentacoes],
    }
    persistState()
    return novoMovimento
  },

  rejeitarDocumento(docId: string, motivo: string) {
    currentState = {
      ...currentState,
      documents: currentState.documents.map((d) => {
        if (d.id !== docId) return d
        return {
          ...d,
          estado: 'Rejeitado',
          motivoRejeicao: motivo,
        }
      }),
    }
    persistState()
  },

  addDocumentFromMobile(payload: {
    empresaId: string
    tipo: MonitorDocument['tipo']
    arquivoNome: string
    arquivoUrl: string
    remetente: string
    valor?: number
    emissor?: string
    observacoes?: string
  }): MonitorDocument {
    const comp = currentState.companies.find((c) => c.id === payload.empresaId)
    const newDoc: MonitorDocument = {
      id: `doc-${Date.now()}`,
      numero: `ENV-${Math.floor(1000 + Math.random() * 9000)}`,
      tipo: payload.tipo,
      empresaId: payload.empresaId,
      empresaNome: comp?.nome || 'MIDHAS',
      remetente: payload.remetente || currentState.currentUser.nome,
      dataRecebimento: new Date().toISOString().split('T')[0],
      horaRecebimento: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      valor: payload.valor,
      estado: 'Recebido',
      arquivoNome: payload.arquivoNome,
      arquivoUrl: payload.arquivoUrl,
      emissor: payload.emissor,
      categoriaSugerida: 'Combustíveis e Lubrificantes',
      conferido: {
        emissor: false,
        valor: false,
        data: false,
        categoria: false,
        empresaDestino: false,
      },
      observacoes: payload.observacoes,
    }

    currentState = {
      ...currentState,
      documents: [newDoc, ...currentState.documents],
    }
    persistState()
    return newDoc
  },

  reenviarDocumento(docId: string): MonitorDocument | undefined {
    const doc = currentState.documents.find((d) => d.id === docId)
    if (!doc) return undefined
    const updated: MonitorDocument = {
      ...doc,
      estado: 'Recebido',
      motivoRejeicao: undefined,
      dataRecebimento: new Date().toISOString().split('T')[0],
      horaRecebimento: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    }
    currentState = {
      ...currentState,
      documents: currentState.documents.map((d) => (d.id === docId ? updated : d)),
    }
    persistState()
    return updated
  },

  // Financeiro
  getMovimentacoes(companyId?: string): MovimentacaoFinanceira[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.movimentacoes.filter((m) => m.empresaId === target)
  },

  addMovimentacao(mov: Omit<MovimentacaoFinanceira, 'id'>): MovimentacaoFinanceira {
    const novo: MovimentacaoFinanceira = {
      ...mov,
      id: `mov-${Date.now()}`,
    }
    currentState = {
      ...currentState,
      movimentacoes: [novo, ...currentState.movimentacoes],
    }
    persistState()
    return novo
  },

  getContasPagarReceber(companyId?: string): ContaPagarReceber[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.contasPagarReceber.filter((c) => c.empresaId === target)
  },

  marcarContaPagaRecebida(id: string) {
    currentState = {
      ...currentState,
      contasPagarReceber: currentState.contasPagarReceber.map((c) => {
        if (c.id !== id) return c
        return {
          ...c,
          estado: c.tipo === 'pagar' ? 'Pago' : 'Recebido',
        }
      }),
    }
    persistState()
  },

  // Extratos e Conciliação
  getExtratos(companyId?: string): BankStatement[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.extratos.filter((e) => e.empresaId === target)
  },

  getExtratoLinhas(extratoId: string): BankStatementLine[] {
    return currentState.extratoLinhas.filter((l) => l.extratoId === extratoId)
  },

  confirmarLinhaConciliacao(linhaId: string, movimentoId?: string) {
    currentState = {
      ...currentState,
      extratoLinhas: currentState.extratoLinhas.map((l) => {
        if (l.id !== linhaId) return l
        return {
          ...l,
          estadoConciliacao: 'conciliado',
          movimentoConciliadoId: movimentoId || l.sugestaoMovimentoId || 'mov-auto',
        }
      }),
    }
    // update parent statement count
    const targetLine = currentState.extratoLinhas.find((l) => l.id === linhaId)
    if (targetLine) {
      const allLines = currentState.extratoLinhas.filter(
        (l) => l.extratoId === targetLine.extratoId,
      )
      const conciliadas = allLines.filter((l) => l.estadoConciliacao === 'conciliado').length
      currentState = {
        ...currentState,
        extratos: currentState.extratos.map((e) => {
          if (e.id !== targetLine.extratoId) return e
          return {
            ...e,
            linhasConciliadas: conciliadas,
            estado: conciliadas === e.totalLinhas ? 'Conciliado' : 'Em conciliação',
          }
        }),
      }
    }
    persistState()
  },

  marcarLinhaDivergente(linhaId: string) {
    currentState = {
      ...currentState,
      extratoLinhas: currentState.extratoLinhas.map((l) => {
        if (l.id !== linhaId) return l
        return {
          ...l,
          estadoConciliacao: 'divergente',
        }
      }),
    }
    persistState()
  },

  efetivarConciliacaoTotal(extratoId: string) {
    currentState = {
      ...currentState,
      extratoLinhas: currentState.extratoLinhas.map((l) => {
        if (l.extratoId !== extratoId) return l
        return {
          ...l,
          estadoConciliacao: 'conciliado',
        }
      }),
      extratos: currentState.extratos.map((e) => {
        if (e.id !== extratoId) return e
        return {
          ...e,
          linhasConciliadas: e.totalLinhas,
          estado: 'Conciliado',
        }
      }),
    }
    persistState()
  },

  // Recorrências
  getRecorrencias(companyId?: string): Recorrencia[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.recorrencias.filter((r) => r.empresaId === target)
  },

  gerarProximaRecorrencia(recId: string): MovimentacaoFinanceira | undefined {
    const rec = currentState.recorrencias.find((r) => r.id === recId)
    if (!rec) return undefined
    const activeCompany = this.getActiveCompany()
    const conta = activeCompany.contasBancarias[0]
    const novoMov: MovimentacaoFinanceira = {
      id: `mov-${Date.now()}`,
      empresaId: rec.empresaId,
      data: rec.proximaData,
      descricao: `Recorrente: ${rec.descricao}`,
      categoria: rec.categoria,
      contaId: conta?.id || 'cc-1',
      contaNome: conta?.banco || 'Conta Principal',
      tipo: rec.tipo,
      valor: rec.valor,
      origem: 'Recorrência',
    }
    currentState = {
      ...currentState,
      movimentacoes: [novoMov, ...currentState.movimentacoes],
    }
    persistState()
    return novoMov
  },

  // Ordens de Serviço
  getOrdensServico(companyId?: string): OrdemServico[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.ordensServico.filter((o) => o.empresaId === target)
  },

  getOrdemServicoById(id: string): OrdemServico | undefined {
    return currentState.ordensServico.find((o) => o.id === id)
  },

  updateOrdemServicoState(id: string, estado: OrdemServico['estado']) {
    currentState = {
      ...currentState,
      ordensServico: currentState.ordensServico.map((o) => {
        if (o.id !== id) return o
        return { ...o, estado }
      }),
    }
    persistState()
  },

  addOrdemServicoFoto(id: string, fotoUrl: string) {
    currentState = {
      ...currentState,
      ordensServico: currentState.ordensServico.map((o) => {
        if (o.id !== id) return o
        return {
          ...o,
          fotosAnexas: [...(o.fotosAnexas || []), fotoUrl],
        }
      }),
    }
    persistState()
  },

  // Viagens
  getViagens(companyId?: string): Viagem[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.viagens.filter((v) => v.empresaId === target)
  },

  updateViagemState(id: string, estado: Viagem['estado']) {
    currentState = {
      ...currentState,
      viagens: currentState.viagens.map((v) => {
        if (v.id !== id) return v
        return { ...v, estado }
      }),
    }
    persistState()
  },

  // Importar Planilha
  importarLinhasPlanilha(
    linhas: {
      data: string
      descricao: string
      categoria: string
      valor: number
      tipo: 'receita' | 'despesa'
    }[],
    contaId: string,
    contaNome: string,
  ) {
    const novosMovs: MovimentacaoFinanceira[] = linhas.map((l, index) => ({
      id: `mov-plan-${Date.now()}-${index}`,
      empresaId: currentState.activeCompanyId,
      data: l.data,
      descricao: l.descricao,
      categoria: l.categoria,
      contaId,
      contaNome,
      tipo: l.tipo,
      valor: l.valor,
      origem: 'Planilha',
    }))

    currentState = {
      ...currentState,
      movimentacoes: [...novosMovs, ...currentState.movimentacoes],
    }
    persistState()
    return novosMovs.length
  },

  // Operação submodules
  getCadastros(companyId?: string): CadastroEntidade[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.cadastros.filter((c) => c.empresaId === target)
  },

  addCadastro(item: Omit<CadastroEntidade, 'id'>) {
    const novo: CadastroEntidade = { ...item, id: `cad-${Date.now()}` }
    currentState = { ...currentState, cadastros: [novo, ...currentState.cadastros] }
    persistState()
    return novo
  },

  getItensServicos(companyId?: string): ItemServico[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.itensServicos.filter((i) => i.empresaId === target)
  },

  addItemServico(item: Omit<ItemServico, 'id'>) {
    const novo: ItemServico = { ...item, id: `it-${Date.now()}` }
    currentState = { ...currentState, itensServicos: [novo, ...currentState.itensServicos] }
    persistState()
    return novo
  },

  getOrcamentos(companyId?: string): Orcamento[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.orcamentos.filter((o) => o.empresaId === target)
  },

  updateOrcamentoEstado(id: string, estado: Orcamento['estado']) {
    currentState = {
      ...currentState,
      orcamentos: currentState.orcamentos.map((o) => (o.id === id ? { ...o, estado } : o)),
    }
    persistState()
  },

  getPedidos(companyId?: string): Pedido[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.pedidos.filter((p) => p.empresaId === target)
  },

  getContratos(companyId?: string): Contrato[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.contratos.filter((c) => c.empresaId === target)
  },

  getFretes(companyId?: string): Frete[] {
    const target = companyId ?? currentState.activeCompanyId
    return currentState.fretes.filter((f) => f.empresaId === target)
  },

  // Reset to initial
  resetToDefaults() {
    localStorage.removeItem(STORAGE_KEY)
    currentState = loadInitialState()
    persistState()
  },
}
