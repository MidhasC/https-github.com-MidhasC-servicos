import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  HelpCircle,
  Inbox,
  TrendingUp,
  RefreshCw,
  FileSpreadsheet,
  Wrench,
  Truck,
  CheckCheck,
  Building2,
  ShieldCheck,
  Send,
  BookOpen,
  ArrowRight,
} from 'lucide-react'

export default function Ajuda() {
  const { openHelp } = useScreenHelp()

  useEffect(() => {
    document.title = 'Central de Ajuda | MIDHAS Gestão'
  }, [])

  const modulos = [
    {
      nome: 'Monitor de Lançamentos',
      beneficio:
        'Receba comprovantes do campo em tempo real e realize conferência humana do documento original antes de efetivar.',
      paraQueServe:
        'Evita lançamentos duplicados, audita notas e abastecimentos do campo e avança o estado com checklist.',
      rota: '/monitor',
      icon: Inbox,
    },
    {
      nome: 'Extratos & Conciliação Guiada',
      beneficio:
        'Garante que cada centavo do extrato bancário coincida com um registro financeiro real.',
      paraQueServe:
        'Identifica divergências, sugere correspondências com IA/regras e fecha o mês sem furos de caixa.',
      rota: '/financeiro/extratos',
      icon: RefreshCw,
    },
    {
      nome: 'Importar Planilha em 3 Passos',
      beneficio:
        'Aproveite as planilhas Excel/CSV que sua equipe já utiliza sem retrabalho manual.',
      paraQueServe:
        'Mapeia colunas ao vivo, pula linhas com valores inválidos e consolida tudo no livro caixa.',
      rota: '/financeiro/importar',
      icon: FileSpreadsheet,
    },
    {
      nome: 'Ordens de Serviço (OS)',
      beneficio:
        'Organiza serviços mecânicos e frotas: Aberta → Em execução → Concluída com fotos e impressão em PDF.',
      paraQueServe:
        'Mantém o cliente informado, orça peças e serviços e gera comprovação fotográfica.',
      rota: '/operacao/ordens-servico',
      icon: Wrench,
    },
    {
      nome: 'Viagens & Frota',
      beneficio:
        'Acompanha a rota em trânsito, adiantamentos e despesas comprovadas pelos motoristas.',
      paraQueServe: 'Calcula o saldo da conta corrente do colaborador e fecha fretes com precisão.',
      rota: '/operacao/viagens',
      icon: Truck,
    },
    {
      nome: 'Enviar Comprovante (3 toques)',
      beneficio:
        'Interface ultrarrápida para celulares em campo enviarem recibos em poucos segundos.',
      paraQueServe:
        'Empresa → Arquivo → Confirmação com animação. Sem formulários longos ou lentidão.',
      rota: '/enviar-comprovante',
      icon: Send,
    },
    {
      nome: 'Fechamento & Pacote Contador',
      beneficio:
        'Audita pendências e exporta um arquivo ZIP completo com todos os lançamentos do mês.',
      paraQueServe:
        'Economiza dias de trabalho da controladoria na entrega de obrigações contábeis e fiscais.',
      rota: '/fechamento',
      icon: CheckCheck,
    },
  ]

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
            Central de Ajuda • Dois Modos de Aprendizado
          </h1>
          <Badge className="bg-[#0E7C7B] text-white text-xs">Visão Geral & Ajuda na Tela</Badge>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          Entenda o benefício rápido de cada recurso ou consulte o guia na própria tela usando o
          ícone de interrogação (?)
        </p>
      </div>

      {/* Two Modes Explanation Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-primary/30 bg-primary/5 p-4 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-primary">
            <BookOpen className="w-4 h-4" />
            Modo 1: Visão Geral de Benefícios (Para que serve)
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Consulte a lista abaixo para entender de forma resumida o propósito de cada módulo do
            MIDHAS e o ganho que ele traz para sua operação.
          </p>
        </Card>

        <Card className="border-amber-300 dark:border-amber-900/40 bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-amber-800 dark:text-amber-300">
            <HelpCircle className="w-4 h-4" />
            Modo 2: Ajuda Contextual na Tela (Como usar)
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Em qualquer tela do sistema, clique no ícone de interrogação <strong>(?)</strong> no
            cabeçalho para abrir a gaveta lateral com o passo a passo exato daquela ferramenta.
          </p>
        </Card>
      </div>

      {/* Benefits List */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
          Recursos do Sistema & Benefício Imediato
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {modulos.map((m) => {
            const Icon = m.icon
            return (
              <Card
                key={m.nome}
                className="border-border hover:shadow-subtle transition-all flex flex-col justify-between"
              >
                <CardHeader className="p-4 pb-2">
                  <div className="flex items-center gap-2.5 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                      <Icon className="w-4 h-4" />
                    </div>
                    <CardTitle className="text-sm font-bold">{m.nome}</CardTitle>
                  </div>
                  <CardDescription className="text-xs font-semibold text-foreground">
                    {m.beneficio}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-4 pt-0 space-y-3">
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    <strong>Para que serve:</strong> {m.paraQueServe}
                  </p>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="w-full text-xs text-primary border-primary/25"
                  >
                    <Link to={m.rota}>
                      Acessar {m.nome}
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
