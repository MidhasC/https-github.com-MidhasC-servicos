import { useState, useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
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
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { toast } from 'sonner'
import { BarChart3, Printer, Download, Filter, Calendar } from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

export default function Relatorios() {
  const { state, activeCompany } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const [periodo, setPeriodo] = useState('maio_2025')
  const [modulo, setModulo] = useState('todos')

  useEffect(() => {
    document.title = `Relatórios Gerenciais | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Central de Relatórios Gerenciais',
      paraQueServe:
        'Auditoria e consolidação de operações, contas correntes e serviços prestados para prestação de contas executiva.',
      comoUsar: [
        'Filtre por período e módulo para recalcular os gráficos e tabelas.',
        'Use "Imprimir" ou "Baixar PDF" para salvar a documentação gerencial.',
      ],
    })
  }, [activeCompany, setHelpInfo])

  const despesasPorCategoria = [
    { name: 'Combustíveis', value: 28500, color: '#0E7C7B' },
    { name: 'Pneus e Manutenção', value: 14800, color: '#E8940A' },
    { name: 'Salários e Diárias', value: 18400, color: '#1E9E6A' },
    { name: 'Pedágios', value: 9200, color: '#2E7CC4' },
    { name: 'Seguros', value: 6350, color: '#7A5CC5' },
  ]

  const handleExport = (tipo: 'imprimir' | 'pdf') => {
    toast.success(
      tipo === 'imprimir'
        ? 'Enviando relatório gerencial para impressão...'
        : 'Download do relatório PDF preparado com sucesso!',
    )
    if (tipo === 'imprimir') window.print()
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Relatórios Gerenciais
            </h1>
            <Badge
              variant="outline"
              className="text-xs font-semibold bg-primary/10 text-primary border-primary/25"
            >
              Consolidado
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Operações consultadas, contas correntes e serviços prestados
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExport('pdf')}
            className="text-xs border-primary/30 text-primary"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Baixar PDF
          </Button>
          <Button
            size="sm"
            onClick={() => handleExport('imprimir')}
            className="text-xs bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
          >
            <Printer className="w-3.5 h-3.5 mr-1.5" />
            Imprimir Relatório
          </Button>
        </div>
      </div>

      {/* Filter panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3.5 rounded-lg bg-card border border-border">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-muted-foreground">Período de Análise</span>
          <Select value={periodo} onValueChange={setPeriodo}>
            <SelectTrigger className="text-xs h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="maio_2025">Maio / 2025 (Mês Corrente)</SelectItem>
              <SelectItem value="abril_2025">Abril / 2025</SelectItem>
              <SelectItem value="ano_2025">Ano Completo 2025</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold text-muted-foreground">Módulo Específico</span>
          <Select value={modulo} onValueChange={setModulo}>
            <SelectTrigger className="text-xs h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os Módulos Integrados</SelectItem>
              <SelectItem value="financeiro">Financeiro & Caixa</SelectItem>
              <SelectItem value="viagens">Viagens & Frota</SelectItem>
              <SelectItem value="os">Ordens de Serviço</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold text-muted-foreground">Empresa de Origem</span>
          <div className="text-xs font-bold text-foreground py-2 truncate">
            {activeCompany.nome}
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold text-muted-foreground">
            Situação dos Registros
          </span>
          <div className="text-xs font-bold text-emerald-600 py-2">Efetivados e Conciliados</div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border-border">
          <CardHeader className="p-4 pb-0">
            <CardTitle className="text-sm font-bold">
              Distribuição de Despesas por Categoria
            </CardTitle>
            <CardDescription className="text-xs">Maio/2025 consolidado</CardDescription>
          </CardHeader>
          <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="h-56 w-56 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={despesasPorCategoria}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {despesasPorCategoria.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: any) => formatCurrency(Number(val))} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 text-xs flex-1">
              {despesasPorCategoria.map((c) => (
                <div key={c.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                    <span className="text-muted-foreground">{c.name}</span>
                  </div>
                  <span className="font-bold text-foreground tnum">{formatCurrency(c.value)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="p-4 pb-0">
            <CardTitle className="text-sm font-bold">Operações & Serviços Faturados</CardTitle>
            <CardDescription className="text-xs">Volume de serviços por linha</CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-muted/50 flex justify-between items-center">
                <span>Fretes Rodoviários Pesados</span>
                <span className="font-bold text-foreground tnum">R$ 142.500,00 (18 viagens)</span>
              </div>
              <div className="p-3 rounded-lg bg-muted/50 flex justify-between items-center">
                <span>Locação de Frota Dedicada</span>
                <span className="font-bold text-foreground tnum">R$ 68.000,00 (2 contratos)</span>
              </div>
              <div className="p-3 rounded-lg bg-muted/50 flex justify-between items-center">
                <span>Serviços de Manutenção e Oficina</span>
                <span className="font-bold text-foreground tnum">R$ 38.200,00 (12 ordens)</span>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex justify-between items-center font-bold text-emerald-800 dark:text-emerald-300">
                <span>Faturamento Total do Mês</span>
                <span className="text-sm tnum">R$ 248.700,00</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
