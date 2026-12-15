import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'
import type { DocumentState } from '@/types'

interface StateStepperProps {
  currentState: DocumentState
  className?: string
}

const STEPS: { key: DocumentState; label: string; number: number }[] = [
  { key: 'Recebido', label: '1. Recebido', number: 1 },
  { key: 'Em conferência', label: '2. Em conferência', number: 2 },
  { key: 'Aguardando efetivação', label: '3. Aguardando efetivação', number: 3 },
  { key: 'Efetivado', label: '4. Efetivado', number: 4 },
]

export function StateStepper({ currentState, className }: StateStepperProps) {
  const isBranch = currentState === 'Rejeitado' || currentState === 'Duplicado'

  const getStepIndex = (state: DocumentState): number => {
    switch (state) {
      case 'Recebido':
        return 0
      case 'Em conferência':
        return 1
      case 'Aguardando efetivação':
        return 2
      case 'Efetivado':
        return 3
      default:
        return 1
    }
  }

  const currentIndex = getStepIndex(currentState)

  return (
    <div className={cn('w-full py-2', className)}>
      {isBranch ? (
        <div
          className={cn(
            'p-3 rounded-lg border text-sm flex items-center justify-between',
            currentState === 'Rejeitado'
              ? 'bg-[#FBEAEA] border-[#D64545]/30 text-[#D64545]'
              : 'bg-[#F1ECFA] border-[#7A5CC5]/30 text-[#7A5CC5]',
          )}
        >
          <div className="font-semibold">
            {currentState === 'Rejeitado' ? 'Documento Rejeitado' : 'Documento Duplicado'}
          </div>
          <span className="text-xs font-normal">
            {currentState === 'Rejeitado'
              ? 'Conferência recusada. O colaborador pode reenviar.'
              : 'Detectado documento já existente no sistema.'}
          </span>
        </div>
      ) : (
        <div className="relative flex items-center justify-between">
          {/* Connecting line */}
          <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-border -z-0" />
          <div
            className="absolute left-4 top-1/2 -translate-y-1/2 h-1 bg-primary transition-all duration-300 -z-0"
            style={{ width: `${(currentIndex / (STEPS.length - 1)) * 100}%` }}
          />

          {STEPS.map((step, idx) => {
            const isCompleted = idx < currentIndex || currentState === 'Efetivado'
            const isCurrent = idx === currentIndex && currentState !== 'Efetivado'

            return (
              <div
                key={step.key}
                className="flex flex-col items-center gap-1 z-10 bg-background px-1.5"
              >
                <div
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all border-2',
                    isCompleted && 'bg-[#1E9E6A] border-[#1E9E6A] text-white shadow-sm',
                    isCurrent &&
                      'bg-primary border-primary text-primary-foreground ring-4 ring-primary/20 scale-105',
                    !isCompleted && !isCurrent && 'bg-card border-border text-muted-foreground',
                  )}
                >
                  {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : step.number}
                </div>
                <span
                  className={cn(
                    'text-[11px] font-medium hidden sm:inline whitespace-nowrap',
                    isCurrent ? 'text-primary font-semibold' : 'text-muted-foreground',
                  )}
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
