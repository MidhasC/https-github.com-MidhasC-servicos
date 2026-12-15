import { useState, useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { NextAction } from '@/components/common/NextAction'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { toast } from 'sonner'
import { RefreshCw, Play, Plus, Calendar, CheckCircle2 } from 'lucide-react'

export default function Recorrencias() {
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const recorrencias = store.getRecorrencias(activeCompany.id)

  useEffect(() => {
    document.title = `Recorrências | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Lançamentos Recorrentes',
      paraQueServe:
        'Automatiza contas fixas como aluguéis, apólices de seguro, sistemas de rastreamento e contratos continuados com clientes.',
      comoUsar: [
        'Acompanhe o dia de vencimento e a periodicidade (Mensal, Quinzenal).',
        'Clique em "Gerar próxima ocorrência" para lançar no caixa sem precisar redigitar os dados.',
      ],
    })
  }, [activeCompany, setHelpInfo])

  const handleGerarProxima = (id: string, desc: string) => {
    const mov = store.gerarProximaRecorrencia(id)
    if (mov) {
      toast.success(`Lançamento gerado: "${desc}" no valor de ${formatCurrency(mov.valor)}!`)
    }
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Recorrências Programadas
            </h1>
            <Badge
              variant="outline"
              className="text-xs font-semibold bg-primary/10 text-primary border-primary/25"
            >
              {recorrencias.length} ativas
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Contratos contínuos e despesas periódicas com geração
            automatizada
          </p>
        </div>

        <div>
          <Button
            size="sm"
            onClick={() => toast.info('Adicionar nova regra de recorrência')}
            className="text-xs font-semibold bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Nova Recorrência
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card className="border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs uppercase font-bold">Descrição</TableHead>
                <TableHead className="text-xs uppercase font-bold">Categoria</TableHead>
                <TableHead className="text-xs uppercase font-bold">Frequência</TableHead>
                <TableHead className="text-xs uppercase font-bold">Dia Vencimento</TableHead>
                <TableHead className="text-xs uppercase font-bold">Próxima Execução</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">Valor</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">
                  Próxima Ação
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recorrencias.map((r) => {
                const isReceita = r.tipo === 'receita'
                return (
                  <TableRow key={r.id} className="hover:bg-muted/40 transition-colors">
                    <TableCell className="p-3 font-semibold text-xs text-foreground">
                      {r.descricao}
                    </TableCell>
                    <TableCell className="p-3 text-xs text-muted-foreground">
                      {r.categoria}
                    </TableCell>
                    <TableCell className="p-3 text-xs text-muted-foreground">
                      <Badge variant="outline" className="text-[10px]">
                        {r.frequencia}
                      </Badge>
                    </TableCell>
                    <TableCell className="p-3 text-xs text-muted-foreground font-semibold">
                      Todo dia {r.diaVencimento}
                    </TableCell>
                    <TableCell className="p-3 text-xs text-muted-foreground">
                      {formatDateBR(r.proximaData)}
                    </TableCell>
                    <TableCell
                      className={`p-3 text-right text-xs font-bold tnum ${
                        isReceita
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {isReceita ? '+' : '-'} {formatCurrency(r.valor)}
                    </TableCell>
                    <TableCell className="p-3 text-right">
                      <NextAction
                        label="Gerar ocorrência"
                        variant="amber"
                        size="sm"
                        onClick={() => handleGerarProxima(r.id, r.descricao)}
                      />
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
