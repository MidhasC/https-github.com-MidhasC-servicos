import { useState, useEffect } from 'react'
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
import {
  MapPin,
  Truck,
  Plus,
  Search,
  CheckCircle2,
  Play,
  FileText,
  DollarSign,
  Printer,
} from 'lucide-react'
import type { Viagem, ViagemState } from '@/types'

export default function Viagens() {
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('todos')

  const viagens = store.getViagens(activeCompany.id)

  useEffect(() => {
    document.title = `Viagens & Frota | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Controle Operacional de Viagens & Despesas',
      paraQueServe:
        'Planejamento de rotas, alocação de cavalo/carreta e motorista, controle de adiantamentos e prestação de contas de despesas comprovadas.',
      comoUsar: [
        'Acompanhe viagens "Planejada", "Em trânsito" e "Concluída".',
        'Use a Próxima Ação para iniciar ou concluir a rota.',
        'O saldo da conta corrente do motorista é calculado automaticamente entre adiantamento e comprovantes enviados.',
      ],
    })
  }, [activeCompany, setHelpInfo])

  const filtered = viagens.filter((v) => {
    if (statusFilter !== 'todos' && v.estado !== statusFilter) return false
    if (search.trim()) {
      const q = search.toLowerCase()
      return (
        v.codigo.toLowerCase().includes(q) ||
        v.motoristaNome.toLowerCase().includes(q) ||
        v.veiculoPlaca.toLowerCase().includes(q) ||
        v.origem.toLowerCase().includes(q) ||
        v.destino.toLowerCase().includes(q)
      )
    }
    return true
  })

  const handleAdvanceViagem = (v: Viagem) => {
    let next: ViagemState = v.estado
    if (v.estado === 'Planejada') next = 'Em trânsito'
    else if (v.estado === 'Em trânsito') next = 'Concluída'

    store.updateViagemState(v.id, next)
    toast.success(`Viagem ${v.codigo} atualizada para: ${next}!`)
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Viagens & Despesas de Frota
            </h1>
            <Badge
              variant="outline"
              className="text-xs font-semibold bg-primary/10 text-primary border-primary/25"
            >
              {filtered.length} viagem(ns)
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Rastreamento de rota, adiantamentos e prestação de contas do
            motorista
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => toast.info('Planejamento de nova viagem')}
            className="text-xs font-semibold bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Nova Viagem
          </Button>
        </div>
      </div>

      {/* Filter */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-lg bg-card border border-border">
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por código, motorista, placa, origem ou destino…"
            className="pl-9 text-xs h-9"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {['todos', 'Planejada', 'Em trânsito', 'Concluída'].map((st) => (
            <Button
              key={st}
              variant={statusFilter === st ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(st)}
              className={`text-xs h-9 ${
                statusFilter === st
                  ? 'bg-[#0E7C7B] hover:bg-[#0C6766] text-white'
                  : 'text-muted-foreground'
              }`}
            >
              {st}
            </Button>
          ))}
        </div>
      </div>

      {/* Table */}
      <Card className="border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs uppercase font-bold">Código</TableHead>
                <TableHead className="text-xs uppercase font-bold">
                  Rota (Origem → Destino)
                </TableHead>
                <TableHead className="text-xs uppercase font-bold">Motorista / Placa</TableHead>
                <TableHead className="text-xs uppercase font-bold">Período Previsto</TableHead>
                <TableHead className="text-xs uppercase font-bold text-center">Situação</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">
                  Adiantamento
                </TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">
                  Despesas Comprov.
                </TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">
                  Próxima Ação
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((vg) => {
                const isConcluida = vg.estado === 'Concluída'
                return (
                  <TableRow key={vg.id} className="hover:bg-muted/40 transition-colors">
                    <TableCell className="p-3 font-mono font-bold text-xs text-primary">
                      {vg.codigo}
                    </TableCell>
                    <TableCell className="p-3">
                      <div className="font-semibold text-xs text-foreground">
                        {vg.origem} → {vg.destino}
                      </div>
                      {vg.cteRomaneioNumero && (
                        <div className="text-[11px] text-muted-foreground">
                          {vg.cteRomaneioNumero}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="p-3 text-xs">
                      <div className="font-medium text-foreground">{vg.motoristaNome}</div>
                      <div className="text-[11px] text-muted-foreground">
                        Placa: {vg.veiculoPlaca}
                      </div>
                    </TableCell>
                    <TableCell className="p-3 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDateBR(vg.dataSaida)} a {formatDateBR(vg.dataChegadaPrevista)}
                    </TableCell>
                    <TableCell className="p-3 text-center">
                      <StatePill state={vg.estado} size="sm" />
                    </TableCell>
                    <TableCell className="p-3 text-right text-xs font-semibold tnum">
                      {formatCurrency(vg.adiantamento)}
                    </TableCell>
                    <TableCell className="p-3 text-right text-xs font-bold text-emerald-600 dark:text-emerald-400 tnum">
                      {formatCurrency(vg.despesasComprovadas)}
                    </TableCell>
                    <TableCell className="p-3 text-right whitespace-nowrap">
                      {!isConcluida ? (
                        <NextAction
                          label={vg.estado === 'Planejada' ? 'Iniciar viagem' : 'Encerrar viagem'}
                          variant={vg.estado === 'Planejada' ? 'amber' : 'primary'}
                          size="sm"
                          onClick={() => handleAdvanceViagem(vg)}
                        />
                      ) : (
                        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Fechada
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
