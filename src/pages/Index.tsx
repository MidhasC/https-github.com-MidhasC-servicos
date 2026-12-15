import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { ShieldCheck, Truck, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react'

export default function Index() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('rodrigo.medeiros@midhas.com.br')
  const [password, setPassword] = useState('••••••••••')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: { email?: string; password?: string } = {}

    if (!email.trim()) {
      nextErrors.email = 'Informe seu e-mail cadastrado'
    } else if (!email.includes('@')) {
      nextErrors.email = 'Informe um e-mail válido (ex: nome@empresa.com.br)'
    }

    if (!password.trim()) {
      nextErrors.password = 'Informe sua senha de acesso'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setIsLoading(true)

    // Simulate entry authorization and bond check
    setTimeout(() => {
      setIsLoading(false)
      toast.success('Acesso autorizado! Escolha a empresa para operar.')
      navigate('/empresas')
    }, 450)
  }

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-background">
      {/* LEFT BRAND PANEL (DESKTOP) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#0B3838] via-[#0E4B4A] to-[#0E7C7B] text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Subtle decorative background circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#14B8A6]/10 blur-3xl pointer-events-none" />

        {/* Top Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#14B8A6] to-[#0E7C7B] flex items-center justify-center font-black text-white text-2xl shadow-xl border border-white/20">
            M
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-wider text-white">MIDHAS</h1>
            <p className="text-xs text-teal-200 tracking-widest font-semibold uppercase">
              GESTÃO INTEGRADA
            </p>
          </div>
        </div>

        {/* Main Value Proposition */}
        <div className="relative z-10 max-w-lg space-y-6 my-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-teal-200 text-xs font-semibold backdrop-blur border border-white/10">
            <Truck className="w-3.5 h-3.5 text-[#14B8A6]" />
            Movimento e Controle Operacional
          </div>
          <h2 className="text-3xl xl:text-4xl font-extrabold text-white leading-tight">
            Gestão operacional e financeira para serviços, transporte e frotas.
          </h2>
          <p className="text-teal-100/80 text-sm leading-relaxed">
            Uma única identidade pensada para o escritório e o campo: conferência ágil de documentos
            no Monitor, conciliação bancária precisa e controle total de viagens e ordens de
            serviço.
          </p>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
            <div>
              <div className="text-xl font-black text-white">3 em 1</div>
              <div className="text-xs text-teal-200/70">Escritório, portal e celular</div>
            </div>
            <div>
              <div className="text-xl font-black text-[#E8940A]">3 toques</div>
              <div className="text-xs text-teal-200/70">Comprovante do campo</div>
            </div>
            <div>
              <div className="text-xl font-black text-[#14B8A6]">100%</div>
              <div className="text-xs text-teal-200/70">Conciliação orientada</div>
            </div>
          </div>
        </div>

        {/* Bottom Security / Trust Notice */}
        <div className="relative z-10 flex items-center gap-2 text-xs text-teal-200/70">
          <ShieldCheck className="w-4 h-4 text-[#14B8A6]" />
          <span>Ambiente protegido com isolamento por vínculos ativos e papéis autorizados.</span>
        </div>
      </div>

      {/* RIGHT SIGN-IN FORM PANEL */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-16">
        <div className="w-full max-w-md space-y-6">
          {/* Mobile Header Branding */}
          <div className="lg:hidden flex items-center gap-2.5 mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#0E7C7B] flex items-center justify-center font-black text-white text-lg">
              M
            </div>
            <div>
              <h1 className="text-lg font-black text-foreground">MIDHAS Gestão</h1>
              <p className="text-[11px] text-muted-foreground">Serviços, Transporte & Frotas</p>
            </div>
          </div>

          <Card className="border-border shadow-elevation">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-2xl font-black tracking-tight text-foreground">
                Entrar no sistema
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Acesse com seu e-mail corporativo para gerenciar suas empresas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs font-semibold">
                    E-mail corporativo{' '}
                    <span aria-hidden="true" className="text-destructive">
                      *
                    </span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="username"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ex: rodrigo.medeiros@midhas.com.br"
                    className={
                      errors.email ? 'border-destructive focus-visible:ring-destructive' : ''
                    }
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs text-destructive font-medium mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="senha" className="text-xs font-semibold">
                      Senha de acesso{' '}
                      <span aria-hidden="true" className="text-destructive">
                        *
                      </span>
                    </Label>
                    <button
                      type="button"
                      onClick={() =>
                        toast.info(
                          'Para redefinir sua senha, solicite ao administrador da sua empresa.',
                        )
                      }
                      className="text-xs text-primary hover:underline font-medium"
                    >
                      Esqueci minha senha
                    </button>
                  </div>
                  <div className="relative">
                    <Input
                      id="senha"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Sua senha secreta"
                      className={`pr-10 ${errors.password ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                      className="absolute right-0 top-0 h-full w-10 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                  {errors.password && (
                    <p role="alert" className="text-xs text-destructive font-medium mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#0E7C7B] hover:bg-[#0C6766] text-white font-semibold h-11 text-sm shadow-md mt-2 transition-all active:scale-[0.99]"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Entrando…
                    </>
                  ) : (
                    <>
                      Entrar no MIDHAS
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>

              {/* Activation link */}
              <div className="mt-6 pt-5 border-t border-border text-center text-xs text-muted-foreground space-y-2">
                <p>
                  Não tem conta ou recebeu um convite?{' '}
                  <Link to="/ativacao" className="font-bold text-primary hover:underline">
                    Ativar conta agora
                  </Link>
                </p>
                <div className="p-2.5 rounded-md bg-muted/60 text-[11px] text-muted-foreground">
                  <strong>Conta demonstração pré-carregada:</strong> Rodrigo Medeiros (Gestor com
                  acesso a 3 empresas).
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} MIDHAS Sistemas. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </div>
  )
}
