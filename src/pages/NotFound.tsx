import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { AlertCircle, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-dvh flex items-center justify-center p-6 bg-background">
      <div className="max-w-md w-full text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center font-black text-2xl">
          404
        </div>
        <h1 className="text-2xl font-black text-foreground">Página Não Encontrada</h1>
        <p className="text-xs text-muted-foreground leading-relaxed">
          A rota solicitada não existe ou foi movida na nova estrutura do MIDHAS Gestão.
        </p>
        <div className="pt-2">
          <Button asChild size="sm" className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs">
            <Link to="/inicio">
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
              Voltar ao Início
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
