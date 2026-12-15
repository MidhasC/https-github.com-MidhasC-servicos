import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatePill } from '@/components/common/StatePill'
import { toast } from 'sonner'
import {
  Send,
  Building2,
  Camera,
  FileText,
  Check,
  ArrowRight,
  UploadCloud,
  MessageCircle,
  RotateCcw,
} from 'lucide-react'
import type { DocumentType } from '@/types'

export default function EnviarComprovante() {
  const navigate = useNavigate()
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  // 3-taps mobile flow:
  // Step 1: Pick company (active bonds)
  // Step 2: Choose file / take photo + select type
  // Step 3: Confirmation screen with animated checkmark and state pill "Recebido"
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1)
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(activeCompany.id)
  const [docTipo, setDocTipo] = useState<DocumentType>('Cupom')
  const [fileName, setFileName] = useState('comprovante_posto_ipiranga.jpg')
  const [fileUrl, setFileUrl] = useState('https://img.usecurling.com/p/800/1000?q=receipt%20paper')
  const [createdDocId, setCreatedDocId] = useState<string>('')

  useEffect(() => {
    document.title = `Enviar Comprovante (3 toques) | MIDHAS Campo`
    setHelpInfo({
      titulo: 'Enviar Comprovante (Experiência Mobile de Campo)',
      paraQueServe:
        'Projetado especificamente para motoristas e operadores em campo enviarem recibos, tickets de pedágio e abastecimentos com o mínimo de toques.',
      comoUsar: [
        'Toque 1: Escolha a empresa de destino (cartões grandes).',
        'Toque 2: Selecione a foto tirada pela câmera ou arquivo PDF.',
        'Toque 3: Confirmação animada automática — o documento cai diretamente no Monitor com estado "Recebido".',
      ],
      dicaImportante:
        'Para maior rapidez em trânsito, a empresa também aceita envio direto pelo WhatsApp Business credenciado.',
    })
  }, [setHelpInfo])

  const handleSelectCompany = (compId: string) => {
    setSelectedCompanyId(compId)
    setCurrentStep(2)
  }

  const handleConfirmSend = () => {
    const newDoc = store.addDocumentFromMobile({
      empresaId: selectedCompanyId,
      tipo: docTipo,
      arquivoNome: fileName,
      arquivoUrl: fileUrl,
      remetente: state.currentUser.nome,
      valor: docTipo === 'Cupom' ? 180.5 : 850.0,
      emissor: 'Auto Posto & Conveniência Rota Sul',
      observacoes: 'Enviado diretamente pelo fluxo móvel de campo.',
    })

    setCreatedDocId(newDoc.id)
    setCurrentStep(3)
    toast.success('Documento enviado ao Monitor!')
  }

  const handleReset = () => {
    setCurrentStep(1)
    setCreatedDocId('')
  }

  const targetComp = state.companies.find((c) => c.id === selectedCompanyId) || activeCompany

  return (
    <div className="max-w-xl mx-auto space-y-4">
      {/* Title */}
      <div className="text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2">
          <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
            Enviar Comprovante
          </h1>
          <Badge className="bg-[#E8940A] text-white text-xs font-bold">3 Toques</Badge>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          Envio rápido de recibos e notas fiscais para o Monitor da central
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground px-2">
        <span className={currentStep === 1 ? 'text-primary font-bold' : ''}>1. Empresa</span>
        <span>→</span>
        <span className={currentStep === 2 ? 'text-primary font-bold' : ''}>2. Arquivo</span>
        <span>→</span>
        <span className={currentStep === 3 ? 'text-primary font-bold' : ''}>3. Confirmação</span>
      </div>

      {/* STEP 1: PICK COMPANY */}
      {currentStep === 1 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-foreground uppercase tracking-wide">
            Toque 1: Selecione a empresa de destino
          </p>

          <div className="space-y-2.5">
            {state.companies.map((comp) => {
              const isSelected = comp.id === selectedCompanyId
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => handleSelectCompany(comp.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 active:scale-[0.98] ${
                    isSelected
                      ? 'bg-card border-primary ring-2 ring-primary/20 shadow-elevation'
                      : 'bg-card border-border hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">{comp.nome}</div>
                      <div className="text-xs text-muted-foreground tnum">{comp.cnpj}</div>
                      <div className="text-[10px] text-muted-foreground">{comp.cidadeUf}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </button>
              )
            })}
          </div>

          <div className="p-3 rounded-lg bg-muted/60 text-[11px] text-muted-foreground flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Dica WhatsApp Business:</strong> Para rapidez, envie também fotos pelo
              WhatsApp oficial da empresa credenciada.
            </span>
          </div>
        </div>
      )}

      {/* STEP 2: CHOOSE FILE & TYPE */}
      {currentStep === 2 && (
        <Card className="border-border">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-foreground uppercase tracking-wide">
                  Toque 2: Capturar foto ou selecionar comprovante
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Destino: <strong className="text-foreground">{targetComp.nome}</strong>
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentStep(1)}
                className="text-xs h-7 text-primary"
              >
                Trocar empresa
              </Button>
            </div>

            {/* Type selector */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold">Tipo do Comprovante</span>
              <div className="grid grid-cols-3 gap-2">
                {(['Cupom', 'Nota', 'CT-e', 'Romaneio', 'Outro'] as DocumentType[]).map((t) => (
                  <Button
                    key={t}
                    type="button"
                    variant={docTipo === t ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setDocTipo(t)}
                    className={`text-xs h-9 ${
                      docTipo === t ? 'bg-[#0E7C7B] hover:bg-[#0C6766] text-white' : ''
                    }`}
                  >
                    {t}
                  </Button>
                ))}
              </div>
            </div>

            {/* Camera / Upload box */}
            <div className="border-2 border-dashed border-primary/40 rounded-xl p-6 text-center bg-muted/20 space-y-3">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-inner">
                <Camera className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-foreground">Foto capturada da câmera</p>
                <p className="text-xs text-muted-foreground">{fileName}</p>
              </div>
              <div className="flex justify-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => toast.info('Câmera mobile ativada')}
                  className="text-xs"
                >
                  <Camera className="w-3.5 h-3.5 mr-1" />
                  Tirar outra foto
                </Button>
              </div>
            </div>

            <Button
              type="button"
              onClick={handleConfirmSend}
              className="w-full bg-[#E8940A] hover:bg-[#D68404] text-white font-black h-12 text-sm shadow-md transition-all active:scale-[0.98]"
            >
              <Send className="w-4 h-4 mr-2" />
              Confirmar Envio ao Monitor
            </Button>
          </CardContent>
        </Card>
      )}

      {/* STEP 3: ANIMATED CONFIRMATION */}
      {currentStep === 3 && (
        <Card className="border-border text-center overflow-hidden shadow-elevation">
          <CardContent className="p-8 space-y-5">
            {/* Animated Checkmark Circle */}
            <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/40 border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center shadow-lg">
              <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path
                  className="animate-checkmark"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-black text-foreground">Documento Enviado ao Monitor!</h2>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Seu comprovante foi transmitido com sucesso para a central de conferência da empresa{' '}
                <strong>{targetComp.nome}</strong>.
              </p>
            </div>

            {/* State Pill Recebido */}
            <div className="inline-flex items-center gap-2 p-3 rounded-xl bg-muted/60 border border-border text-xs">
              <span className="text-muted-foreground">Estado atual:</span>
              <StatePill state="Recebido" size="md" />
            </div>

            {/* Document Thumbnail */}
            <div className="max-w-[200px] mx-auto rounded-lg overflow-hidden border border-border shadow-sm aspect-video bg-muted/40">
              <img src={fileUrl} alt="Comprovante enviado" className="w-full h-full object-cover" />
            </div>

            {/* Next actions for field team */}
            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                Enviar Outro Comprovante
              </Button>
              <Button
                size="sm"
                onClick={() => navigate('/meus-documentos')}
                className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs font-bold"
              >
                Ver Meus Documentos
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
