import { useState, useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { StatePill } from '@/components/common/StatePill'
import { NextAction } from '@/components/common/NextAction'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { toast } from 'sonner'
import {
  Wrench,
  Plus,
  Search,
  Camera,
  Printer,
  FileDown,
  CheckCircle2,
  Clock,
  Play,
  Check,
} from 'lucide-react'
import type { OrdemServico, OrdemServicoState } from '@/types'

export default function OrdensServico() {
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('todos')
  const [selectedOS, setSelectedOS] = useState<OrdemServico | null>(null)
  const [pdfDialogOpen, setPdfDialogOpen] = useState(false)
  const [addFotoUrl, setAddFotoUrl] = useState('')

  const ordens = store.getOrdensServico(activeCompany.id)

  useEffect(() => {
    document.title = `Ordens de Serviço | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Ordens de Serviço (Fluxo Sensível)',
      paraQueServe:
        'Acompanha a execução de serviços mecânicos, viagens dedicadas e fretes desde a abertura até a conclusão, permitindo anexar fotos de comprovantes pelo celular e gerar relatório PDF.',
      comoUsar: [
        'Estados: Aberta → Em execução → Concluída.',
        'Use o botão da Próxima Ação para iniciar ou concluir uma OS.',
        'Clique na linha para visualizar os itens detalhados, fotos anexadas do campo e imprimir a OS em PDF.',
      ],
    })
  }, [activeCompany, setHelpInfo])

  const filtered = ordens.filter((o) => {
    if (statusFilter !== 'todos' && o.estado !== statusFilter) return false
    if (search.trim()) {
      const q = search.toLowerCase()
      return (
        o.numero.toLowerCase().includes(q) ||
        o.clienteNome.toLowerCase().includes(q) ||
        o.veiculoOuPlaca?.toLowerCase().includes(q) ||
        o.motoristaResponsavel?.toLowerCase().includes(q)
      )
    }
    return true
  })

  const handleAdvanceState = (os: OrdemServico) => {
    let nextState: OrdemServicoState = os.estado
    if (os.estado === 'aberta') nextState = 'em execução'
    else if (os.estado === 'em execução') nextState = 'concluída'

    store.updateOrdemServicoState(os.id, nextState)
    toast.success(`Ordem de Serviço ${os.numero} avançada para: ${nextState}!`)
  }

  const handleAddFoto = (osId: string) => {
    const url = addFotoUrl.trim() || 'https://img.usecurling.com/p/800/600?q=truck%20maintenance'
    store.addOrdemServicoFoto(osId, url)
    setAddFotoUrl('')
    toast.success('Foto do serviço anexada com sucesso!')
  }

  const handlePrintPdf = () => {
    toast.success('Exportação da OS para PDF gerada!', {
      description: 'Documento formatado pronto para envio ao cliente ou impressão.',
    })
    window.print()
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Ordens de Serviço (OS)
            </h1>
            <Badge className="bg-[#E8940A] text-white text-xs">Fluxo Sensível</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Aberta → Em execução → Concluída com anexos e PDF
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => toast.info('Abertura de nova OS iniciada')}
          className="text-xs font-semibold bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
        >
          <Plus className="w-3.5 h-3.5 mr-1.5" />
          Nova Ordem de Serviço
        </Button>
      </div>

      {/* Filter and Status chips */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-lg bg-card border border-border">
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por número, cliente, placa ou motorista…"
            className="pl-9 text-xs h-9"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {['todos', 'aberta', 'em execução', 'concluída'].map((st) => (
            <Button
              key={st}
              variant={statusFilter === st ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(st)}
              className={`text-xs h-9 capitalize ${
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
                <TableHead className="text-xs uppercase font-bold">Nº OS</TableHead>
                <TableHead className="text-xs uppercase font-bold">Cliente</TableHead>
                <TableHead className="text-xs uppercase font-bold">Veículo / Placa</TableHead>
                <TableHead className="text-xs uppercase font-bold">Previsão</TableHead>
                <TableHead className="text-xs uppercase font-bold text-center">Situação</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">
                  Valor Total
                </TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">
                  Próxima Ação
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((os) => {
                const isConcluida = os.estado === 'concluída'
                return (
                  <TableRow
                    key={os.id}
                    onClick={() => setSelectedOS(os)}
                    className="hover:bg-muted/40 transition-colors cursor-pointer"
                  >
                    <TableCell className="p-3 font-mono font-bold text-xs text-primary">
                      {os.numero}
                    </TableCell>
                    <TableCell className="p-3">
                      <div className="font-semibold text-xs text-foreground">{os.clienteNome}</div>
                      <div className="text-[11px] text-muted-foreground">{os.descricao}</div>
                    </TableCell>
                    <TableCell className="p-3 text-xs text-muted-foreground whitespace-nowrap">
                      {os.veiculoOuPlaca || '-'}
                    </TableCell>
                    <TableCell className="p-3 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDateBR(os.dataPrevisao)}
                    </TableCell>
                    <TableCell className="p-3 text-center">
                      <StatePill state={os.estado} size="sm" />
                    </TableCell>
                    <TableCell className="p-3 text-right text-xs font-bold tnum whitespace-nowrap text-foreground">
                      {formatCurrency(os.valorTotal)}
                    </TableCell>
                    <TableCell
                      className="p-3 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {!isConcluida ? (
                        <NextAction
                          label={os.estado === 'aberta' ? 'Iniciar execução' : 'Concluir OS'}
                          variant={os.estado === 'aberta' ? 'amber' : 'primary'}
                          size="sm"
                          onClick={() => handleAdvanceState(os)}
                        />
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedOS(os)
                            setPdfDialogOpen(true)
                          }}
                          className="text-xs text-primary border-primary/30"
                        >
                          <Printer className="w-3.5 h-3.5 mr-1" />
                          Imprimir PDF
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* DETAIL MODAL / DRAWER FOR SELECTED OS */}
      {selectedOS && (
        <Dialog open={!!selectedOS} onOpenChange={(open) => !open && setSelectedOS(null)}>
          <DialogContent className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center justify-between gap-2">
                <DialogTitle className="text-primary flex items-center gap-2">
                  <Wrench className="w-5 h-5" />
                  {selectedOS.numero} • Detalhes da Ordem de Serviço
                </DialogTitle>
                <StatePill state={selectedOS.estado} />
              </div>
              <DialogDescription className="text-xs">
                Cliente:{' '}
                <span className="font-semibold text-foreground">{selectedOS.clienteNome}</span> •
                Previsão: {formatDateBR(selectedOS.dataPrevisao)}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2 text-xs">
              <div className="p-3 rounded-lg bg-muted/60 space-y-1">
                <span className="font-bold text-foreground">Descrição do Escopo:</span>
                <p className="text-muted-foreground">{selectedOS.descricao}</p>
                <div className="pt-1 text-[11px] text-muted-foreground flex justify-between">
                  <span>Veículo: {selectedOS.veiculoOuPlaca}</span>
                  <span>Motorista/Técnico: {selectedOS.motoristaResponsavel}</span>
                </div>
              </div>

              {/* Itens */}
              <div className="space-y-2">
                <h4 className="font-bold text-foreground uppercase tracking-wider text-[11px]">
                  Itens e Serviços Discriminados
                </h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/40">
                      <TableRow>
                        <TableHead className="text-xs">Descrição</TableHead>
                        <TableHead className="text-xs text-center">Qtd</TableHead>
                        <TableHead className="text-xs text-right">Unitário</TableHead>
                        <TableHead className="text-xs text-right">Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedOS.itens.map((it, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="p-2.5 text-xs font-medium">
                            {it.descricao}
                          </TableCell>
                          <TableCell className="p-2.5 text-xs text-center">{it.qtd}</TableCell>
                          <TableCell className="p-2.5 text-xs text-right tnum">
                            {formatCurrency(it.valorUnit)}
                          </TableCell>
                          <TableCell className="p-2.5 text-xs text-right font-bold tnum">
                            {formatCurrency(it.qtd * it.valorUnit)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="text-right text-sm font-black text-foreground tnum">
                  Total da OS: {formatCurrency(selectedOS.valorTotal)}
                </div>
              </div>

              {/* Fotos Anexas */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-foreground uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-primary" />
                    Fotos Anexadas do Campo ({selectedOS.fotosAnexas?.length || 0})
                  </h4>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAddFoto(selectedOS.id)}
                    className="text-xs h-7"
                  >
                    + Simular Anexo de Foto
                  </Button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {selectedOS.fotosAnexas && selectedOS.fotosAnexas.length > 0 ? (
                    selectedOS.fotosAnexas.map((foto, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg overflow-hidden border border-border aspect-video bg-muted/40"
                      >
                        <img
                          src={foto}
                          alt={`Foto anexa ${idx + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                      </div>
                    ))
                  ) : (
                    <div className="col-span-3 p-4 text-center text-muted-foreground bg-muted/30 rounded-lg">
                      Nenhuma foto anexada ainda.
                    </div>
                  )}
                </div>
              </div>
            </div>

            <DialogFooter className="gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrintPdf}
                className="text-xs text-primary border-primary/30"
              >
                <Printer className="w-3.5 h-3.5 mr-1.5" />
                Imprimir OS / Salvar PDF
              </Button>
              <Button
                size="sm"
                onClick={() => setSelectedOS(null)}
                className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs"
              >
                Fechar Detalhes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
