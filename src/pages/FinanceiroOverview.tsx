import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import {
  TrendingUp,
  Receipt,
  FileCheck2,
  RefreshCw,
  FileSpreadsheet,
  ArrowRight,
  DollarSign,
  Plus,
  AlertTriangle,
} from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'

export default function FinanceiroOverview() {
  const navigate = useNavigate()
  const { state, activeCompany, financeiroSummary } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  useEffect(() => {
    document.title = `Financeiro | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Visão Geral do Módulo Financeiro',
      paraQueServe:
        'Acompanha a posição consolidada das contas correntes, previsões de pagamento e recebimento, conciliação com bancos e importação de planilhas operacionais.',
      comoUsar: [
        'Utilize os atalhos para acessar a Movimentação Financeira ou o fluxo de Extratos e Conciliação.',
        'Importar Planilha: permite carregar arquivos XLSX/CSV já preenchidos pela equipe em 3 passos guiados.',
      ],
    })
  }, [activeCompany, setHelpInfo])

  const chartData = [
    { cat: 'Fretes Recebidos', valor: 81000, tipo: 'receita' },
    { cat: 'Locação Frotas', valor: 31000, tipo: 'receita' },
    { cat: 'Combustíveis', valor: 28500, tipo: 'despesa' },
    { cat: 'Manutenção Pneus', valor: 14800, tipo: 'despesa' },
    { cat: 'Salários & Diárias', valor: 18400, tipo: 'despesa' },
    { cat: 'Pedágios', valor: 9200, tipo: 'despesa' },
  ]

  const modules = [
    {
      title: 'Movimentação Financeira',
      desc: 'Extrato analítico de receitas e despesas com filtros por categoria, conta e origem.',
      to: '/financeiro/movimentacao',
      icon: TrendingUp,
      action: 'Ver lançamentos',
    },
    {
      title: 'Contas a Pagar',
      desc: 'Gestão de duplicatas, boletos de fornecedores, rastreamento e seguros com alertas de vencimento.',
      to: '/financeiro/contas-a-pagar',
      icon: Receipt,
      action: 'Acessar pagamentos',
    },
    {
      title: 'Contas a Receber',
      desc: 'Faturamento de fretes, medições de contratos e controle de inadimplência de clientes.',
      to: '/financeiro/contas-a-receber',
      icon: FileCheck2,
      action: 'Acessar recebimentos',
    },
    {
      title: 'Extratos e Conciliação',
      desc: 'Fluxo guiado de correspondência entre lançamentos bancários e registros internos.',
      to: '/financeiro/extratos',
      icon: RefreshCw,
      action: 'Conciliar agora',
      highlight: true,
    },
    {
      title: 'Recorrências',
      desc: 'Programação de despesas e receitas fixas (aluguéis, planos e contratos mensais).',
      to: '/financeiro/recorrencias',
      icon: RefreshCw,
      action: 'Ver agendadas',
    },
    {
      title: 'Importar Planilha',
      desc: 'Aproveitamento de planilhas próprias que a equipe já utiliza com mapeamento em 3 etapas.',
      to: '/financeiro/importar',
      icon: FileSpreadsheet,
      action: 'Iniciar importação',
      highlight: true,
    },
  ]

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
            Gestão Financeira Consolidada
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Contas bancárias, conciliação e fluxo de caixa
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="text-xs border-primary/30 text-primary"
          >
            <Link to="/financeiro/importar">
              <FileSpreadsheet className="w-3.5 h-3.5 mr-1.5" />
              Importar Planilha
            </Link>
          </Button>
          <Button asChild size="sm" className="text-xs bg-[#0E7C7B] hover:bg-[#0C6766] text-white">
            <Link to="/financeiro/movimentacao">
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Novo Lançamento
            </Link>
          </Button>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="border-border">
          <CardHeader className="p-4 pb-1">
            <CardDescription className="text-xs font-semibold">Saldo em Contas</CardDescription>
            <CardTitle className="text-xl font-black text-foreground tnum">
              {formatCurrency(financeiroSummary.saldoTotal)}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-1 text-[11px] text-muted-foreground">
            {activeCompany.contasBancarias.map((cb) => (
              <div key={cb.id} className="flex justify-between py-0.5">
                <span className="truncate">{cb.banco.split('(')[0]}:</span>
                <span className="font-semibold text-foreground tnum">
                  {formatCurrency(cb.saldo)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="p-4 pb-1">
            <CardDescription className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              A Receber (Em aberto)
            </CardDescription>
            <CardTitle className="text-xl font-black text-emerald-600 dark:text-emerald-400 tnum">
              {formatCurrency(financeiroSummary.aVencerReceber)}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-1 text-[11px] text-muted-foreground">
            Faturamento programado para os próximos 15 dias
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="p-4 pb-1">
            <CardDescription className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              A Pagar (Em aberto)
            </CardDescription>
            <CardTitle className="text-xl font-black text-amber-600 dark:text-amber-400 tnum">
              {formatCurrency(financeiroSummary.aVencerPagar)}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-1 text-[11px] text-muted-foreground">
            Contas agendadas e fornecedores a quitar
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="p-4 pb-1">
            <CardDescription className="text-xs font-semibold text-destructive">
              Vencidas em Atraso
            </CardDescription>
            <CardTitle className="text-xl font-black text-destructive tnum">
              {financeiroSummary.emAtrasoCount} títulos
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-1 text-[11px] text-muted-foreground flex justify-between items-center">
            <span>Requer atenção do caixa</span>
            <Link
              to="/financeiro/contas-a-pagar"
              className="text-primary font-semibold hover:underline"
            >
              Resolver
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Modules Sub-grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((m) => {
          const Icon = m.icon
          return (
            <Card
              key={m.to}
              className={`border-border hover:shadow-subtle transition-all flex flex-col justify-between ${
                m.highlight ? 'border-primary/40 ring-1 ring-primary/20' : ''
              }`}
            >
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between mb-1">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  {m.highlight && (
                    <Badge className="bg-[#E8940A] text-white text-[10px]">Ponto Sensível</Badge>
                  )}
                </div>
                <CardTitle className="text-sm font-bold text-foreground">{m.title}</CardTitle>
                <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                  {m.desc}
                </CardDescription>
              </CardHeader>

              <CardContent className="p-4 pt-2">
                <Button
                  asChild
                  variant={m.highlight ? 'default' : 'outline'}
                  size="sm"
                  className={`w-full text-xs font-semibold ${
                    m.highlight
                      ? 'bg-[#0E7C7B] hover:bg-[#0C6766] text-white'
                      : 'border-border hover:bg-muted'
                  }`}
                >
                  <Link to={m.to}>
                    {m.action}
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
