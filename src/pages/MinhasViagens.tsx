import { useState, useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatePill } from '@/components/common/StatePill'
import { NextAction } from '@/components/common/NextAction'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { toast } from 'sonner'
import { Truck, MapPin, Calendar, CheckCircle2, Play, DollarSign, Send } from 'lucide-react'

export default function MinhasViagens() {
  const { state, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  // User trips
  const viagens = state.viagens.filter(
    (v) => v.motoristaNome.includes('Carlos') || v.motoristaNome.includes('Rodrigo'),
  )

  useEffect(() => {
    document.title = 'Minhas Viagens | MIDHAS Campo'
    setHelpInfo({
      titulo: 'Minhas Viagens (Motorista)',
      paraQueServe:
        'Acesso direto às viagens designadas ao colaborador, permitindo iniciar o percurso, registrar despesas e concluir o trajeto.',
      comoUsar: [
        'Toque em "Iniciar viagem" ao sair da base.',
        'Use "Enviar comprovante" para anexar despesas de diesel e pedágio em tempo real.',
        'Ao chegar ao destino e descarregar, toque em "Encerrar viagem".',
      ],
    })
  }, [setHelpInfo])

  const handleAction = (vId: string, atual: string) => {
    const next = atual === 'Planejada' ? 'Em trânsito' : 'Concluída'
    store.updateViagemState(vId, next as any)
    toast.success(`Status da viagem atualizado para: ${next}!`)
  }

  return (
    <div className="space-y-4 max-w-xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
          Minhas Viagens Designadas
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Suas rotas ativas, adiantamentos e prestação de contas
        </p>
      </div>

      <div className="space-y-3">
        {viagens.map((v) => {
          const isConcluida = v.estado === 'Concluída'

          return (
            <Card key={v.id} className="border-border bg-card">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-foreground">{v.codigo}</span>
                      <StatePill state={v.estado} size="sm" />
                    </div>
                    <div className="text-xs font-semibold text-primary mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {v.origem} → {v.destino}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    Placa: {v.veiculoPlaca}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs p-2.5 rounded-lg bg-muted/50">
                  <div>
                    <span className="text-muted-foreground text-[10px]">
                      Adiantamento recebido:
                    </span>
                    <div className="font-bold text-foreground tnum">
                      {formatCurrency(v.adiantamento)}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[10px]">Despesas enviadas:</span>
                    <div className="font-bold text-emerald-600 dark:text-emerald-400 tnum">
                      {formatCurrency(v.despesasComprovadas)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => (window.location.href = '/enviar-comprovante')}
                    className="text-xs h-8 text-primary border-primary/30"
                  >
                    <Send className="w-3 h-3 mr-1" />
                    Enviar despesa
                  </Button>

                  {!isConcluida ? (
                    <NextAction
                      label={v.estado === 'Planejada' ? 'Iniciar viagem' : 'Encerrar viagem'}
                      variant={v.estado === 'Planejada' ? 'amber' : 'primary'}
                      size="sm"
                      onClick={() => handleAction(v.id, v.estado)}
                    />
                  ) : (
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Viagem Encerrada
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
