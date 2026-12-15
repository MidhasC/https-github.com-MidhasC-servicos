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
import { StatePill } from '@/components/common/StatePill'
import { toast } from 'sonner'
import { Users, Plus, Search, MapPin, Truck, Wrench } from 'lucide-react'
import type { CadastroEntidade } from '@/types'

export default function Cadastros() {
  const { state, activeCompany, store } = useMockStore()
  const { setHelpInfo } = useScreenHelp()

  const [tab, setTab] = useState<
    'todos' | 'cliente' | 'fornecedor' | 'motorista' | 'veiculo' | 'rota'
  >('todos')
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  // New item form
  const [tipo, setTipo] = useState<CadastroEntidade['tipo']>('cliente')
  const [nome, setNome] = useState('')
  const [doc, setDoc] = useState('')
  const [contato, setContato] = useState('')
  const [detalhes, setDetalhes] = useState('')

  const cadastros = store.getCadastros(activeCompany.id)

  useEffect(() => {
    document.title = `Cadastros | ${activeCompany.nome} - MIDHAS`
    setHelpInfo({
      titulo: 'Cadastros Gerais da Operação',
      paraQueServe:
        'Base centralizada de clientes, fornecedores de peças, motoristas credenciados, veículos da frota e rotas frequentes.',
      comoUsar: [
        'Utilize os filtros por tipo (Clientes, Fornecedores, Motoristas, Veículos, Rotas).',
        'Cadastre novos parceiros clicando em "Novo Cadastro".',
      ],
    })
  }, [activeCompany, setHelpInfo])

  const filtered = cadastros.filter((c) => {
    if (tab !== 'todos' && c.tipo !== tab) return false
    if (search.trim()) {
      const q = search.toLowerCase()
      return (
        c.nome.toLowerCase().includes(q) ||
        c.documento.toLowerCase().includes(q) ||
        c.contato.toLowerCase().includes(q)
      )
    }
    return true
  })

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!nome.trim()) {
      toast.error('Informe o nome ou identificação do registro')
      return
    }
    store.addCadastro({
      empresaId: activeCompany.id,
      tipo,
      nome: nome.trim(),
      documento: doc.trim() || '-',
      contato: contato.trim() || '-',
      detalhes: detalhes.trim() || '-',
      status: 'Ativo',
    })
    toast.success('Registro cadastrado com sucesso!')
    setModalOpen(false)
    setNome('')
    setDoc('')
    setContato('')
    setDetalhes('')
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Cadastros Operacionais
            </h1>
            <Badge
              variant="outline"
              className="text-xs font-semibold bg-primary/10 text-primary border-primary/25"
            >
              {filtered.length} registros
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeCompany.nome} • Clientes, fornecedores, motoristas, veículos e rotas
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => setModalOpen(true)}
          className="text-xs font-semibold bg-[#0E7C7B] hover:bg-[#0C6766] text-white"
        >
          <Plus className="w-3.5 h-3.5 mr-1.5" />
          Novo Cadastro
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { key: 'todos', label: 'Todos' },
          { key: 'cliente', label: 'Clientes' },
          { key: 'fornecedor', label: 'Fornecedores' },
          { key: 'motorista', label: 'Motoristas' },
          { key: 'veiculo', label: 'Veículos' },
          { key: 'rota', label: 'Rotas' },
        ].map((t) => (
          <Button
            key={t.key}
            variant={tab === t.key ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTab(t.key as any)}
            className={`text-xs h-8 ${
              tab === t.key ? 'bg-[#0E7C7B] hover:bg-[#0C6766] text-white' : 'text-muted-foreground'
            }`}
          >
            {t.label}
          </Button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar cadastro por nome, CPF/CNPJ, placa ou rota…"
          className="pl-9 text-xs h-9 bg-card"
        />
      </div>

      {/* Table */}
      <Card className="border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-xs uppercase font-bold">Tipo</TableHead>
                <TableHead className="text-xs uppercase font-bold">Nome / Identificação</TableHead>
                <TableHead className="text-xs uppercase font-bold">Documento / Placa</TableHead>
                <TableHead className="text-xs uppercase font-bold">Contato / Telefone</TableHead>
                <TableHead className="text-xs uppercase font-bold">Observações</TableHead>
                <TableHead className="text-xs uppercase font-bold text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/40 transition-colors">
                  <TableCell className="p-3">
                    <Badge variant="outline" className="text-[10px] capitalize">
                      {item.tipo}
                    </Badge>
                  </TableCell>
                  <TableCell className="p-3 font-semibold text-xs text-foreground">
                    {item.nome}
                  </TableCell>
                  <TableCell className="p-3 text-xs text-muted-foreground tnum font-medium">
                    {item.documento}
                  </TableCell>
                  <TableCell className="p-3 text-xs text-muted-foreground">
                    {item.contato}
                  </TableCell>
                  <TableCell className="p-3 text-xs text-muted-foreground max-w-xs truncate">
                    {item.detalhes}
                  </TableCell>
                  <TableCell className="p-3 text-center">
                    <StatePill state={item.status} size="sm" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Modal Novo Cadastro */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-primary flex items-center gap-2">
              <Users className="w-5 h-5" />
              Novo Cadastro
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAdd} className="space-y-3 py-2">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Tipo de Cadastro</Label>
              <Select value={tipo} onValueChange={(val: any) => setTipo(val)}>
                <SelectTrigger className="text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cliente">Cliente</SelectItem>
                  <SelectItem value="fornecedor">Fornecedor</SelectItem>
                  <SelectItem value="motorista">Motorista</SelectItem>
                  <SelectItem value="veiculo">Veículo / Frota</SelectItem>
                  <SelectItem value="rota">Rota / Corredor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">
                Nome / Razão Social <span className="text-destructive">*</span>
              </Label>
              <Input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="ex: Transportadora Expresso Rápido"
                className="text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Documento (CPF, CNPJ, CNH ou Placa)</Label>
              <Input
                value={doc}
                onChange={(e) => setDoc(e.target.value)}
                placeholder="00.000.000/0000-00"
                className="text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Contato / Telefone / E-mail</Label>
              <Input
                value={contato}
                onChange={(e) => setContato(e.target.value)}
                placeholder="(41) 99999-0000"
                className="text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Detalhes / Observações</Label>
              <Input
                value={detalhes}
                onChange={(e) => setDetalhes(e.target.value)}
                placeholder="Informações operacionais adicionais"
                className="text-xs"
              />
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
                Salvar Cadastro
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
