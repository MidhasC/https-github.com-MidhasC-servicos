import { useState, useMemo, useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { formatCurrency, formatDateBR } from '@/lib/formatters'
import { toast } from 'sonner'
import {
  TrendingUp,
  Plus,
  Search,
  Filter,
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  DollarSign,
  Download,
} from 'lucide-react'

export default function Movimentacao() {
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const [search, setSearch] = useState('')
  const [tipoFilter, setTipoFilter] = useState<'todos' | 'receita' | 'despesa'>('todos')
  const [addModalOpen, setAddModalOpen] = useState(false)

  // Form states for new entry
  const [desc, setDesc] = useState('')
  const [cat, setCat] = useState('Despesas Operacionais')
  const [tipo, setTipo] = useState<'receita' | 'despesa'>('despesa')
  const [valorStr, setValorStr] = useState('')
  const [contaId, setContaId] = useState(activeCompany.contasBancarias[0]?.id || '')
  const [dataLanc, setDataLanc] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    document.title = `Movimentação Financeira | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Movimentação Financeira Analítica',
      paraQueServe:
        'Registra todas as entradas e saídas de caixa da empresa, incluindo lançamentos manuais, vindos do Monitor, de conciliações e de importações de planilhas.',
      comoUsar: [
        'Pesquise por descrição ou categoria para auditar transações.',
        'Valores em verde representam receitas e em vermelho despesas.',
        'Clique em "Adicionar lançamento" para registrar uma nova entrada manual.',
      ],
    })
  }, [activeCompany, setHelpInfo])

  const movs = useMemo(() => {
    return state.movimentacoes.filter((m) => {
      if (m.empresaId !== activeCompany.id) return false
      if (tipoFilter !== 'todos' && m.tipo !== tipoFilter) return false
      if (search.trim()) {
        const q = search.toLowerCase()
        return (
          m.descricao.toLowerCase().includes(q) ||
          m.categoria.toLowerCase().includes(q) ||
          m.contaNome.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [state.movimentacoes, activeCompany.id, tipoFilter, search])

  const totalReceitas = movs
    .filter((m) => m.tipo === 'receita')
    .reduce((acc, m) => acc + m.valor, 0)
  const totalDespesas = movs
    .filter((m) => m.tipo === 'despesa')
    .reduce((acc, m) => acc + m.valor, 0)

  const handleCreateMov = (e: React.FormEvent) => {
    e.preventDefault()
    const valorNum = parseFloat(valorStr.replace(',', '.'))
    if (!desc.trim()) {
      toast.error('Informe a descrição do lançamento')
      return
    }
    if (isNaN(valorNum) || valorNum <= 0) {
      toast.error('Informe um valor válido maior que zero')
      return
    }

    const conta = activeCompany.contasBancarias.find((c) => c.id === contaId)
    store.addMovimentacao({
      empresaId: activeCompany.id,
      data: dataLanc,
      descricao: desc.trim(),
      categoria: cat,
      contaId,
      contaNome: conta ? conta.banco : 'Conta Principal',
      tipo,
      valor: valorNum,
      origem: 'Manual',
    })

    toast.success('Lançamento adicionado com sucesso!')
    setAddModalOpen(false)
    setDesc('')
    setValorStr('')
  }

  return (
    <div className="flex flex-col gap-3 h-full min-h-0 w-full max-w-7xl mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
            Movimentação Financeira
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Livro caixa analítico com valores e categorias
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => setAddModalOpen(true)}
            className="text-xs font-semibold bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Adicionar Lançamento
          </Button>
        </div>
      </div>

      {/* Summary Mini Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 shrink-0">
        <Card className="border-border p-3 flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground">Total de Receitas (filtrado)</span>
            <div className="text-lg font-black text-emerald-600 dark:text-emerald-400 tnum">
              {formatCurrency(totalReceitas)}
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </Card>

        <Card className="border-border p-3 flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground">Total de Despesas (filtrado)</span>
            <div className="text-lg font-black text-rose-600 dark:text-rose-400 tnum">
              {formatCurrency(totalDespesas)}
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <ArrowDownRight className="w-4 h-4" />
          </div>
        </Card>

        <Card className="border-border p-3 flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground">Saldo do Período</span>
            <div
              className={`text-lg font-black tnum ${
                totalReceitas - totalDespesas >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {formatCurrency(totalReceitas - totalDespesas)}
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
            {movs.length}
          </div>
        </Card>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-lg bg-card border border-border shrink-0">
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            maxLength={80}
            placeholder="Buscar por descrição, categoria ou conta bancária…"
            className="pl-9 text-xs h-9"
          />
        </div>

        <div>
          <Select value={tipoFilter} onValueChange={(val: any) => setTipoFilter(val)}>
            <SelectTrigger className="text-xs h-9">
              <SelectValue placeholder="Tipo de Operação" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todas as Operações</SelectItem>
              <SelectItem value="receita">Apenas Receitas (+)</SelectItem>
              <SelectItem value="despesa">Apenas Despesas (-)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <Card className="border-border overflow-hidden flex-1 min-h-0 flex flex-col">
        <div className="flex-1 min-h-0 overflow-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs uppercase font-bold">Data</TableHead>
                <TableHead className="text-xs uppercase font-bold">Descrição</TableHead>
                <TableHead className="text-xs uppercase font-bold">Categoria</TableHead>
                <TableHead className="text-xs uppercase font-bold">Conta Bancária</TableHead>
                <TableHead className="text-xs uppercase font-bold">Origem</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">Valor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {movs.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-10 text-muted-foreground text-xs"
                  >
                    Nenhum lançamento financeiro encontrado com os filtros atuais.
                  </TableCell>
                </TableRow>
              ) : (
                movs.map((m) => {
                  const isReceita = m.tipo === 'receita'
                  return (
                    <TableRow key={m.id} className="hover:bg-muted/40 transition-colors">
                      <TableCell className="p-3 text-xs text-muted-foreground whitespace-nowrap">
                        {formatDateBR(m.data)}
                      </TableCell>
                      <TableCell className="p-3">
                        <div className="font-semibold text-xs text-foreground">{m.descricao}</div>
                        {m.documentoRef && (
                          <div className="text-[10px] text-primary">Doc ref: #{m.documentoRef}</div>
                        )}
                      </TableCell>
                      <TableCell className="p-3 text-xs text-muted-foreground whitespace-nowrap">
                        {m.categoria}
                      </TableCell>
                      <TableCell className="p-3 text-xs text-muted-foreground whitespace-nowrap">
                        {m.contaNome}
                      </TableCell>
                      <TableCell className="p-3 whitespace-nowrap">
                        <Badge variant="outline" className="text-[10px] font-medium">
                          {m.origem}
                        </Badge>
                      </TableCell>
                      <TableCell
                        className={`p-3 text-right text-xs font-bold tnum whitespace-nowrap ${
                          isReceita
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {isReceita ? '+' : '-'} {formatCurrency(m.valor)}
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* MODAL ADICIONAR LANÇAMENTO */}
      <Dialog open={addModalOpen} onOpenChange={setAddModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-primary flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Adicionar Lançamento Financeiro
            </DialogTitle>
            <DialogDescription className="text-xs">
              Registre uma receita ou despesa manual no livro caixa da empresa.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateMov} className="space-y-3 py-1">
            <Tabs defaultValue="valor">
              <TabsList className="grid w-full grid-cols-2 h-9">
                <TabsTrigger value="valor" className="text-xs">
                  1. Valor e data
                </TabsTrigger>
                <TabsTrigger value="classificacao" className="text-xs">
                  2. Classificação
                </TabsTrigger>
              </TabsList>

              <TabsContent value="valor" className="space-y-3 pt-3 mt-0">
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    type="button"
                    variant={tipo === 'despesa' ? 'default' : 'outline'}
                    onClick={() => setTipo('despesa')}
                    className={`text-xs h-9 ${
                      tipo === 'despesa' ? 'bg-rose-600 hover:bg-rose-700 text-white' : ''
                    }`}
                  >
                    Despesa (-)
                  </Button>
                  <Button
                    type="button"
                    variant={tipo === 'receita' ? 'default' : 'outline'}
                    onClick={() => setTipo('receita')}
                    className={`text-xs h-9 ${
                      tipo === 'receita' ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''
                    }`}
                  >
                    Receita (+)
                  </Button>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="desc" className="text-xs font-semibold">
                    Descrição do Lançamento <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="desc"
                    value={desc}
                    maxLength={120}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="ex: Abastecimento caminhão placa BDX-4G90"
                    className="text-xs"
                  />
                  <p className="text-[10px] text-muted-foreground text-right tnum">
                    {desc.length}/120
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="valor" className="text-xs font-semibold">
                      Valor (R$) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="valor"
                      type="text"
                      inputMode="decimal"
                      maxLength={14}
                      value={valorStr}
                      onChange={(e) => setValorStr(e.target.value)}
                      placeholder="0,00"
                      className="text-xs font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="data" className="text-xs font-semibold">
                      Data
                    </Label>
                    <Input
                      id="data"
                      type="date"
                      value={dataLanc}
                      onChange={(e) => setDataLanc(e.target.value)}
                      className="text-xs"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="classificacao" className="space-y-3 pt-3 mt-0">
                <div className="space-y-1">
                  <Label htmlFor="categoria" className="text-xs font-semibold">
                    Categoria
                  </Label>
                  <Input
                    id="categoria"
                    value={cat}
                    maxLength={60}
                    onChange={(e) => setCat(e.target.value)}
                    placeholder="ex: Combustíveis e Lubrificantes"
                    className="text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="conta" className="text-xs font-semibold">
                    Conta Bancária
                  </Label>
                  <Select value={contaId} onValueChange={setContaId}>
                    <SelectTrigger id="conta" className="text-xs">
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
              </TabsContent>
            </Tabs>

            <DialogFooter className="gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setAddModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                size="sm"
                className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
              >
                Salvar Lançamento
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
