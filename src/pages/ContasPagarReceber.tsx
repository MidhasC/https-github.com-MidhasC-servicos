import { useState, useMemo, useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { StatePill } from '@/components/common/StatePill'
import { NextAction } from '@/components/common/NextAction'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { toast } from 'sonner'
import { Receipt, Search, CheckCircle2, Clock, AlertCircle } from 'lucide-react'

interface ContasProps {
  tipo: 'pagar' | 'receber'
}

export default function ContasPagarReceberPage({ tipo }: ContasProps) {
  const isPagar = tipo === 'pagar'
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('todos')

  const title = isPagar ? 'Contas a Pagar' : 'Contas a Receber'

  useEffect(() => {
    document.title = `${title} | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: title,
      paraQueServe: isPagar
        ? 'Controle de títulos, duplicatas, boletos de rastreamento e compromissos com fornecedores.'
        : 'Controle de faturas de fretes, serviços prestados e recebíveis de clientes com acompanhamento de prazos.',
      comoUsar: [
        'Identifique contas Vencidas (em vermelho) ou Em aberto.',
        `Clique na Próxima Ação "${isPagar ? 'Marcar pago' : 'Baixar recebido'}" para liquidar a fatura.`,
      ],
    })
  }, [title, activeCompany, isPagar, setHelpInfo])

  const contas = useMemo(() => {
    return state.contasPagarReceber.filter((c) => {
      if (c.empresaId !== activeCompany.id) return false
      if (c.tipo !== tipo) return false
      if (statusFilter !== 'todos' && c.estado !== statusFilter) return false
      if (search.trim()) {
        const q = search.toLowerCase()
        return (
          c.descricao.toLowerCase().includes(q) ||
          c.entidade.toLowerCase().includes(q) ||
          c.categoria.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [state.contasPagarReceber, activeCompany.id, tipo, statusFilter, search])

  const handleBaixarConta = (id: string, descricao: string) => {
    store.marcarContaPagaRecebida(id)
    toast.success(
      isPagar
        ? `Conta "${descricao}" marcada como Paga!`
        : `Recebimento "${descricao}" baixado com sucesso!`,
    )
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              {title}
            </h1>
            <Badge
              variant="outline"
              className="text-xs font-semibold bg-primary/10 text-primary border-primary/25"
            >
              {contas.length} título(s)
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Acompanhamento de vencimentos e baixa de títulos
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-lg bg-card border border-border">
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Buscar por descrição ou ${isPagar ? 'fornecedor' : 'cliente'}…`}
            className="pl-9 text-xs h-9"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {['todos', 'Em aberto', 'Agendado', isPagar ? 'Pago' : 'Recebido', 'Vencido'].map(
            (status) => (
              <Button
                key={status}
                variant={statusFilter === status ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStatusFilter(status)}
                className={`text-xs h-9 ${
                  statusFilter === status
                    ? 'bg-[#0E7C7B] hover:bg-[#0C6766] text-white'
                    : 'text-muted-foreground'
                }`}
              >
                {status === 'todos' ? 'Todos' : status}
              </Button>
            ),
          )}
        </div>
      </div>

      {/* Table */}
      <Card className="border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs uppercase font-bold">Vencimento</TableHead>
                <TableHead className="text-xs uppercase font-bold">Descrição</TableHead>
                <TableHead className="text-xs uppercase font-bold">
                  {isPagar ? 'Fornecedor' : 'Cliente'}
                </TableHead>
                <TableHead className="text-xs uppercase font-bold">Categoria</TableHead>
                <TableHead className="text-xs uppercase font-bold text-center">Situação</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">Valor</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">
                  Próxima Ação
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contas.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-10 text-muted-foreground text-xs"
                  >
                    Nenhum título encontrado com os filtros selecionados.
                  </TableCell>
                </TableRow>
              ) : (
                contas.map((c) => {
                  const isConcluido = c.estado === 'Pago' || c.estado === 'Recebido'

                  return (
                    <TableRow key={c.id} className="hover:bg-muted/40 transition-colors">
                      <TableCell className="p-3 text-xs text-muted-foreground whitespace-nowrap font-medium">
                        {formatDateBR(c.vencimento)}
                      </TableCell>
                      <TableCell className="p-3">
                        <div className="font-semibold text-xs text-foreground">{c.descricao}</div>
                      </TableCell>
                      <TableCell className="p-3 text-xs text-muted-foreground">
                        {c.entidade}
                      </TableCell>
                      <TableCell className="p-3 text-xs text-muted-foreground whitespace-nowrap">
                        {c.categoria}
                      </TableCell>
                      <TableCell className="p-3 text-center">
                        <StatePill state={c.estado} size="sm" />
                      </TableCell>
                      <TableCell className="p-3 text-right text-xs font-bold tnum whitespace-nowrap">
                        {formatCurrency(c.valor)}
                      </TableCell>
                      <TableCell className="p-3 text-right whitespace-nowrap">
                        {!isConcluido ? (
                          <NextAction
                            label={isPagar ? 'Marcar pago' : 'Baixar recebido'}
                            variant={c.estado === 'Vencido' ? 'amber' : 'primary'}
                            size="sm"
                            onClick={() => handleBaixarConta(c.id, c.descricao)}
                          />
                        ) : (
                          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {isPagar ? 'Pago' : 'Recebido'}
                          </span>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
