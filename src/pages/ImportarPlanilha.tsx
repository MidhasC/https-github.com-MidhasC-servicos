import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatCurrency } from '@/lib/formatters'
import { toast } from 'sonner'
import {
  FileSpreadsheet,
  UploadCloud,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  FileCheck2,
  Layers,
} from 'lucide-react'

// Realistic sample rows from a company spreadsheet
const SAMPLE_SPREADSHEET_ROWS = [
  {
    rawData: '10/05/2025',
    rawDesc: 'POSTO IPIRANGA DIESEL S10',
    rawCat: 'Combustível',
    rawValor: '3200,00',
    rawTipo: 'D',
  },
  {
    rawData: '10/05/2025',
    rawDesc: 'PEDÁGIO AUTOPISTA REGIS',
    rawCat: 'Pedágios',
    rawValor: '184,50',
    rawTipo: 'D',
  },
  {
    rawData: '11/05/2025',
    rawDesc: 'RECEB FRETE SUZANO PAPEL',
    rawCat: 'Frete Cliente',
    rawValor: '48200,00',
    rawTipo: 'C',
  },
  {
    rawData: '11/05/2025',
    rawDesc: 'RECAPAGEM PNEUS PARANÁ',
    rawCat: 'Manutenção',
    rawValor: '2400,00',
    rawTipo: 'D',
  },
  {
    rawData: '12/05/2025',
    rawDesc: 'LINHA COM ERRO DE VALOR',
    rawCat: 'Outros',
    rawValor: 'INVALIDO_R$',
    rawTipo: 'D',
  }, // Will be skipped
]

