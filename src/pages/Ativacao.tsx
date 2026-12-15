import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Building2, CheckCircle2, ArrowRight, Shield } from 'lucide-react'

export default function Ativacao() {
  const navigate = useNavigate()
  const [etapa, setEtapa] = useState<'dados' | 'sucesso'>('dados')
  const [nome, setNome] = useState('')
  const [cnpj, setCnpj] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [codigoConvite, setCodigoConvite] = useState('MIDHAS-DEMO-2025')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (!nome.trim()) err.nome = 'Informe a razão social ou nome da sua empresa'
    if (!cnpj.trim()) err.cnpj = 'Informe o CNPJ da empresa'
    if (!email.trim() || !email.includes('@')) err.email = 'Informe um e-mail corporativo válido'
    if (!senha.trim() || senha.length < 6) err.senha = 'Crie uma senha de pelo menos 6 caracteres'

    if (Object.keys(err).length > 0) {
      setErrors(err)
      return
    }

    setErrors({})
    setEtapa('sucesso')
    toast.success('Empresa e conta ativadas com sucesso!')
  }

  return (
    <div className="min-h-dvh flex items-center justify-center p-4 bg-muted/30">
      <div className="w-full max-w-lg space-y-4">
        {/* Header */}
        <div className="text-center space-y-1">
          <Link to="/" className="inline-flex items-center gap-2 font-black text-xl text-primary">
            <span className="w-8 h-8 rounded-lg bg-[#0E7C7B] text-white flex items-center justify-center text-sm font-black">
              M
            </span>
            MIDHAS Gestão
          </Link>
          <p className="text-xs text-muted-foreground">
            Ativação de nova empresa e primeiro acesso seguro
          </p>
        </div>

        <Card className="border-border shadow-elevation">
          {etapa === 'dados' ? (
            <>
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  Ativar Conta e Empresa
                </CardTitle>
                <CardDescription className="text-xs">
                  Preencha os dados da sua empresa para criar os vínculos operacionais e financeiros
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                  <div className="space-y-1">
                    <Label htmlFor="nome" className="text-xs font-semibold">
                      Razão Social / Nome da Empresa <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="nome"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="ex: Transportadora Rota Sul Ltda"
                      className={errors.nome ? 'border-destructive' : ''}
                    />
                    {errors.nome && <p className="text-xs text-destructive">{errors.nome}</p>}
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="cnpj" className="text-xs font-semibold">
                      CNPJ da Empresa <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="cnpj"
                      value={cnpj}
                      onChange={(e) => setCnpj(e.target.value)}
                      placeholder="00.000.000/0000-00"
                      className={errors.cnpj ? 'border-destructive' : ''}
                    />
                    {errors.cnpj && <p className="text-xs text-destructive">{errors.cnpj}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label htmlFor="email" className="text-xs font-semibold">
                        E-mail do Administrador <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@empresa.com.br"
                        className={errors.email ? 'border-destructive' : ''}
                      />
                      {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="senha" className="text-xs font-semibold">
                        Criar Senha de Acesso <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="senha"
                        type="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        placeholder="Mínimo 6 caracteres"
                        className={errors.senha ? 'border-destructive' : ''}
                      />
                      {errors.senha && <p className="text-xs text-destructive">{errors.senha}</p>}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="codigo" className="text-xs font-semibold">
                      Código de Convite / Ativação
                    </Label>
                    <Input
                      id="codigo"
                      value={codigoConvite}
                      onChange={(e) => setCodigoConvite(e.target.value)}
                      placeholder="MIDHAS-XXXX"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#0E7C7B] hover:bg-[#0C6766] text-white font-semibold mt-2 h-10"
                  >
                    Concluir Ativação e Acessar
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>

                  <div className="text-center pt-2">
                    <Link to="/login" className="text-xs text-muted-foreground hover:text-primary">
                      Já possui conta ativada? Voltar ao login
                    </Link>
                  </div>
                </form>
              </CardContent>
            </>
          ) : (
            <CardContent className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black text-foreground">Conta e Vínculo Ativados!</h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                  Sua empresa foi configurada com sucesso. Agora escolha a empresa para iniciar suas
                  atividades de gestão.
                </p>
              </div>

              <div className="pt-2">
                <Button
                  onClick={() => navigate('/empresas')}
                  className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white font-semibold"
                >
                  Ir para Escolha da Empresa
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          )}
        </Card>

        <div className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-primary" />
          <span>Regras de negócio: vínculos ativos e isolamento de permissões garantidos.</span>
        </div>
      </div>
    </div>
  )
}
