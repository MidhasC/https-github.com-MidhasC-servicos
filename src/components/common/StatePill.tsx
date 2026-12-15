import { cn } from '@/lib/utils'
import type { DocumentState } from '@/types'
import {
  Inbox,
  Search,
  Hourglass,
  CheckCircle2,
  XCircle,
  Copy,
  Clock,
  AlertTriangle,
} from 'lucide-react'

export interface StatePillProps {
  state:
    | DocumentState
    | 'aberta'
    | 'em execução'
    | 'concluída'
    | 'cancelada'
    | 'Planejada'
    | 'Em trânsito'
    | 'Concluída'
    | 'Cancelada'
    | 'Em aberto'
    | 'Agendado'
    | 'Pago'
    | 'Recebido'
    | 'Vencido'
    | 'Vigente'
    | 'A vencer'
    | 'Encerrado'
    | 'draft'
    | 'enviado'
    | 'aprovado'
    | 'convertido'
    | 'Emitido'
    | 'Entregue'
    | 'Em conciliação'
    | 'Conciliado'
    | 'divergente'
    | 'pendente'
    | 'conciliado'
    | 'Ativo'
    | 'Inativo'
  className?: string
  showIcon?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function StatePill({ state, className, showIcon = true, size = 'md' }: StatePillProps) {
  let bg = 'bg-muted text-muted-foreground border-border'
  let label: string = state
  let Icon = Clock

  switch (state) {
    // Monitor Document States
    case 'Recebido':
      bg =
        'bg-[#EAF3FB] text-[#2E7CC4] border-[#2E7CC4]/20 dark:bg-[#2E7CC4]/20 dark:text-[#63B3ED]'
      label = 'Recebido'
      Icon = Inbox
      break
    case 'Em conferência':
      bg =
        'bg-[#E6F2F2] text-[#0E7C7B] border-[#0E7C7B]/25 dark:bg-[#0E7C7B]/20 dark:text-[#14B8A6]'
      label = 'Em conferência'
      Icon = Search
      break
    case 'Aguardando efetivação':
      bg =
        'bg-[#FCF3E2] text-[#B87103] border-[#E8940A]/30 dark:bg-[#E8940A]/20 dark:text-[#F6AD55]'
      label = 'Aguardando efetivação'
      Icon = Hourglass
      break
    case 'Efetivado':
    case 'conciliado':
    case 'Conciliado':
    case 'Pago':
    case 'concluída':
    case 'Concluída':
    case 'aprovado':
    case 'convertido':
    case 'Entregue':
    case 'Ativo':
      bg =
        'bg-[#E7F6EF] text-[#1E9E6A] border-[#1E9E6A]/25 dark:bg-[#1E9E6A]/20 dark:text-[#48BB78]'
      label =
        state === 'concluída' || state === 'Concluída'
          ? 'Concluída'
          : state === 'conciliado' || state === 'Conciliado'
            ? 'Conciliado'
            : state === 'aprovado'
              ? 'Aprovado'
              : state === 'convertido'
                ? 'Convertido'
                : state
      Icon = CheckCircle2
      break
    case 'Rejeitado':
    case 'Vencido':
    case 'cancelada':
    case 'Cancelada':
    case 'Inativo':
      bg =
        'bg-[#FBEAEA] text-[#D64545] border-[#D64545]/25 dark:bg-[#D64545]/20 dark:text-[#FC8181]'
      label =
        state === 'cancelada' || state === 'Cancelada'
          ? 'Cancelada'
          : state === 'Vencido'
            ? 'Vencido'
            : state
      Icon = XCircle
      break
    case 'Duplicado':
      bg =
        'bg-[#F1ECFA] text-[#7A5CC5] border-[#7A5CC5]/25 dark:bg-[#7A5CC5]/20 dark:text-[#B794F4]'
      label = 'Duplicado'
      Icon = Copy
      break
    case 'divergente':
      bg =
        'bg-[#FCF3E2] text-[#B87103] border-[#E8940A]/30 dark:bg-[#E8940A]/20 dark:text-[#F6AD55]'
      label = 'Divergente'
      Icon = AlertTriangle
      break
    case 'em execução':
    case 'Em trânsito':
    case 'Em conciliação':
      bg =
        'bg-[#E6F2F2] text-[#0E7C7B] border-[#0E7C7B]/25 dark:bg-[#0E7C7B]/20 dark:text-[#14B8A6]'
      label = state === 'em execução' ? 'Em execução' : state
      Icon = Search
      break
    case 'aberta':
    case 'Em aberto':
    case 'Planejada':
    case 'draft':
    case 'pendente':
      bg =
        'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
      label =
        state === 'aberta'
          ? 'Aberta'
          : state === 'draft'
            ? 'Rascunho'
            : state === 'pendente'
              ? 'Pendente'
              : state
      Icon = Clock
      break
    case 'Agendado':
    case 'enviado':
    case 'A vencer':
    case 'Emitido':
    case 'Vigente':
      bg =
        'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950 dark:text-sky-300 dark:border-sky-800'
      label = state === 'enviado' ? 'Enviado' : state
      Icon = Clock
      break
    default:
      label = String(state)
  }

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs font-medium px-2.5 py-1 gap-1.5',
    lg: 'text-sm font-semibold px-3 py-1.5 gap-2',
  }[size]

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border transition-colors',
        sizeClasses,
        bg,
        className,
      )}
    >
      {showIcon && <Icon className={cn(size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5', 'shrink-0')} />}
      <span className="truncate">{label}</span>
    </span>
  )
}