export default function ImportarPlanilha() {
  const navigate = useNavigate()
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  // 3-step guided flow: 1 upload, 2 mapping, 3 summary
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [fileName, setFileName] = useState('planilha_financeira_maio_2025.xlsx')
  const [selectedContaId, setSelectedContaId] = useState(activeCompany.contasBancarias[0]?.id || '')

  // Step 2: Column mapping dictionary
  const [colData, setColData] = useState('rawData')
  const [colDesc, setColDesc] = useState('rawDesc')
  const [colCat, setColCat] = useState('rawCat')
  const [colValor, setColValor] = useState('rawValor')

  // Step 3 results
  const [importResult, setImportResult] = useState<{
    importadas: number
    puladas: number
    linhasPuladas: { linha: number; motivo: string }[]
  } | null>(null)

  useEffect(() => {
    document.title = `Importar Planilha em 3 Passos | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Importador de Planilhas Próprias (3 Passos)',
      paraQueServe:
        'Permite aproveitar planilhas Excel/CSV que a equipe já utiliza no dia a dia, sem necessidade de redigitar linhas.',
      comoUsar: [
        'Passo 1 (Upload): selecione ou arraste seu arquivo Excel ou CSV.',
        'Passo 2 (Mapeamento): associe as colunas da sua planilha aos campos do sistema (Data, Descrição, Categoria e Valor) com pré-visualização ao vivo.',
        'Passo 3 (Resumo): confira as linhas importadas com sucesso e as linhas puladas por inconsistência antes de consolidar no fluxo de caixa.',
      ],
      dicaImportante:
        'Linhas com valores inválidos são puladas automaticamente e listadas no resumo para que nada corrompa seu saldo bancário.',
    })
  }, [activeCompany, setHelpInfo])

  const handleProcessImport = () => {
    const validLines: {
      data: string
      descricao: string
      categoria: string
      valor: number
      tipo: 'receita' | 'despesa'
    }[] = []
    const skipped: { linha: number; motivo: string }[] = []

    SAMPLE_SPREADSHEET_ROWS.forEach((r, idx) => {
      const valorNum = parseFloat(r.rawValor.replace(',', '.'))
      if (isNaN(valorNum)) {
        skipped.push({
          linha: idx + 2,
          motivo: `Valor "${r.rawValor}" não é um número monetário válido`,
        })
        return
      }

      validLines.push({
        data: '2025-05-11',
        descricao: r.rawDesc,
        categoria: r.rawCat,
        valor: valorNum,
        tipo: r.rawTipo === 'C' ? 'receita' : 'despesa',
      })
    })

    const conta = activeCompany.contasBancarias.find((c) => c.id === selectedContaId)
    const count = store.importarLinhasPlanilha(
      validLines,
      selectedContaId,
      conta ? conta.banco : 'Conta Principal',
    )

    setImportResult({
      importadas: count,
      puladas: skipped.length,
      linhasPuladas: skipped,
    })

    setStep(3)
    toast.success(`${count} lançamentos importados com sucesso da planilha!`)
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
            Importar Planilha da Equipe
          </h1>
          <Badge className="bg-[#0E7C7B] text-white text-xs">3 Passos Guiados</Badge>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          Aproveite as planilhas que sua operação já utiliza e alimente a movimentação financeira
        </p>
      </div>

      {/* Stepper Header Indicator */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { stepNum: 1, title: '1. Arquivo', desc: 'Upload Excel/CSV' },
          { stepNum: 2, title: '2. Mapeamento', desc: 'Colunas & Prévia' },
          { stepNum: 3, title: '3. Resumo', desc: 'Linhas & Saldo' },
        ].map((s) => (
          <div
            key={s.stepNum}
            className={`p-3 rounded-lg border text-center transition-all ${
              step === s.stepNum
                ? 'bg-primary/10 border-primary font-bold text-primary shadow-subtle'
                : step > s.stepNum
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400'
                  : 'bg-card border-border text-muted-foreground opacity-60'
            }`}
          >
            <div className="text-xs">{s.title}</div>
            <div className="text-[10px] hidden sm:block">{s.desc}</div>
          </div>
        ))}
      </div>

      {/* STEP 1: UPLOAD */}
      {step === 1 && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <UploadCloud className="w-5 h-5 text-primary" />
              Passo 1: Selecionar Arquivo da Equipe
            </CardTitle>
            <CardDescription className="text-xs">
              Selecione o arquivo XLSX ou CSV contendo as movimentações financeiras da empresa
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-primary/30 rounded-xl p-8 text-center bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">
                  Arquivo carregado: <span className="text-primary">{fileName}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Formatos suportados: .xlsx, .xls, .csv • Tamanho: 48 KB (5 linhas detectadas)
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => toast.info('Arquivo selecionado!')}
                className="text-xs"
              >
                Trocar arquivo
              </Button>
            </div>

            <div className="space-y-1">
              <Label htmlFor="conta-dest" className="text-xs font-semibold">
                Conta Bancária de Destino dos Lançamentos
              </Label>
              <Select value={selectedContaId} onValueChange={setSelectedContaId}>
                <SelectTrigger id="conta-dest" className="text-xs">
                  <SelectValue placeholder="Selecione a conta" />
                </SelectTrigger>
                <SelectContent>
                  {activeCompany.contasBancarias.map((cb) => (
                    <SelectItem key={cb.id} value={cb.id}>
                      {cb.banco} ({formatCurrency(cb.saldo)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="pt-2 flex justify-end">
              <Button
                onClick={() => setStep(2)}
                className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs font-bold"
              >
                Avançar para Mapeamento de Colunas
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* STEP 2: COLUMN MAPPING & LIVE PREVIEW */}
      {step === 2 && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              Passo 2: Mapeamento de Colunas com Prévia ao Vivo
            </CardTitle>
            <CardDescription className="text-xs">
              Indique qual coluna da sua planilha corresponde a cada campo do MIDHAS
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Mapping Selects */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3 rounded-lg bg-muted/40 border border-border">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Campo: Data</Label>
                <Select value={colData} onValueChange={setColData}>
                  <SelectTrigger className="text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rawData">Coluna A (Data Emissão)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Campo: Descrição</Label>
                <Select value={colDesc} onValueChange={setColDesc}>
                  <SelectTrigger className="text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rawDesc">Coluna B (Histórico / Descrição)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Campo: Categoria</Label>
                <Select value={colCat} onValueChange={setColCat}>
                  <SelectTrigger className="text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rawCat">Coluna C (Centro de Custo / Cat)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Campo: Valor (R$)</Label>
                <Select value={colValor} onValueChange={setColValor}>
                  <SelectTrigger className="text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rawValor">Coluna D (Valor Bruto)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Live Preview Table */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Pré-visualização das Primeiras Linhas da Planilha
                </h3>
                <span className="text-[11px] text-primary font-semibold">5 linhas analisadas</span>
              </div>

              <div className="border border-border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="text-xs">Data Mapeada</TableHead>
                      <TableHead className="text-xs">Descrição Mapeada</TableHead>
                      <TableHead className="text-xs">Categoria</TableHead>
                      <TableHead className="text-xs text-right">Valor Lido</TableHead>
                      <TableHead className="text-xs text-center">Status Prévia</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {SAMPLE_SPREADSHEET_ROWS.map((row, idx) => {
                      const isInvalid = isNaN(parseFloat(row.rawValor.replace(',', '.')))
                      return (
                        <TableRow
                          key={idx}
                          className={isInvalid ? 'bg-rose-50/50 dark:bg-rose-950/20' : ''}
                        >
                          <TableCell className="p-2.5 text-xs">{row.rawData}</TableCell>
                          <TableCell className="p-2.5 text-xs font-medium">{row.rawDesc}</TableCell>
                          <TableCell className="p-2.5 text-xs text-muted-foreground">
                            {row.rawCat}
                          </TableCell>
                          <TableCell className="p-2.5 text-xs text-right font-bold tnum">
                            {row.rawValor}
                          </TableCell>
                          <TableCell className="p-2.5 text-center">
                            {isInvalid ? (
                              <Badge variant="destructive" className="text-[10px]">
                                Linha Inválida (será pulada)
                              </Badge>
                            ) : (
                              <Badge
                                variant="outline"
                                className="text-[10px] text-emerald-600 border-emerald-300"
                              >
                                Válida
                              </Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="pt-2 flex justify-between">
              <Button variant="outline" size="sm" onClick={() => setStep(1)} className="text-xs">
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
                Voltar ao Arquivo
              </Button>
              <Button
                onClick={handleProcessImport}
                className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs font-bold"
              >
                Concluir Importação das Linhas Válidas
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* STEP 3: SUMMARY & SKIPPED ROWS */}
      {step === 3 && importResult && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base font-bold flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
              Passo 3: Importação Concluída com Sucesso!
            </CardTitle>
            <CardDescription className="text-xs">
              Resumo da consolidação da planilha no saldo da empresa
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* KPI Badges */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 text-center">
                <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                  Linhas Importadas com Sucesso
                </span>
                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                  {importResult.importadas}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 text-center">
                <span className="text-xs text-amber-700 dark:text-amber-400 font-semibold">
                  Linhas Puladas com Inconsistência
                </span>
                <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">
                  {importResult.puladas}
                </div>
              </div>
            </div>

            {/* Skipped Rows List */}
            {importResult.puladas > 0 && (
              <div className="space-y-2 p-3 rounded-lg bg-muted/60 border border-border">
                <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  Detalhamento de Linhas Puladas:
                </h4>
                <ul className="text-xs text-muted-foreground space-y-1 pl-5 list-disc">
                  {importResult.linhasPuladas.map((sk) => (
                    <li key={sk.linha}>
                      <strong>Linha {sk.linha}:</strong> {sk.motivo}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-2 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setStep(1)} className="text-xs">
                Importar Outra Planilha
              </Button>
              <Button
                size="sm"
                onClick={() => navigate('/financeiro/movimentacao')}
                className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white text-xs font-bold"
              >
                Ver em Movimentação Financeira
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
