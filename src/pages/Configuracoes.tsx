import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useMockStore } from '@/hooks/useMockStore'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Settings, Download, Building2, Users, Shield, Laptop, CheckCircle2 } from 'lucide-react'

export default function Configuracoes() {
  const [searchParams] = useSearchParams()
  const tabParam = searchParams.get('tab') || 'empresa'
  const [tab, setTab] = useState<'empresa' | 'usuarios' | 'instalador'>(
    tabParam === 'instalador' ? 'instalador' : 'empresa',
  )

  const { activeCompany, state } = useMockStore()

  useEffect(() => {
    document.title = 'Configurações & Instalador | MIDHAS Gestão'
  }, [])

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
          Configurações do Sistema
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          {activeCompany.nome} • Parâmetros corporativos, controle de acesso e aplicativo desktop
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <Button
          variant={tab === 'empresa' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setTab('empresa')}
          className={`text-xs ${tab === 'empresa' ? 'bg-[#0E7C7B] text-white' : ''}`}
        >
          <Building2 className="w-3.5 h-3.5 mr-1.5" />
          Perfil da Empresa
        </Button>
        <Button
          variant={tab === 'usuarios' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setTab('usuarios')}
          className={`text-xs ${tab === 'usuarios' ? 'bg-[#0E7C7B] text-white' : ''}`}
        >
          <Users className="w-3.5 h-3.5 mr-1.5" />
          Usuários & Permissões
        </Button>
        <Button
          variant={tab === 'instalador' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setTab('instalador')}
          className={`text-xs ${tab === 'instalador' ? 'bg-[#0E7C7B] text-white' : ''}`}
        >
          <Download className="w-3.5 h-3.5 mr-1.5" />
          Instalador Windows
        </Button>
      </div>

      {/* TAB 1: EMPRESA */}
      {tab === 'empresa' && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-sm font-bold">Dados da Organização Ativa</CardTitle>
            <CardDescription className="text-xs">
              Informações fiscais e cadastrais vinculadas aos extratos e conciliações
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <Label className="font-semibold">Razão Social</Label>
                <Input
                  defaultValue={activeCompany.razaoSocial}
                  maxLength={120}
                  autoComplete="organization"
                  className="text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label className="font-semibold">Nome Fantasia</Label>
                <Input
                  defaultValue={activeCompany.nome}
                  maxLength={80}
                  autoComplete="organization"
                  className="text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label className="font-semibold">CNPJ</Label>
                <Input defaultValue={activeCompany.cnpj} className="text-xs tnum" readOnly />
              </div>
              <div className="space-y-1">
                <Label className="font-semibold">Localização / Cidade</Label>
                <Input defaultValue={activeCompany.cidadeUf} maxLength={60} className="text-xs" />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <Button
                size="sm"
                onClick={() => toast.success('Configurações da empresa salvas com sucesso!')}
                className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs font-semibold"
              >
                Salvar Alterações
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* TAB 2: USUÁRIOS E PERMISSÕES */}
      {tab === 'usuarios' && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-sm font-bold">Usuários Autorizados</CardTitle>
            <CardDescription className="text-xs">
              Controle de papéis e funções autorizadas por empresa com vínculo ativo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border border-border flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={state.currentUser.avatarUrl}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-foreground">{state.currentUser.nome}</div>
                  <div className="text-muted-foreground">{state.currentUser.email}</div>
                  <div className="text-primary font-semibold text-[11px]">
                    {state.currentUser.perfil}
                  </div>
                </div>
              </div>
              <Badge className="bg-primary/20 text-primary border-primary/30 text-[10px]">
                Administrador Geral
              </Badge>
            </div>

            <div className="p-3 rounded-lg border border-border flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-foreground">Carlos Eduardo Santos</div>
                <div className="text-muted-foreground">carlos.motorista@midhas.com.br</div>
                <div className="text-muted-foreground text-[11px]">
                  Motorista Operacional • CNH E
                </div>
              </div>
              <Badge variant="outline" className="text-[10px]">
                Funções de Campo (Viagens & Envio)
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* TAB 3: INSTALADOR WINDOWS */}
      {tab === 'instalador' && (
        <Card className="border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Laptop className="w-5 h-5 text-primary" />
              <CardTitle className="text-sm font-bold">
                Instalador Windows para Escritório
              </CardTitle>
            </div>
            <CardDescription className="text-xs">
              Instale o aplicativo desktop nativo para máquinas do setor financeiro e expedição
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-5 rounded-xl bg-muted/30 border border-border space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-foreground text-sm">
                    MIDHAS Gestão Desktop v3.4.0
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Para Windows 10 e Windows 11 (64-bit) • 78 MB
                  </div>
                </div>
                <Button
                  onClick={() => toast.success('Download do instalador MIDHAS-Setup.exe iniciado!')}
                  className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5 mr-1.5" />
                  Baixar Instalador Windows
                </Button>
              </div>

              <div className="pt-2 border-t border-border space-y-1.5 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground">
                  Instruções de Instalação na Máquina:
                </p>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>
                    Baixe o arquivo <code>MIDHAS-Setup.exe</code> acima.
                  </li>
                  <li>Execute o arquivo e aceite as permissões de rede corporativa.</li>
                  <li>Entre com o mesmo e-mail e senha corporativos utilizados no portal.</li>
                  <li>
                    A sincronização de notas fiscais locais e pastas de escaneamento será ativada
                    automaticamente.
                  </li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
