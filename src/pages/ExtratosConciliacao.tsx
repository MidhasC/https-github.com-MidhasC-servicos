import { useState, useEffect, useMemo } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { StatePill } from '@/components/common/StatePill'
import { NextAction } from '@/components/common/NextAction'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { toast } from 'sonner'
import {
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Upload,
  FileCheck2,
  ArrowRight,
  Sparkles,
  Link2,
} from 'lucide-react'

export default function ExtratosConciliacao() {
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const extratos = store.getExtratos(activeCompany.id)
  const [selectedExtratoId, setSelectedExtratoId] = useState<string>(extratos[0]?.id || 'ext-1')

  const activeExtrato = extratos.find((e) => e.id === selectedExtratoId) || extratos[0]
  const linhas = store.getExtratoLinhas(activeExtrato?.id || '')

  useEffect(() => {
    document.title = `Extratos & Conciliação | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Extratos Bancários e Conciliação Guiada',
      paraQueServe:
        'O fluxo mais sensível do financeiro: compara as linhas do extrato real importado com os lançamentos do sistema. As correspondências sugeridas aparecem com destaque e alto índice de confiança.',
      comoUsar: [
        'Confira as linhas pendentes com "sugestão de correspondência".',
        'Clique em "Confirmar correspondência" para vincular o movimento.',
        'Se o valor ou descrição não conferirem, clique em "Marcar Divergente" (o item fica em âmbar para conferência manual).',
        'Acompanhe a barra de progresso "X de Y conciliados". Ao zerar as pendências, clique em "Efetivar conciliação" para fechar o lote.',
      ],
      dicaImportante:
        'Extratos bancários aceitam arquivos OFX/CSV e planilhas próprias que a equipe já utiliza.',
    })
  }, [activeCompany, setHelpInfo])

  const linhasConciliadasCount = linhas.filter((l) => l.estadoConciliacao === 'conciliado').length
  const totalLinhasCount = linhas.length
  const progressoPercent =
    totalLinhasCount > 0 ? (linhasConciliadasCount / totalLinhasCount) * 100 : 0
  const isTotalmenteConciliado = totalLinhasCount > 0 && linhasConciliadasCount === totalLinhasCount

  const handleConfirmar = (linhaId: string, sugestaoDesc?: string) => {
    store.confirmarLinhaConciliacao(linhaId)
    toast.success('Correspondência confirmada com sucesso!', {
      description: sugestaoDesc ? `Vinculado a: ${sugestaoDesc}` : undefined,
    })
  }

  const handleDivergente = (linhaId: string) => {
    store.marcarLinhaDivergente(linhaId)
    toast.warning('Linha sinalizada como Divergente', {
      description: 'Lançamento requer conferência manual ou inclusão no contas a pagar.',
    })
  }

  const handleEfetivarConciliacaoTotal = () => {
    if (!activeExtrato) return
    store.efetivarConciliacaoTotal(activeExtrato.id)
    toast.success('Conciliação do extrato efetivada com 100% de sucesso!', {
      description: 'Todas as movimentações foram validadas e consolidadas no saldo.',
    })
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Extratos & Conciliação Guiada
            </h1>
            <Badge className="bg-[#E8940A] text-white text-xs">Fluxo Sensível</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Sugestões automáticas de correspondência e tratamento de
            divergentes
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              toast.info('Selecione um arquivo OFX ou CSV bancário para importar novo lote.')
            }
            className="text-xs border-primary/30 text-primary"
          >
            <Upload className="w-3.5 h-3.5 mr-1.5" />
            Importar Novo Extrato OFX/CSV
          </Button>
        </div>
      </div>

      {/* Select Extrato Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {extratos.map((ext) => {
          const isSelected = ext.id === activeExtrato?.id
          return (
            <button
              key={ext.id}
              type="button"
              onClick={() => setSelectedExtratoId(ext.id)}
              className={`p-3 rounded-lg border text-left transition-all min-w-[260px] flex-1 ${
                isSelected
                  ? 'bg-card border-primary ring-2 ring-primary/20 shadow-subtle'
                  : 'bg-muted/40 border-border hover:bg-card'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs text-foreground truncate">
                  {ext.banco.split('Ag')[0]}
                </span>
                <StatePill state={ext.estado} size="sm" />
              </div>
              <div className="text-[11px] text-muted-foreground">{ext.nomeArquivo}</div>
              <div className="text-[10px] text-muted-foreground/80 mt-1 flex justify-between">
                <span>Período: {ext.periodo}</span>
                <span className="font-semibold text-primary">
                  {ext.linhasConciliadas} / {ext.totalLinhas} conc.
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* PROGRESS TRACKER BAR */}
      {activeExtrato && (
        <Card className="border-border bg-card p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-foreground">
                  Progresso de Conciliação: {linhasConciliadasCount} de {totalLinhasCount} linhas
                  conciliadas
                </h3>
                {isTotalmenteConciliado ? (
                  <Badge className="bg-[#1E9E6A] text-white text-[10px]">100% Conciliado</Badge>
                ) : (
                  <Badge variant="outline" className="text-[10px] text-amber-600 border-amber-300">
                    {totalLinhasCount - linhasConciliadasCount} pendente(s)
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Arquivo:{' '}
                <span className="font-medium text-foreground">{activeExtrato.nomeArquivo}</span> •
                Banco: {activeExtrato.banco}
              </p>
            </div>

            <div>
              <Button
                size="sm"
                onClick={handleEfetivarConciliacaoTotal}
                disabled={isTotalmenteConciliado}
                className="text-xs font-bold bg-[#E8940A] hover:bg-[#D68404] text-white shadow-sm"
              >
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                Efetivar Conciliação
              </Button>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Taxa de resolução</span>
              <span className="font-bold text-foreground tnum">
                {Math.round(progressoPercent)}%
              </span>
            </div>
            <Progress value={progressoPercent} className="h-2.5 bg-muted" />
          </div>
        </Card>
      )}

      {/* RECONCILIATION LINES LIST */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
          Linhas do Extrato Importado
        </h3>

        <div className="space-y-2.5">
          {linhas.map((linha) => {
            const isConciliado = linha.estadoConciliacao === 'conciliado'
            const isDivergente = linha.estadoConciliacao === 'divergente'
            const isPendente = linha.estadoConciliacao === 'pendente'

            return (
              <Card
                key={linha.id}
                className={`border transition-all ${
                  isConciliado
                    ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/10'
                    : isDivergente
                      ? 'border-amber-300 dark:border-amber-900/50 bg-amber-50/20 dark:bg-amber-950/10'
                      : 'border-border bg-card'
                }`}
              >
                <CardContent className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left: Statement Line Details */}
                  <div className="space-y-1 min-w-[280px]">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {formatDateBR(linha.data)}
                      </span>
                      <StatePill state={linha.estadoConciliacao} size="sm" />
                      <Badge
                        variant="outline"
                        className={`text-[10px] uppercase font-bold ${
                          linha.tipo === 'credito'
                            ? 'text-emerald-600 border-emerald-300'
                            : 'text-rose-600 border-rose-300'
                        }`}
                      >
                        {linha.tipo === 'credito' ? 'Crédito (+)' : 'Débito (-)'}
                      </Badge>
                    </div>

                    <div className="text-sm font-bold text-foreground">{linha.descricao}</div>

                    <div
                      className={`text-sm font-black tnum ${
                        linha.tipo === 'credito'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {linha.tipo === 'credito' ? '+' : '-'} {formatCurrency(linha.valor)}
                    </div>
                  </div>

                  {/* Middle: Sugestão de Correspondência */}
                  <div className="flex-1 p-3 rounded-lg bg-muted/60 border border-border space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wide flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                        Sugestão de Correspondência
                      </span>
                      {linha.sugestaoConfianca && (
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                            linha.sugestaoConfianca > 80
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {linha.sugestaoConfianca}% de confiança
                        </span>
                      )}
                    </div>

                    <p className="font-semibold text-foreground">
                      {linha.sugestaoDescricao || 'Nenhum lançamento similar detectado.'}
                    </p>

                    {isDivergente && (
                      <p className="text-[11px] text-[#B87103] font-medium flex items-center gap-1 pt-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        Linha marcada como Divergente. Corresponda manualmente ou crie um
                        lançamento.
                      </p>
                    )}
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 shrink-0 self-end lg:self-center">
                    {isPendente && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDivergente(linha.id)}
                          className="text-xs text-amber-600 border-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/20"
                        >
                          Marcar Divergente
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleConfirmar(linha.id, linha.sugestaoDescricao)}
                          className="text-xs font-semibold bg-[#1E9E6A] hover:bg-[#188257] text-white"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                          Confirmar
                        </Button>
                      </>
                    )}

                    {isDivergente && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleConfirmar(linha.id, 'Correspondido manualmente')}
                          className="text-xs font-semibold text-primary border-primary/30"
                        >
                          Corresponder manualmente
                        </Button>
                      </>
                    )}

                    {isConciliado && (
                      <div className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1.5 bg-emerald-100/60 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full border border-emerald-300/40">
                        <CheckCircle2 className="w-4 h-4" />
                        Conciliado
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
