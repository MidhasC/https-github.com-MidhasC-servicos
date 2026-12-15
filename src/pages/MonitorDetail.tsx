import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StatePill } from '@/components/common/StatePill'
import { StateStepper } from '@/components/common/StateStepper'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { toast } from 'sonner'
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  FileText,
  Building2,
  Calendar,
  DollarSign,
  Tag,
  User,
  AlertTriangle,
  ZoomIn,
  Download,
  Share2,
  Check,
} from 'lucide-react'

export default function MonitorDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const doc = state.documents.find((d) => d.id === id)

  // Rejection dialog state
  const [rejectOpen, setRejectOpen] = useState(false)
  const [motivoRejeicao, setMotivoRejeicao] = useState('')

  // Efetivar dialog state
  const [efetivarOpen, setEfetivarOpen] = useState(false)
  const [selectedContaId, setSelectedContaId] = useState(activeCompany.contasBancarias[0]?.id || '')
  const [categoriaFinal, setCategoriaFinal] = useState('')

  useEffect(() => {
    if (doc) {
      document.title = `${doc.numero} | Monitor - MIDHAS`
      setCategoriaFinal(doc.categoriaSugerida || 'Combustíveis e Lubrificantes')
    }
    setHelpInfo({
      titulo: 'Conferência Humana de Documento Original',
      paraQueServe:
        'Permite ao operador analisar o documento original enviado pelo colaborador e validar os cinco dados essenciais: emissor, valor, data, categoria e empresa destino.',
      comoUsar: [
        'Revise a imagem ou PDF à esquerda.',
        'Marque os 5 checks de validação. Conforme você valida, o estado avança para "Em conferência" e depois "Aguardando efetivação".',
        'Com todos os 5 itens confirmados, o botão "Efetivar em Movimentação Financeira" fica disponível.',
        'Se o comprovante for ilegível, incompleto ou não corporativo, clique em "Rejeitar Documento" e obrigatoriamente preencha o motivo.',
      ],
      dicaImportante:
        'A efetivação gera automaticamente uma despesa na conta bancária selecionada e diminui os contadores pendentes.',
    })
  }, [doc, setHelpInfo])

  if (!doc) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-4">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h1 className="text-xl font-bold">Documento não encontrado</h1>
        <p className="text-xs text-muted-foreground">
          O documento solicitado pode ter sido removido ou não pertence a esta empresa.
        </p>
        <Button asChild size="sm">
          <Link to="/monitor">Voltar ao Monitor</Link>
        </Button>
      </div>
    )
  }

  const conferido = doc.conferido || {
    emissor: false,
    valor: false,
    data: false,
    categoria: false,
    empresaDestino: false,
  }

  const allChecksPassed = Object.values(conferido).every(Boolean)

  const handleToggleCheck = (key: keyof NonNullable<typeof doc.conferido>) => {
    const nextVal = !conferido[key]
    store.updateDocumentCheck(doc.id, key, nextVal)
    if (nextVal) {
      toast.success(`Item "${key}" confirmado!`)
    }
  }

  const handleEfetivarSubmit = () => {
    const conta = activeCompany.contasBancarias.find((c) => c.id === selectedContaId)
    const mov = store.efetivarDocumento(
      doc.id,
      selectedContaId,
      conta ? conta.banco : 'Conta Principal',
      categoriaFinal,
      `${doc.tipo} ${doc.numero} - ${doc.emissor || doc.remetente}`,
    )
    setEfetivarOpen(false)
    if (mov) {
      toast.success('Documento efetivado com sucesso em Movimentação Financeira!', {
        description: `Lançamento criado no valor de ${formatCurrency(doc.valor)} na conta ${conta?.banco}.`,
      })
    }
  }

  const handleConfirmRejeitar = () => {
    if (!motivoRejeicao.trim()) {
      toast.error('Informe obrigatoriamente o motivo da rejeição.')
      return
    }
    store.rejeitarDocumento(doc.id, motivoRejeicao.trim())
    setRejectOpen(false)
    toast.error('Documento rejeitado. O colaborador foi notificado para reenvio.')
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/monitor')}
            aria-label="Voltar para a lista do Monitor"
            className="h-8 w-8"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-foreground">{doc.numero}</h1>
              <Badge variant="outline" className="text-xs font-semibold">
                {doc.tipo}
              </Badge>
              <StatePill state={doc.estado} />
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Recebido em {formatDateBR(doc.dataRecebimento)} às {doc.horaRecebimento || '09:00'} •
              Remetente: <span className="font-semibold text-foreground">{doc.remetente}</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {doc.estado !== 'Efetivado' && doc.estado !== 'Rejeitado' && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRejectOpen(true)}
              className="text-xs text-destructive border-destructive/30 hover:bg-destructive/10"
            >
              <XCircle className="w-3.5 h-3.5 mr-1.5" />
              Rejeitar Documento
            </Button>
          )}

          {doc.estado === 'Aguardando efetivação' && (
            <Button
              size="sm"
              onClick={() => setEfetivarOpen(true)}
              className="text-xs font-bold bg-[#E8940A] hover:bg-[#D68404] text-white shadow-md transition-all active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4 mr-1.5" />
              Efetivar em Movimentação Financeira
            </Button>
          )}

          {doc.estado === 'Efetivado' && (
            <Button
              asChild
              size="sm"
              variant="outline"
              className="text-xs text-emerald-700 dark:text-emerald-400 border-emerald-500/30"
            >
              <Link to="/financeiro/movimentacao">
                <Check className="w-3.5 h-3.5 mr-1.5" />
                Ver em Movimentação Financeira
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* State Stepper Visual Component */}
      <Card className="border-border p-3">
        <StateStepper currentState={doc.estado} />
      </Card>

      {/* Rejection Notice if rejected */}
      {doc.estado === 'Rejeitado' && (
        <div className="p-4 rounded-lg bg-[#FBEAEA] border border-[#D64545]/30 text-xs text-[#D64545] space-y-1">
          <div className="font-bold flex items-center gap-1.5 text-sm">
            <XCircle className="w-4 h-4" />
            Motivo da Rejeição Registrado:
          </div>
          <p className="text-foreground pl-5 font-medium">{doc.motivoRejeicao}</p>
          <div className="pt-2 pl-5">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                store.reenviarDocumento(doc.id)
                toast.success('Documento retornado para conferência!')
              }}
              className="text-xs border-[#D64545]/40 text-[#D64545] hover:bg-[#D64545]/10"
            >
              Reabrir Conferência
            </Button>
          </div>
        </div>
      )}

      {/* Two-Column Layout: Left Document Original, Right Conference Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: ORIGINAL DOCUMENT PREVIEW (Image / PDF) */}
        <div className="lg:col-span-7 space-y-3">
          <Card className="border-border overflow-hidden">
            <CardHeader className="p-3 bg-muted/40 border-b border-border flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xs font-bold uppercase tracking-wide">
                  Documento Original Recebido
                </CardTitle>
                <CardDescription className="text-[11px] truncate max-w-sm">
                  {doc.arquivoNome}
                </CardDescription>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => window.open(doc.arquivoUrl, '_blank')}
                  aria-label="Abrir imagem em nova aba"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => toast.info('Download do arquivo original iniciado.')}
                  aria-label="Baixar arquivo original"
                >
                  <Download className="w-3.5 h-3.5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-4 bg-muted/20 flex items-center justify-center min-h-[420px] max-h-[620px] overflow-auto">
              {doc.arquivoUrl ? (
                <div className="relative group max-w-md w-full rounded-md overflow-hidden shadow-elevation border border-border">
                  <img
                    src={doc.arquivoUrl}
                    alt={`Comprovante ${doc.numero}`}
                    className="w-full h-auto object-contain max-h-[580px] bg-white"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => window.open(doc.arquivoUrl, '_blank')}
                      className="text-xs"
                    >
                      <ZoomIn className="w-3.5 h-3.5 mr-1" />
                      Ampliar original
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center p-8 text-muted-foreground space-y-2">
                  <FileText className="w-12 h-12 mx-auto" />
                  <p className="text-xs">Visualização do comprovante indisponível</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Microcopy note about AI reading */}
          <div className="p-3 rounded-lg bg-secondary/50 border border-primary/20 text-xs text-muted-foreground flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-primary shrink-0" />
            <span>
              <strong>Nota do Sistema:</strong> A leitura por IA está em fase piloto. Valide todos
              os campos manualmente antes de efetivar o lançamento.
            </span>
          </div>
        </div>

        {/* RIGHT: CONFERÊNCIA CHECKLIST & FINANCIAL POSTING */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="border-border">
            <CardHeader className="p-4 pb-2 border-b border-border">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Checklist de Conferência Humana
                </CardTitle>
                <span className="text-xs font-bold text-primary">
                  {Object.values(conferido).filter(Boolean).length} de 5 confirmados
                </span>
              </div>
              <CardDescription className="text-xs">
                Marque cada campo após verificar no documento original ao lado
              </CardDescription>
            </CardHeader>

            <CardContent className="p-4 space-y-3.5">
              {/* Check 1: Emissor */}
              <div
                onClick={() => handleToggleCheck('emissor')}
                className={`p-3 rounded-lg border transition-all cursor-pointer flex items-start gap-3 ${
                  conferido.emissor
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-400 dark:border-emerald-800'
                    : 'bg-card border-border hover:border-primary/40'
                }`}
              >
                <Checkbox
                  id="chk-emissor"
                  checked={conferido.emissor}
                  onCheckedChange={() => {}}
                  className="mt-0.5"
                />
                <div className="space-y-0.5 flex-1">
                  <Label htmlFor="chk-emissor" className="text-xs font-bold cursor-pointer">
                    1. Razão Social & CNPJ do Emissor
                  </Label>
                  <p className="text-xs text-foreground font-semibold">
                    {doc.emissor || 'Auto Posto Estrela da Serra Ltda'}
                  </p>
                  <p className="text-[11px] text-muted-foreground tnum">
                    CNPJ: {doc.cnpjEmissor || '04.128.490/0001-88'}
                  </p>
                </div>
              </div>

              {/* Check 2: Valor Total */}
              <div
                onClick={() => handleToggleCheck('valor')}
                className={`p-3 rounded-lg border transition-all cursor-pointer flex items-start gap-3 ${
                  conferido.valor
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-400 dark:border-emerald-800'
                    : 'bg-card border-border hover:border-primary/40'
                }`}
              >
                <Checkbox
                  id="chk-valor"
                  checked={conferido.valor}
                  onCheckedChange={() => {}}
                  className="mt-0.5"
                />
                <div className="space-y-0.5 flex-1">
                  <Label htmlFor="chk-valor" className="text-xs font-bold cursor-pointer">
                    2. Valor Total do Documento
                  </Label>
                  <p className="text-sm text-foreground font-extrabold tnum">
                    {formatCurrency(doc.valor)}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Confere com o valor final líquido e impostos destacados
                  </p>
                </div>
              </div>

              {/* Check 3: Data de Emissão */}
              <div
                onClick={() => handleToggleCheck('data')}
                className={`p-3 rounded-lg border transition-all cursor-pointer flex items-start gap-3 ${
                  conferido.data
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-400 dark:border-emerald-800'
                    : 'bg-card border-border hover:border-primary/40'
                }`}
              >
                <Checkbox
                  id="chk-data"
                  checked={conferido.data}
                  onCheckedChange={() => {}}
                  className="mt-0.5"
                />
                <div className="space-y-0.5 flex-1">
                  <Label htmlFor="chk-data" className="text-xs font-bold cursor-pointer">
                    3. Data de Emissão / Competência
                  </Label>
                  <p className="text-xs text-foreground font-semibold">
                    {formatDateBR(doc.dataRecebimento)}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Data da prestação de serviço ou abastecimento
                  </p>
                </div>
              </div>

              {/* Check 4: Categoria de Despesa */}
              <div
                onClick={() => handleToggleCheck('categoria')}
                className={`p-3 rounded-lg border transition-all cursor-pointer flex items-start gap-3 ${
                  conferido.categoria
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-400 dark:border-emerald-800'
                    : 'bg-card border-border hover:border-primary/40'
                }`}
              >
                <Checkbox
                  id="chk-cat"
                  checked={conferido.categoria}
                  onCheckedChange={() => {}}
                  className="mt-0.5"
                />
                <div className="space-y-0.5 flex-1">
                  <Label htmlFor="chk-cat" className="text-xs font-bold cursor-pointer">
                    4. Categoria do Plano de Contas
                  </Label>
                  <p className="text-xs text-foreground font-semibold">
                    {doc.categoriaSugerida || 'Combustíveis e Lubrificantes'}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Classificação financeira adequada para relatórios
                  </p>
                </div>
              </div>

              {/* Check 5: Empresa de Destino */}
              <div
                onClick={() => handleToggleCheck('empresaDestino')}
                className={`p-3 rounded-lg border transition-all cursor-pointer flex items-start gap-3 ${
                  conferido.empresaDestino
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-400 dark:border-emerald-800'
                    : 'bg-card border-border hover:border-primary/40'
                }`}
              >
                <Checkbox
                  id="chk-emp"
                  checked={conferido.empresaDestino}
                  onCheckedChange={() => {}}
                  className="mt-0.5"
                />
                <div className="space-y-0.5 flex-1">
                  <Label htmlFor="chk-emp" className="text-xs font-bold cursor-pointer">
                    5. Empresa de Destino & Vínculo Ativo
                  </Label>
                  <p className="text-xs text-foreground font-semibold">{doc.empresaNome}</p>
                  <p className="text-[11px] text-muted-foreground">
                    Vínculo confirmado com a organização atual
                  </p>
                </div>
              </div>

              {/* Next Action Box */}
              <div className="pt-2">
                {allChecksPassed ? (
                  <Button
                    onClick={() => setEfetivarOpen(true)}
                    className="w-full bg-[#E8940A] hover:bg-[#D68404] text-white font-bold h-11 text-xs shadow-md"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Efetivar em Movimentação Financeira
                  </Button>
                ) : (
                  <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200">
                    <strong>Próximo passo:</strong> Confirme os 5 itens acima para habilitar o botão
                    âmbar de efetivação financeira.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* DIALOG: REJEITAR COM MOTIVO OBRIGATÓRIO */}
      <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-destructive flex items-center gap-2">
              <XCircle className="w-5 h-5" />
              Rejeitar Documento do Monitor
            </DialogTitle>
            <DialogDescription className="text-xs">
              O colaborador no campo receberá uma notificação com o motivo para que possa reenviar
              uma foto nítida ou corrigir o documento.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <Label htmlFor="motivo" className="text-xs font-bold">
              Motivo da Rejeição <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="motivo"
              rows={4}
              value={motivoRejeicao}
              onChange={(e) => setMotivoRejeicao(e.target.value)}
              placeholder="ex: Imagem cortou o valor final e o CNPJ do emissor. Por favor tire uma foto com boa iluminação."
              className="text-xs"
            />
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => setRejectOpen(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleConfirmRejeitar}
              className="font-semibold"
            >
              Confirmar Rejeição
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* DIALOG: EFETIVAR EM MOVIMENTAÇÃO FINANCEIRA */}
      <Dialog open={efetivarOpen} onOpenChange={setEfetivarOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-primary flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Efetivar em Movimentação Financeira
            </DialogTitle>
            <DialogDescription className="text-xs">
              Confirme a conta bancária de débito e a categoria contábil para lançamento imediato.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 py-2">
            <div className="p-3 rounded-lg bg-muted/60 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Documento:</span>
                <span className="font-bold">{doc.numero}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Valor a debitar:</span>
                <span className="font-extrabold text-foreground tnum">
                  {formatCurrency(doc.valor)}
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="conta" className="text-xs font-bold">
                Conta Bancária de Débito
              </Label>
              <Select value={selectedContaId} onValueChange={setSelectedContaId}>
                <SelectTrigger id="conta" className="text-xs">
                  <SelectValue placeholder="Selecione a conta" />
                </SelectTrigger>
                <SelectContent>
                  {activeCompany.contasBancarias.map((cb) => (
                    <SelectItem key={cb.id} value={cb.id}>
                      {cb.banco} • Saldo: {formatCurrency(cb.saldo)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label htmlFor="cat-final" className="text-xs font-bold">
                Categoria de Despesa
              </Label>
              <Input
                id="cat-final"
                value={categoriaFinal}
                onChange={(e) => setCategoriaFinal(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => setEfetivarOpen(false)}>
              Voltar
            </Button>
            <Button
              size="sm"
              onClick={handleEfetivarSubmit}
              className="bg-[#1E9E6A] hover:bg-[#188257] text-white font-bold"
            >
              Confirmar e Efetivar Lançamento
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
