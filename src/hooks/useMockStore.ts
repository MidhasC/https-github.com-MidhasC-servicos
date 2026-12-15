import { useSyncExternalStore, useMemo } from 'react'
import { mockStore } from '@/data/mockStore'

export function useMockStore() {
  const state = useSyncExternalStore(mockStore.subscribe, mockStore.getState, mockStore.getState)

  const activeCompany = useMemo(() => {
    return state.companies.find((c) => c.id === state.activeCompanyId) ?? state.companies[0]
  }, [state.companies, state.activeCompanyId])

  const pendingMonitorCount = useMemo(() => {
    return state.documents.filter(
      (d) => d.empresaId === state.activeCompanyId && d.estado === 'Recebido',
    ).length
  }, [state.documents, state.activeCompanyId])

  const monitorSummary = useMemo(() => {
    const docs = state.documents.filter((d) => d.empresaId === state.activeCompanyId)
    return {
      recebido: docs.filter((d) => d.estado === 'Recebido').length,
      emConferencia: docs.filter((d) => d.estado === 'Em conferência').length,
      aguardandoEfetivacao: docs.filter((d) => d.estado === 'Aguardando efetivação').length,
      efetivado: docs.filter((d) => d.estado === 'Efetivado').length,
      rejeitado: docs.filter((d) => d.estado === 'Rejeitado').length,
      duplicado: docs.filter((d) => d.estado === 'Duplicado').length,
      total: docs.length,
    }
  }, [state.documents, state.activeCompanyId])

  const financeiroSummary = useMemo(() => {
    const movs = state.movimentacoes.filter((m) => m.empresaId === state.activeCompanyId)
    const contas = state.contasPagarReceber.filter((c) => c.empresaId === state.activeCompanyId)

    const saldoTotal = activeCompany.contasBancarias.reduce((acc, c) => acc + c.saldo, 0)

    const aVencerPagar = contas
      .filter((c) => c.tipo === 'pagar' && (c.estado === 'Em aberto' || c.estado === 'Agendado'))
      .reduce((acc, c) => acc + c.valor, 0)

    const aVencerReceber = contas
      .filter((c) => c.tipo === 'receber' && (c.estado === 'Em aberto' || c.estado === 'Agendado'))
      .reduce((acc, c) => acc + c.valor, 0)

    const emAtrasoPagar = contas
      .filter((c) => c.tipo === 'pagar' && c.estado === 'Vencido')
      .reduce((acc, c) => acc + c.valor, 0)

    const emAtrasoReceber = contas
      .filter((c) => c.tipo === 'receber' && c.estado === 'Vencido')
      .reduce((acc, c) => acc + c.valor, 0)

    const emAtrasoCount = contas.filter((c) => c.estado === 'Vencido').length

    return {
      saldoTotal,
      aVencerPagar,
      aVencerReceber,
      emAtrasoPagar,
      emAtrasoReceber,
      emAtrasoCount,
      movimentacoesRecentes: movs.slice(0, 5),
    }
  }, [state.movimentacoes, state.contasPagarReceber, state.activeCompanyId, activeCompany])

  return {
    state,
    activeCompany,
    pendingMonitorCount,
    monitorSummary,
    financeiroSummary,
    store: mockStore,
  }
}
