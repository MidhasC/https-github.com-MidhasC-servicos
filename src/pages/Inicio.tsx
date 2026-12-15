import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatePill } from '@/components/common/StatePill'
import { NextAction } from '@/components/common/NextAction'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import {
  Inbox,
  Search,
  Hourglass,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Clock,
  Calendar,
  Truck,
  Wrench,
  FileCheck2,
  Building2,
  Send,
  Sparkles,
} from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'

export default function Inicio() {
  const navigate = useNavigate()
  const { state, activeCompany, monitorSummary, financeiroSummary } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  useEffect(() => {
    document.title = `Início | ${activeCompany.nome} - MIDHAS Gestão`
    setHelpInfo({
      titulo: 'Painel Inicial (Visão Executiva)',
      paraQueServe:
        'Reúne em uma única tela o que precisa de ação hoje: documentos pendentes no Monitor, saúde financeira e próximas etapas de ordens de serviço e viagens.',
      comoUsar: [
        'Atenção no Monitor: clique em "Abrir documento" ou "Concluir conferência" para avançar os comprovantes recebidos do campo.',
        'Resumo Financeiro: confira o saldo consolidado, valores a vencer e em atraso.',
        'Próximas ações operacionais: ordens de serviço e viagens que demandam seu despacho.',
      ],
      dicaImportante:
        'Trocar de empresa no topo atualiza instantaneamente todos os cartões, sem recarregar a página.',
    })
  }, [activeCompany, setHelpInfo])

  const osPendentes = state.ordensServico
    .filter(
      (o) =>
        o.empresaId === activeCompany.id && (o.estado === 'aberta' || o.estado === 'em execução'),
    )
    .slice(0, 3)

  const viagensPendentes = state.viagens
    .filter(
      (v) =>
        v.empresaId === activeCompany.id &&
        (v.estado === 'Planejada' || v.estado === 'Em trânsito'),
    )
    .slice(0, 3)

  const chartData = [
    { mes: 'Jan', receitas: 68000, despesas: 52000 },
    { mes: 'Fev', receitas: 74000, despesas: 58000 },
    { mes: 'Mar', receitas: 89000, despesas: 64000 },
    { mes: 'Abr', receitas: 95000, despesas: 71000 },
    { mes: 'Maio (atual)', receitas: 112000, despesas: 82000 },
  ]

  const hojeFormatado = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Bom dia, {state.currentUser.nome.split(' ')[0]}
            </h1>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Sincronizado
            </span>
          </div>
          <p className="text-xs text-muted-foreground capitalize flex items-center gap-1.5 mt-0.5">
            <Calendar className="w-3.5 h-3.5" />
            {hojeFormatado} •{' '}
            <span className="font-semibold text-foreground">{activeCompany.nome}</span>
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
              Enviar Comprovante
            </Link>
          </Button>
          <Button asChild size="sm" className="text-xs bg-[#0E7C7B] hover:bg-[#0C6766] text-white">
            <Link to="/monitor">
              <Inbox className="w-3.5 h-3.5 mr-1.5" />
              Ir para o Monitor
            </Link>
          </Button>
        </div>
      </div>

      {/* ATTENTION STRIP (MONITOR DE LANÇAMENTOS) */}
      <section aria-labelledby="section-monitor-title" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2
              id="section-monitor-title"
              className="text-sm font-bold uppercase tracking-wider text-foreground"
            >
              Monitor de Lançamentos • Documentos do Campo
            </h2>
            <Badge
              variant="outline"
              className="text-[10px] bg-primary/10 text-primary border-primary/25"
            >
              Conferência Humana
            </Badge>
          </div>
          <Link
            to="/monitor"
            className="text-xs text-primary hover:underline font-semibold flex items-center gap-1"
          >
            Ver todos ({monitorSummary.total})
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Card Recebido */}
          <Card className="border-border bg-card hover:shadow-subtle transition-all">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#EAF3FB] dark:bg-[#2E7CC4]/20 text-[#2E7CC4] flex items-center justify-center font-bold">
                    <Inbox className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">
                    Novos Recebidos
                  </span>
                </div>
                <div className="text-2xl font-black text-foreground tnum">
                  {monitorSummary.recebido}
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Aguardando abertura de conferência
                </p>
              </div>

              <NextAction
                label="Abrir documento"
                variant="amber"
                size="sm"
                onClick={() => navigate('/monitor?estado=Recebido')}
              />
            </CardContent>
          </Card>

          {/* Card Em Conferência */}
          <Card className="border-border bg-card hover:shadow-subtle transition-all">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#E6F2F2] dark:bg-[#0E7C7B]/20 text-[#0E7C7B] flex items-center justify-center font-bold">
                    <Search className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">
                    Em Conferência
                  </span>
                </div>
                <div className="text-2xl font-black text-foreground tnum">
                  {monitorSummary.emConferencia}
                </div>
                <p className="text-[11px] text-muted-foreground">Campos checados pelo operador</p>
              </div>

              <NextAction
                label="Concluir conferência"
                variant="primary"
                size="sm"
                onClick={() => navigate('/monitor?estado=Em%20conferência')}
              />
            </CardContent>
          </Card>

          {/* Card Aguardando Efetivação */}
          <Card className="border-border bg-card hover:shadow-subtle transition-all">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FCF3E2] dark:bg-[#E8940A]/20 text-[#B87103] flex items-center justify-center font-bold">
                    <Hourglass className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">
                    Prontos para Efetivar
                  </span>
                </div>
                <div className="text-2xl font-black text-foreground tnum">
                  {monitorSummary.aguardandoEfetivacao}
                </div>
                <p className="text-[11px] text-muted-foreground">Todos os 5 itens confirmados</p>
              </div>

              <NextAction
                label="Efetivar lançamento"
                variant="amber"
                size="sm"
                onClick={() => navigate('/monitor?estado=Aguardando%20efetivação')}
              />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FINANCEIRO EM RESUMO */}
      <section aria-labelledby="section-financeiro-title" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2
            id="section-financeiro-title"
            className="text-sm font-bold uppercase tracking-wider text-foreground"
          >
            Financeiro em Resumo
          </h2>
          <Link
            to="/financeiro"
            className="text-xs text-primary hover:underline font-semibold flex items-center gap-1"
          >
            Painel financeiro completo
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Saldo Total */}
          <Card className="border-border bg-card">
            <CardHeader className="p-4 pb-1">
              <CardDescription className="text-xs font-medium">
                Saldo Disponível (Contas)
              </CardDescription>
              <CardTitle className="text-xl font-extrabold text-foreground tnum">
                {formatCurrency(financeiroSummary.saldoTotal)}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-1 text-[11px] text-muted-foreground">
              Distribuído em {activeCompany.contasBancarias.length} conta(s) bancária(s)
            </CardContent>
          </Card>

          {/* A Vencer Receber */}
          <Card className="border-border bg-card">
            <CardHeader className="p-4 pb-1">
              <CardDescription className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                A Receber (Próximos dias)
              </CardDescription>
              <CardTitle className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 tnum">
                {formatCurrency(financeiroSummary.aVencerReceber)}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-1 text-[11px] text-muted-foreground flex items-center justify-between">
              <span>Fretes e medições faturadas</span>
              <Link
                to="/financeiro/contas-a-receber"
                className="text-primary hover:underline font-medium"
              >
                Ver contas
              </Link>
            </CardContent>
          </Card>

          {/* A Vencer Pagar */}
          <Card className="border-border bg-card">
            <CardHeader className="p-4 pb-1">
              <CardDescription className="text-xs font-medium text-amber-600 dark:text-amber-400">
                A Pagar (Compromissos)
              </CardDescription>
              <CardTitle className="text-xl font-extrabold text-amber-600 dark:text-amber-400 tnum">
                {formatCurrency(financeiroSummary.aVencerPagar)}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-1 text-[11px] text-muted-foreground flex items-center justify-between">
              <span>Fornecedores e pedágios</span>
              <Link
                to="/financeiro/contas-a-pagar"
                className="text-primary hover:underline font-medium"
              >
                Ver contas
              </Link>
            </CardContent>
          </Card>

          {/* Em atraso */}
          <Card className="border-border bg-card">
            <CardHeader className="p-4 pb-1">
              <CardDescription className="text-xs font-medium text-destructive">
                Títulos em Atraso
              </CardDescription>
              <CardTitle className="text-xl font-extrabold text-destructive tnum">
                {financeiroSummary.emAtrasoCount} pendência(s)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-1 text-[11px] text-muted-foreground flex items-center justify-between">
              <span className="truncate">Exige regularização</span>
              <NextAction
                label="Regularizar"
                variant="amber"
                size="sm"
                onClick={() => navigate('/financeiro/contas-a-pagar')}
              />
            </CardContent>
          </Card>
        </div>

        {/* Chart + Quick reconciliation prompt */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <Card className="lg:col-span-2 border-border bg-card">
            <CardHeader className="p-4 pb-0 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-bold">
                  Fluxo de Caixa • Receitas vs. Despesas
                </CardTitle>
                <CardDescription className="text-xs">
                  Comparativo mensal consolidado
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-xs font-semibold">
                2025
              </Badge>
            </CardHeader>
            <CardContent className="p-4">
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} tickFormatter={(val) => `R$${val / 1000}k`} />
                    <Tooltip
                      formatter={(val: any) => formatCurrency(Number(val))}
                      contentStyle={{ fontSize: '12px', borderRadius: '8px' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="receitas" name="Receitas" fill="#0E7C7B" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="despesas" name="Despesas" fill="#E8940A" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card flex flex-col justify-between p-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Extratos & Conciliação Guiada</h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Importe extratos OFX/CSV ou planilhas próprias da equipe. O sistema sugere as
                  correspondências automáticas com 95%+ de confiança.
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-secondary/50 border border-primary/20 text-xs space-y-1">
                <div className="flex justify-between font-semibold text-foreground">
                  <span>Itaú Maio/2025</span>
                  <span className="text-primary font-bold">3 de 6 conciliados</span>
                </div>
                <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
                  <div className="bg-primary h-full w-1/2" />
                </div>
              </div>
            </div>

            <Button
              asChild
              className="w-full mt-4 bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs font-semibold"
            >
              <Link to="/financeiro/extratos">
                Abrir Conciliação Guiada
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </Button>
          </Card>
        </div>
      </section>

      {/* PRÓXIMAS AÇÕES OPERACIONAIS (OS & VIAGENS) */}
      <section aria-labelledby="section-operacional-title" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2
            id="section-operacional-title"
            className="text-sm font-bold uppercase tracking-wider text-foreground"
          >
            Próximas Ações Operacionais (Ordens de Serviço & Viagens)
          </h2>
          <Link
            to="/operacao/ordens-servico"
            className="text-xs text-primary hover:underline font-semibold flex items-center gap-1"
          >
            Ver todas as OS
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Card Ordens de Serviço */}
          <Card className="border-border bg-card">
            <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-primary" />
                <CardTitle className="text-sm font-bold">Ordens de Serviço em Aberto</CardTitle>
              </div>
              <Badge variant="outline" className="text-xs">
                {osPendentes.length} pendentes
              </Badge>
            </CardHeader>
            <CardContent className="p-4 pt-0 divide-y divide-border">
              {osPendentes.map((os) => (
                <div key={os.id} className="py-3 flex items-center justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-foreground">{os.numero}</span>
                      <StatePill state={os.estado} size="sm" />
                    </div>
                    <p className="text-xs font-medium text-foreground truncate">{os.clienteNome}</p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {os.veiculoOuPlaca}
                    </p>
                  </div>

                  <div className="text-right space-y-1.5 shrink-0">
                    <div className="text-xs font-bold text-foreground tnum">
                      {formatCurrency(os.valorTotal)}
                    </div>
                    <NextAction
                      label={os.estado === 'aberta' ? 'Iniciar OS' : 'Concluir OS'}
                      variant={os.estado === 'aberta' ? 'amber' : 'primary'}
                      size="sm"
                      onClick={() => navigate('/operacao/ordens-servico')}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Card Viagens em Andamento */}
          <Card className="border-border bg-card">
            <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-primary" />
                <CardTitle className="text-sm font-bold">Viagens & Despesas em Trânsito</CardTitle>
              </div>
              <Badge variant="outline" className="text-xs">
                {viagensPendentes.length} ativas
              </Badge>
            </CardHeader>
            <CardContent className="p-4 pt-0 divide-y divide-border">
              {viagensPendentes.map((vg) => (
                <div key={vg.id} className="py-3 flex items-center justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-foreground">{vg.codigo}</span>
                      <StatePill state={vg.estado} size="sm" />
                    </div>
                    <p className="text-xs font-medium text-foreground truncate">
                      {vg.origem} → {vg.destino}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {vg.motoristaNome} • Placa {vg.veiculoPlaca}
                    </p>
                  </div>

                  <div className="text-right space-y-1.5 shrink-0">
                    <div className="text-[11px] text-muted-foreground">
                      Adiant:{' '}
                      <span className="font-semibold text-foreground tnum">
                        {formatCurrency(vg.adiantamento)}
                      </span>
                    </div>
                    <NextAction
                      label={vg.estado === 'Planejada' ? 'Iniciar viagem' : 'Acompanhar despesas'}
                      variant={vg.estado === 'Planejada' ? 'amber' : 'outline'}
                      size="sm"
                      onClick={() => navigate('/operacao/viagens')}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
