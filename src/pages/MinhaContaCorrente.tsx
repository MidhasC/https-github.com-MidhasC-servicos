import { useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { CreditCard, ArrowDownRight, ArrowUpRight, Send, HelpCircle } from 'lucide-react'

export default function MinhaContaCorrente() {
  const { state } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  useEffect(() => {
    document.title = 'Minha Conta Corrente | MIDHAS Campo'
    setHelpInfo({
      titulo: 'Minha Conta Corrente do Colaborador',
      paraQueServe:
        'Espelho do saldo pessoal de adiantamentos de viagem, diárias recebidas e ressarcimentos da empresa.',
    })
  }, [setHelpInfo])

  const extratoColaborador = [
    {
      data: '2025-05-10',
      desc: 'Adiantamento Viagem Curitiba x Santos',
      valor: 2500.0,
      tipo: 'credito',
    },
    {
      data: '2025-05-10',
      desc: 'Abastecimento Posto Estrela (Comprovante doc-101)',
      valor: 1480.0,
      tipo: 'debito',
    },
    {
      data: '2025-05-12',
      desc: 'Pedágio e Refeição (Comprovante doc-102)',
      valor: 345.5,
      tipo: 'debito',
    },
  ]

  const saldoAtual = 2500.0 - 1480.0 - 345.5

  return (
    <div className="space-y-4 max-w-xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
          Minha Conta Corrente
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          {state.currentUser.nome} • Saldo em trânsito e prestação de contas
        </p>
      </div>

      <Card className="border-border bg-gradient-to-br from-[#0E7C7B] to-[#0B3838] text-white p-5 rounded-2xl shadow-elevation">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-teal-200" />
            <span className="text-xs font-semibold text-teal-100 uppercase tracking-wider">
              Saldo Disponível em Mãos
            </span>
          </div>
          <Badge className="bg-white/20 text-white text-[10px]">Ativo</Badge>
        </div>

        <div className="text-3xl font-black tnum mb-1">{formatCurrency(saldoAtual)}</div>
        <p className="text-xs text-teal-100/70">
          Valor restante a prestar contas no retorno à base
        </p>
      </Card>

      <div className="flex items-center justify-between pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-foreground">
          Movimentações Recentes
        </h2>
        <Button
          size="sm"
          variant="outline"
          onClick={() => (window.location.href = '/enviar-comprovante')}
          className="text-xs text-primary border-primary/30"
        >
          <Send className="w-3 h-3 mr-1" />
          Prestar Conta
        </Button>
      </div>

      <Card className="border-border divide-y divide-border">
        {extratoColaborador.map((item, idx) => (
          <div key={idx} className="p-3.5 flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <div className="font-semibold text-foreground">{item.desc}</div>
              <div className="text-[11px] text-muted-foreground">{formatDateBR(item.data)}</div>
            </div>
            <div
              className={`font-black tnum text-sm ${
                item.tipo === 'credito'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {item.tipo === 'credito' ? '+' : '-'} {formatCurrency(item.valor)}
            </div>
          </div>
        ))}
      </Card>
    </div>
  )
}
