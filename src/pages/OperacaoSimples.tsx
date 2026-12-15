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
import { FileText, Plus, Search, Printer, ShoppingCart, ScrollText, Truck } from 'lucide-react'

interface OperacaoSimplesProps {
  tipo: 'orcamentos' | 'pedidos' | 'contratos' | 'fretes'
}

export default function OperacaoSimples({ tipo }: OperacaoSimplesProps) {
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()
  const [search, setSearch] = useState('')

  const config = {
    orcamentos: {
      title: 'Orçamentos Comerciais',
      desc: 'Propostas comerciais: Rascunho → Enviado → Aprovado → Convertido em Pedido ou OS',
      icon: FileText,
      items: store.getOrcamentos(activeCompany.id),
    },
    pedidos: {
      title: 'Pedidos de Venda e Transporte',
      desc: 'Pedidos confirmados para execução operacional e faturamento',
      icon: ShoppingCart,
      items: store.getPedidos(activeCompany.id),
    },
    contratos: {
      title: 'Contratos Operacionais e Frotas',
      desc: 'Contratos de prestação continuada com clientes e apólices de seguro vigentes',
      icon: ScrollText,
      items: store.getContratos(activeCompany.id),
    },
    fretes: {
      title: 'Gestão de Fretes & CT-e',
      desc: 'Conhecimentos de transporte eletrônico e cargas despachadas',
      icon: Truck,
      items: store.getFretes(activeCompany.id),
    },
  }[tipo]

  useEffect(() => {
    document.title = `${config.title} | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: config.title,
      paraQueServe: config.desc,
      comoUsar: [
        'Acompanhe o status e valores totais dos documentos.',
        'Utilize a ação Imprimir / PDF para exportar relatórios para clientes ou auditoria.',
      ],
    })
  }, [config, activeCompany, setHelpInfo])

  const handlePrint = (ident: string) => {
    toast.success(`Exportando ${ident} em PDF...`)
    window.print()
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              {config.title}
            </h1>
            <Badge
              variant="outline"
              className="text-xs font-semibold bg-primary/10 text-primary border-primary/25"
            >
              {config.items.length} registro(s)
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • {config.desc}
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => toast.info(`Abertura de novo ${config.title.toLowerCase()} iniciada`)}
          className="text-xs font-semibold bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
        >
          <Plus className="w-3.5 h-3.5 mr-1.5" />
          Novo Registro
        </Button>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Buscar em ${config.title.toLowerCase()}…`}
          className="pl-9 text-xs h-9 bg-card"
        />
      </div>

      <Card className="border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs uppercase font-bold">Identificação</TableHead>
                <TableHead className="text-xs uppercase font-bold">Entidade / Objeto</TableHead>
                <TableHead className="text-xs uppercase font-bold">Data / Período</TableHead>
                <TableHead className="text-xs uppercase font-bold text-center">Situação</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">Valor</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">Ação / PDF</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {config.items.map((it: any) => {
                const idLabel = it.numero || it.cte || it.id
                const entityLabel =
                  it.cliente || it.clienteOuFornecedor || `${it.remetente} → ${it.destinatario}`
                const dateLabel =
                  it.data ||
                  it.dataEmissao ||
                  `${formatDateBR(it.dataInicio)} a ${formatDateBR(it.dataFim)}`
                const val = it.valor || it.valorTotal || it.valorMensal || it.valorFrete

                return (
                  <TableRow key={it.id} className="hover:bg-muted/40 transition-colors">
                    <TableCell className="p-3 font-mono font-bold text-xs text-primary">
                      {idLabel}
                    </TableCell>
                    <TableCell className="p-3 text-xs font-semibold text-foreground">
                      {entityLabel}
                      {it.objeto && (
                        <div className="text-[11px] text-muted-foreground font-normal">
                          {it.objeto}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="p-3 text-xs text-muted-foreground whitespace-nowrap">
                      {dateLabel}
                    </TableCell>
                    <TableCell className="p-3 text-center">
                      <StatePill state={it.estado} size="sm" />
                    </TableCell>
                    <TableCell className="p-3 text-right text-xs font-bold tnum whitespace-nowrap text-foreground">
                      {formatCurrency(val)}
                    </TableCell>
                    <TableCell className="p-3 text-right whitespace-nowrap">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePrint(idLabel)}
                        className="text-xs border-primary/30 text-primary hover:bg-primary/10"
                      >
                        <Printer className="w-3.5 h-3.5 mr-1" />
                        Imprimir / PDF
                      </Button>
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
