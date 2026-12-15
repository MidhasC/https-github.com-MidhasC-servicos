import { useState, useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { NextAction } from '@/components/common/NextAction'
import { toast } from 'sonner'
import { CheckCheck, CheckCircle2, Clock, PackageCheck, Download, AlertCircle } from 'lucide-react'

export default function Fechamento() {
  const { state, activeCompany, monitorSummary } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const [gerado, setGerado] = useState(false)

  useEffect(() => {
    document.title = `Fechamento Contábil | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Fechamento Contábil (Pacote para o Contador)',
      paraQueServe:
        'Audita se todos os extratos foram conciliados, movimentações conferidas e comprovantes do Monitor efetivados para gerar o pacote fiscal e contábil fechado para a contabilidade.',
      comoUsar: [
        'Confira o checklist de prontidão (verde para OK, âmbar para pendências).',
        'Se houver itens pendentes, use o botão da Próxima Ação para resolvê-los.',
        'Clique em "Gerar pacote para o contador" para exportar arquivos OFX, XMLs e relatórios em lote.',
      ],
    })
  }, [activeCompany, setHelpInfo])

  const extratos = state.extratos.filter((e) => e.empresaId === activeCompany.id)
  const extratosNaoConciliados = extratos.filter((e) => e.estado !== 'Conciliado')

  const checklist = [
    {
      id: 'extratos',
      titulo: 'Extratos Bancários Conciliados',
      ok: extratosNaoConciliados.length === 0,
      detalhe:
        extratosNaoConciliados.length === 0
          ? `${extratos.length} extrato(s) com conciliação 100% finalizada`
          : `${extratosNaoConciliados.length} extrato(s) com linhas pendentes`,
      actionTo: '/financeiro/extratos',
      actionLabel: 'Finalizar conciliação',
    },
    {
      id: 'monitor',
      titulo: 'Comprovantes do Monitor Efetivados',
      ok: monitorSummary.recebido === 0 && monitorSummary.aguardandoEfetivacao === 0,
      detalhe:
        monitorSummary.recebido === 0 && monitorSummary.aguardandoEfetivacao === 0
          ? 'Nenhum comprovante retido na fila de conferência'
          : `${monitorSummary.recebido + monitorSummary.aguardandoEfetivacao} documento(s) aguardando conferência ou efetivação`,
      actionTo: '/monitor',
      actionLabel: 'Conferir no Monitor',
    },
    {
      id: 'movimento',
      titulo: 'Livro Caixa & Categorização Fiscal',
      ok: true,
      detalhe: 'Todas as receitas e despesas vinculadas a categorias fiscais ativas',
    },
    {
      id: 'contas',
      titulo: 'Títulos em Atraso Identificados',
      ok: true,
      detalhe: 'Provisão de perdas e títulos vencidos conferidos pela diretoria',
    },
  ]

  const todosOk = checklist.every((c) => c.ok)

  const handleGerarPacote = () => {
    setGerado(true)
    toast.success('Pacote Contábil Gerado com Sucesso!', {
      description:
        'Arquivos OFX conciliados, SPED fiscal e relatórios analíticos compactados em ZIP.',
    })
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
            Fechamento Mensal & Pacote para o Contador
          </h1>
          <Badge className="bg-[#0E7C7B] text-white text-xs">Competência Maio/2025</Badge>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          {activeCompany.nome} • Checklist de auditoria e exportação contábil
        </p>
      </div>

      {/* Checklist Card */}
      <Card className="border-border">
        <CardHeader className="pb-3 border-b border-border">
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <CheckCheck className="w-4 h-4 text-primary" />
            Checklist de Prontidão Contábil
          </CardTitle>
          <CardDescription className="text-xs">
            Certifique-se de que todos os itens foram conferidos antes de enviar ao contador
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 divide-y divide-border">
          {checklist.map((item) => (
            <div key={item.id} className="py-3 flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {item.ok ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-500" />
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground">{item.titulo}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{item.detalhe}</div>
                </div>
              </div>

              {!item.ok && item.actionTo && (
                <NextAction
                  label={item.actionLabel || 'Resolver'}
                  variant="amber"
                  size="sm"
                  onClick={() => (window.location.href = item.actionTo)}
                />
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* CTA Box */}
      <Card className="border-border bg-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-sm font-bold text-foreground">
            Pronto para fechar a competência contábil?
          </h3>
          <p className="text-xs text-muted-foreground">
            O pacote inclui: Extratos conciliados, Livro Caixa completo, XMLs de notas e recibos do
            Monitor.
          </p>
        </div>

        <div>
          <Button
            size="lg"
            onClick={handleGerarPacote}
            className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs font-bold shadow-md"
          >
            <PackageCheck className="w-4 h-4 mr-2" />
            Gerar Pacote para o Contador
          </Button>
        </div>
      </Card>

      {gerado && (
        <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 flex items-center justify-between gap-3 text-xs text-emerald-900 dark:text-emerald-200">
          <div className="flex items-center gap-2">
            <Download className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Arquivo <strong>MIDHAS_FECHAMENTO_MAIO_2025.ZIP</strong> (14.2 MB) gerado com sucesso.
            </span>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.info('Download do arquivo ZIP iniciado.')}
            className="text-xs border-emerald-400 text-emerald-700 dark:text-emerald-300"
          >
            Baixar ZIP Novamente
          </Button>
        </div>
      )}
    </div>
  )
}
