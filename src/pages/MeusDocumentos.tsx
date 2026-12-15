import { useState, useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatePill } from '@/components/common/StatePill'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { toast } from 'sonner'
import { FileCheck2, RotateCcw, AlertCircle, Inbox, Send, Eye } from 'lucide-react'

export default function MeusDocumentos() {
  const { state, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  // Documents sent by current user across companies
  const myDocs = state.documents.filter(
    (d) =>
      d.remetente.includes('Rodrigo') ||
      d.remetente.includes('Carlos') ||
      d.remetente.includes('Motorista'),
  )

  useEffect(() => {
    document.title = 'Meus Documentos | MIDHAS Campo'
    setHelpInfo({
      titulo: 'Meus Documentos Enviados',
      paraQueServe:
        'Espaço do colaborador para verificar o status de conferência dos seus comprovantes, verificar motivos de rejeição e efetuar reenvios.',
      comoUsar: [
        'Documentos rejeitados exibem uma tarja com o motivo específico preenchido pela central.',
        'Clique no botão âmbar "Reenviar Comprovante" para submeter uma nova foto corrigida.',
      ],
    })
  }, [setHelpInfo])

  const handleReenviar = (docId: string, docNumero: string) => {
    store.reenviarDocumento(docId)
    toast.success(`Documento ${docNumero} reenviado para conferência!`, {
      description:
        'O status voltou para "Recebido" e reaparece na fila de conferência do escritório.',
    })
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
              Meus Documentos
            </h1>
            <Badge variant="outline" className="text-xs font-semibold">
              {myDocs.length} enviados
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Acompanhe a conferência e resolva pendências ou rejeições
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => (window.location.href = '/enviar-comprovante')}
          className="text-xs bg-[#E8940A] hover:bg-[#D68404] text-white font-bold"
        >
          <Send className="w-3.5 h-3.5 mr-1" />
          Novo Envio
        </Button>
      </div>

      {/* List of Mobile Cards */}
      <div className="space-y-3">
        {myDocs.map((doc) => {
          const isRejeitado = doc.estado === 'Rejeitado'

          return (
            <Card
              key={doc.id}
              className={`border transition-all ${
                isRejeitado
                  ? 'border-destructive/40 bg-rose-50/20 dark:bg-rose-950/10'
                  : 'border-border bg-card'
              }`}
            >
              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-border shrink-0 bg-muted/40">
                      <img src={doc.arquivoUrl} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-foreground">{doc.numero}</div>
                      <div className="text-xs text-muted-foreground">
                        {doc.tipo} • {doc.empresaNome}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        Enviado em {formatDateBR(doc.dataRecebimento)} às{' '}
                        {doc.horaRecebimento || '09:00'}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <StatePill state={doc.estado} size="sm" />
                    {doc.valor && (
                      <div className="text-xs font-bold text-foreground mt-1.5 tnum">
                        {formatCurrency(doc.valor)}
                      </div>
                    )}
                  </div>
                </div>

                {/* If Rejected: Show motive & Reenviar CTA */}
                {isRejeitado && (
                  <div className="p-3 rounded-lg bg-[#FBEAEA] dark:bg-rose-950/30 border border-[#D64545]/30 text-xs text-[#D64545] space-y-2">
                    <div className="font-bold flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      Motivo da Rejeição pelo Escritório:
                    </div>
                    <p className="text-foreground pl-5 font-medium leading-relaxed">
                      {doc.motivoRejeicao || 'Imagem ilegível ou dados incompletos.'}
                    </p>
                    <div className="pt-1 pl-5">
                      <Button
                        size="sm"
                        onClick={() => handleReenviar(doc.id, doc.numero)}
                        className="bg-[#E8940A] hover:bg-[#D68404] text-white text-xs font-bold shadow-sm"
                      >
                        <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                        Reenviar Novo Comprovante
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
