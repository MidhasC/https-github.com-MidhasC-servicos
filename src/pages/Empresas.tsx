import { useNavigate } from 'react-router-dom'
import { useMockStore } from '@/hooks/useMockStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Building2, ArrowRight, ShieldCheck, MapPin, Briefcase } from 'lucide-react'
import { toast } from 'sonner'

export default function Empresas() {
  const navigate = useNavigate()
  const { state, store } = useMockStore()

  const handleSelectCompany = (companyId: string, nome: string) => {
    store.setActiveCompany(companyId)
    toast.success(`Empresa ${nome} selecionada com sucesso!`)
    navigate('/inicio')
  }

  return (
    <div className="min-h-dvh flex items-center justify-center p-4 sm:p-8 bg-muted/30">
      <div className="w-full max-w-3xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            Vínculos Ativos Autorizados
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-foreground">
            Escolha a Empresa para Operar
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-lg mx-auto">
            Sua conta possui vínculo ativo com as seguintes empresas. Você acessará apenas as
            funções e dados autorizados para cada organização.
          </p>
        </div>

        {/* Company Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {state.companies.map((comp) => {
            const isSelected = comp.id === state.activeCompanyId

            return (
              <Card
                key={comp.id}
                className={`relative transition-all duration-200 hover:shadow-elevation flex flex-col justify-between border-2 ${
                  isSelected
                    ? 'border-primary ring-2 ring-primary/20 bg-card'
                    : 'border-border hover:border-primary/40 bg-card'
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                      <Building2 className="w-5 h-5" />
                    </div>
                    {isSelected ? (
                      <Badge className="bg-primary text-primary-foreground text-[10px]">
                        Ativa no Momento
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="text-[10px] text-emerald-600 border-emerald-500/30"
                      >
                        Vínculo Ativo
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-sm font-bold text-foreground leading-snug line-clamp-2">
                    {comp.nome}
                  </CardTitle>
                  <CardDescription className="text-xs tnum text-muted-foreground">
                    CNPJ: {comp.cnpj}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0 space-y-3">
                  <div className="space-y-1.5 text-xs text-muted-foreground border-t border-border pt-3">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="truncate">{comp.cidadeUf}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="truncate">{comp.segmento}</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => handleSelectCompany(comp.id, comp.nome)}
                    className={`w-full text-xs font-semibold h-9 ${
                      isSelected
                        ? 'bg-[#0E7C7B] hover:bg-[#0C6766] text-white'
                        : 'bg-muted hover:bg-primary hover:text-white text-foreground'
                    }`}
                  >
                    {isSelected ? 'Continuar com Esta' : 'Entrar nesta Empresa'}
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Informative footer */}
        <div className="p-3.5 rounded-lg bg-card border border-border text-xs text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground">Deseja vincular outra empresa?</span>
            <span>Solicite o convite ao proprietário ou administrador.</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/inicio')}
            className="text-xs text-primary font-medium"
          >
            Acessar painel direto →
          </Button>
        </div>
      </div>
    </div>
  )
}
