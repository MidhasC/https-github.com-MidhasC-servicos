import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

export interface NextActionProps {
  label: string
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
  variant?: 'amber' | 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'default' | 'lg'
  className?: string
  icon?: ReactNode
}

/**
 * Reusable Next Action component.
 * Principle: The user always knows the single next step to complete the job.
 * Amber (#E8940A) is reserved exclusively for next actions / pending attention.
 */
export function NextAction({
  label,
  onClick,
  disabled = false,
  variant = 'amber',
  size = 'sm',
  className,
  icon,
}: NextActionProps) {
  const isAmber = variant === 'amber'

  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={disabled}
      size={size}
      className={cn(
        'font-medium transition-transform active:scale-95 shadow-sm text-xs md:text-sm',
        isAmber &&
          'bg-[#E8940A] hover:bg-[#D68404] text-white border-transparent hover:shadow-md focus-visible:ring-[#E8940A]',
        variant === 'primary' &&
          'bg-primary hover:bg-primary/90 text-primary-foreground focus-visible:ring-primary',
        variant === 'outline' && 'border-primary/30 text-primary hover:bg-primary/10',
        variant === 'ghost' && 'hover:bg-muted text-foreground',
        className,
      )}
    >
      <span className="truncate">{label}</span>
      {icon ?? <ArrowRight className="w-3.5 h-3.5 ml-1.5 shrink-0" />}
    </Button>
  )
}
