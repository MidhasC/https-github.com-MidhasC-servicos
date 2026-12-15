import { useState, useMemo, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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
import type { DocumentState, DocumentType, MonitorDocument } from '@/types'
import {
  Search,
  Filter,
  FileText,
  Inbox,
  AlertCircle,
  Eye,
  Plus,
  RefreshCw,
  Send,
  HelpCircle,
} from 'lucide-react'

export default function MonitorList() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  // Filter states
  const [search, setSearch] = useState(searchParams.get('q') || '')
  const [statusFilter, setStatusFilter] = useState<string>(searchParams.get('estado') || 'todos')
  const [tipoFilter, setTipoFilter] = useState<string>('todos')

  useEffect(() => {
    document.title = `Monitor de Lançamentos | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Monitor de Lançamentos (Documentos Recebidos)',
      paraQueServe:
        'Centraliza todos os comprovantes, notas, cupons e romaneios enviados pela equipe do campo. A leitura humana garante precisão antes de gerar movimentação financeira.',
      comoUsar: [
        'Filtrar por estado: use os chips no topo para focar em "Recebido" ou "Aguardando efetivação".',
        'Próxima ação: clique no botão âmbar da linha para abrir o documento e conferir os dados.',
        'Ao concluir a conferência de todos os campos, o documento pode ser efetivado diretamente em Movimentação Financeira.',
        'Se houver falha de leitura, imagem borrada ou duplicidade, rejeite indicando o motivo para que o motorista possa reenviar pelo celular.',
      ],
      dicaImportante:
        'A leitura por IA é um recurso futuro: o sistema prioriza a conferência humana do documento original com checklist visual.',
    })
  }, [activeCompany, setHelpInfo])

  const docs = useMemo(() => {
    return state.documents.filter((d) => {
      if (d.empresaId !== activeCompany.id) return false

      if (statusFilter !== 'todos' && d.estado !== statusFilter) return false
      if (tipoFilter !== 'todos' && d.tipo !== tipoFilter) return false

      if (search.trim()) {
        const q = search.toLowerCase()
        const matchesNum = d.numero.toLowerCase().includes(q)
        const matchesRemetente = d.remetente.toLowerCase().includes(q)
        const matchesEmissor = d.emissor?.toLowerCase().includes(q)
        const matchesObs = d.observacoes?.toLowerCase().includes(q)
        if (!matchesNum && !matchesRemetente && !matchesEmissor && !matchesObs) {
          return false
        }
      }

      return true
    })
  }, [state.documents, activeCompany.id, statusFilter, tipoFilter, search])

  const countsByStatus = useMemo(() => {
    const companyDocs = state.documents.filter((d) => d.empresaId === activeCompany.id)
    return {
      todos: companyDocs.length,
      Recebido: companyDocs.filter((d) => d.estado === 'Recebido').length,
      'Em conferência': companyDocs.filter((d) => d.estado === 'Em conferência').length,
      'Aguardando efetivação': companyDocs.filter((d) => d.estado === 'Aguardando efetivação')
        .length,
      Efetivado: companyDocs.filter((d) => d.estado === 'Efetivado').length,
      Rejeitado: companyDocs.filter((d) => d.estado === 'Rejeitado').length,
      Duplicado: companyDocs.filter((d) => d.estado === 'Duplicado').length,
    }
  }, [state.documents, activeCompany.id])

  const getNextActionProps = (doc: MonitorDocument) => {
    switch (doc.estado) {
      case 'Recebido':
        return {
          label: 'Abrir para conferência',
          variant: 'amber' as const,
          action: () => navigate(`/monitor/${doc.id}`),
        }
      case 'Em conferência':
        return {
          label: 'Concluir conferência',
          variant: 'primary' as const,
          action: () => navigate(`/monitor/${doc.id}`),
        }
      case 'Aguardando efetivação':
        return {
          label: 'Efetivar em Financeiro',
          variant: 'amber' as const,
          action: () => navigate(`/monitor/${doc.id}`),
        }
      case 'Efetivado':
        return {
          label: 'Ver lançamento',
          variant: 'outline' as const,
          action: () => navigate('/financeiro/movimentacao'),
        }
      case 'Rejeitado':
        return {
          label: 'Ver motivo',
          variant: 'outline' as const,
          action: () => navigate(`/monitor/${doc.id}`),
        }
      case 'Duplicado':
        return {
          label: 'Ver original',
          variant: 'outline' as const,
          action: () => {
            if (doc.duplicadoDeId) navigate(`/monitor/${doc.duplicadoDeId}`)
            else navigate(`/monitor/${doc.id}`)
          },
        }
    }
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      {/* Title + Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Monitor de Lançamentos
            </h1>
            <Badge
              variant="outline"
              className="text-xs font-semibold bg-primary/10 text-primary border-primary/25"
            >
              {docs.length} documento(s)
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Documentos operacionais e comprovantes recebidos do campo para conferência e efetivação
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="text-xs border-primary/30 text-primary hover:bg-primary/10"
          >
            <Link to="/enviar-comprovante">
              <Send className="w-3.5 h-3.5 mr-1.5" />
              Simular Envio Mobile
            </Link>
          </Button>
        </div>
      </div>

      {/* Status Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
        {[
          { key: 'todos', label: 'Todos os Documentos' },
          { key: 'Recebido', label: 'Recebidos' },
          { key: 'Em conferência', label: 'Em conferência' },
          { key: 'Aguardando efetivação', label: 'Aguardando efetivação' },
          { key: 'Efetivado', label: 'Efetivados' },
          { key: 'Rejeitado', label: 'Rejeitados' },
          { key: 'Duplicado', label: 'Duplicados' },
        ].map((item) => {
          const isSelected = statusFilter === item.key
          const count = countsByStatus[item.key as keyof typeof countsByStatus] ?? 0

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setStatusFilter(item.key)
                if (item.key === 'todos') {
                  searchParams.delete('estado')
                } else {
                  searchParams.set('estado', item.key)
                }
                setSearchParams(searchParams)
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                  : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-muted'
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Filter bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-lg bg-card border border-border">
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por número do documento, colaborador ou emissor…"
            className="pl-9 text-xs h-9"
          />
        </div>

        <div>
          <Select value={tipoFilter} onValueChange={setTipoFilter}>
            <SelectTrigger className="text-xs h-9">
              <SelectValue placeholder="Tipo de Documento" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os Tipos</SelectItem>
              <SelectItem value="Nota">Nota Fiscal (NF-e)</SelectItem>
              <SelectItem value="Cupom">Cupom Fiscal / Ticket</SelectItem>
              <SelectItem value="CT-e">Conhecimento (CT-e)</SelectItem>
              <SelectItem value="Romaneio">Romaneio de Carga</SelectItem>
              <SelectItem value="Outro">Outro Comprovante</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Document Table */}
      <Card className="border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-12 text-center text-xs uppercase font-bold">Tipo</TableHead>
                <TableHead className="text-xs uppercase font-bold">Documento</TableHead>
                <TableHead className="text-xs uppercase font-bold">Emissor / Colaborador</TableHead>
                <TableHead className="text-xs uppercase font-bold">Recebido em</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">Valor Lido</TableHead>
                <TableHead className="text-xs uppercase font-bold text-center">Situação</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">
                  Próxima Ação
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {docs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12">
                    <div className="max-w-xs mx-auto space-y-2">
                      <Inbox className="w-8 h-8 text-muted-foreground mx-auto" />
                      <p className="font-bold text-sm text-foreground">
                        Nenhum documento encontrado
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Tente ajustar os filtros ou simular um envio mobile para alimentar o
                        Monitor.
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setStatusFilter('todos')
                          setTipoFilter('todos')
                          setSearch('')
                        }}
                        className="text-xs mt-2"
                      >
                        Limpar filtros
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                docs.map((doc) => {
                  const nextAct = getNextActionProps(doc)

                  return (
                    <TableRow
                      key={doc.id}
                      className="hover:bg-[#F7FAFA] dark:hover:bg-muted/40 transition-colors cursor-pointer group"
                      onClick={() => navigate(`/monitor/${doc.id}`)}
                    >
                      {/* Thumbnail / Type Icon */}
                      <TableCell className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs mx-auto overflow-hidden border border-primary/20">
                          {doc.arquivoUrl ? (
                            <img
                              src={doc.arquivoUrl}
                              alt=""
                              width={36}
                              height={36}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                            />
                          ) : (
                            <FileText className="w-4 h-4" />
                          )}
                        </div>
                      </TableCell>

                      {/* Number + Type */}
                      <TableCell className="p-3">
                        <div className="font-bold text-xs text-foreground group-hover:text-primary transition-colors">
                          {doc.numero}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          {doc.tipo} • {doc.categoriaSugerida || 'Geral'}
                        </div>
                      </TableCell>

                      {/* Emissor / Remetente */}
                      <TableCell className="p-3">
                        <div className="text-xs font-semibold text-foreground truncate max-w-[220px]">
                          {doc.emissor || 'Emissor a conferir'}
                        </div>
                        <div className="text-[11px] text-muted-foreground truncate max-w-[220px]">
                          Por: {doc.remetente}
                        </div>
                      </TableCell>

                      {/* Date */}
                      <TableCell className="p-3 text-xs text-muted-foreground">
                        <div>{formatDateBR(doc.dataRecebimento)}</div>
                        <div className="text-[10px] text-muted-foreground/80">
                          {doc.horaRecebimento || '09:00'}
                        </div>
                      </TableCell>

                      {/* Value */}
                      <TableCell className="p-3 text-right text-xs font-bold text-foreground tnum">
                        {formatCurrency(doc.valor)}
                      </TableCell>

                      {/* Status Pill */}
                      <TableCell className="p-3 text-center">
                        <StatePill state={doc.estado} size="sm" />
                      </TableCell>

                      {/* Next Action Button */}
                      <TableCell className="p-3 text-right" onClick={(e) => e.stopPropagation()}>
                        <NextAction
                          label={nextAct.label}
                          variant={nextAct.variant}
                          size="sm"
                          onClick={nextAct.action}
                        />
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
