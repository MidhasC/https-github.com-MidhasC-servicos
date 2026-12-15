import { useState, useEffect } from 'react'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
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
  DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { formatCurrency } from '@/lib/formatters'
import { toast } from 'sonner'
import { Package, Plus, Search } from 'lucide-react'

export default function ItensServicos() {
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  const [codigo, setCodigo] = useState('')
  const [nome, setNome] = useState('')
  const [tipo, setTipo] = useState<'Serviço' | 'Item / Peça'>('Serviço')
  const [unidade, setUnidade] = useState<'UN' | 'HR' | 'KM' | 'VIAGEM'>('VIAGEM')
  const [precoStr, setPrecoStr] = useState('')

  const itens = store.getItensServicos(activeCompany.id)

  useEffect(() => {
    document.title = `Itens e Serviços | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Catálogo de Itens e Serviços',
      paraQueServe:
        'Tabela padrão de preços e unidades de medida para composição de orçamentos e ordens de serviço.',
    })
  }, [activeCompany, setHelpInfo])

  const filtered = itens.filter(
    (i) =>
      i.nome.toLowerCase().includes(search.toLowerCase()) ||
      i.codigo.toLowerCase().includes(search.toLowerCase()),
  )

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    const valorNum = parseFloat(precoStr.replace(',', '.'))
    if (!nome.trim() || isNaN(valorNum)) {
      toast.error('Preencha os campos obrigatórios corretamente')
      return
    }
    store.addItemServico({
      empresaId: activeCompany.id,
      codigo: codigo.trim() || `SRV-00${itens.length + 1}`,
      nome: nome.trim(),
      tipo,
      unidade,
      precoUnitario: valorNum,
    })
    toast.success('Item/Serviço adicionado!')
    setModalOpen(false)
    setNome('')
    setCodigo('')
    setPrecoStr('')
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Itens e Serviços
            </h1>
            <Badge
              variant="outline"
              className="text-xs font-semibold bg-primary/10 text-primary border-primary/25"
            >
              {filtered.length} cadastrados
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Catálogo com preço unitário e unidades de medida
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => setModalOpen(true)}
          className="text-xs font-semibold bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
        >
          <Plus className="w-3.5 h-3.5 mr-1.5" />
          Novo Item/Serviço
        </Button>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por código ou descrição do serviço…"
          className="pl-9 text-xs h-9 bg-card"
        />
      </div>

      <Card className="border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs uppercase font-bold">Código</TableHead>
                <TableHead className="text-xs uppercase font-bold">Nome / Descrição</TableHead>
                <TableHead className="text-xs uppercase font-bold">Tipo</TableHead>
                <TableHead className="text-xs uppercase font-bold">Unidade</TableHead>
                <TableHead className="text-xs uppercase font-bold text-right">
                  Preço Unitário
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/40 transition-colors">
                  <TableCell className="p-3 text-xs font-mono font-bold text-primary">
                    {item.codigo}
                  </TableCell>
                  <TableCell className="p-3 text-xs font-semibold text-foreground">
                    {item.nome}
                  </TableCell>
                  <TableCell className="p-3 text-xs text-muted-foreground">
                    <Badge variant="outline" className="text-[10px]">
                      {item.tipo}
                    </Badge>
                  </TableCell>
                  <TableCell className="p-3 text-xs font-semibold text-muted-foreground">
                    {item.unidade}
                  </TableCell>
                  <TableCell className="p-3 text-right text-xs font-bold tnum text-foreground">
                    {formatCurrency(item.precoUnitario)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-primary flex items-center gap-2">
              <Package className="w-5 h-5" />
              Cadastrar Item ou Serviço
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAdd} className="space-y-3 py-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Código</Label>
                <Input
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  placeholder="ex: SRV-004"
                  className="text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Tipo</Label>
                <Select value={tipo} onValueChange={(val: any) => setTipo(val)}>
                  <SelectTrigger className="text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Serviço">Serviço</SelectItem>
                    <SelectItem value="Item / Peça">Item / Peça</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">
                Nome / Descrição <span className="text-destructive">*</span>
              </Label>
              <Input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="ex: Alinhamento e Balanceamento Carreta"
                className="text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Unidade</Label>
                <Select value={unidade} onValueChange={(val: any) => setUnidade(val)}>
                  <SelectTrigger className="text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="VIAGEM">VIAGEM</SelectItem>
                    <SelectItem value="UN">UN</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                    <SelectItem value="KM">KM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold">
                  Preço Unitário (R$) <span className="text-destructive">*</span>
                </Label>
                <Input
                  value={precoStr}
                  onChange={(e) => setPrecoStr(e.target.value)}
                  placeholder="0,00"
                  className="text-xs font-bold"
                />
              </div>
            </div>

            <DialogFooter className="gap-2 pt-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                Cancelar
              </Button>
              <Button
                type="submit"
                size="sm"
                className="bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
              >
                Salvar Item
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
