import { useState, useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigate, Link, NavLink } from 'react-router-dom'
import { useMockStore } from '@/hooks/useMockStore'
import { useScreenHelp } from '@/contexts/ScreenHelpContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import {
  LayoutDashboard,
  Inbox,
  DollarSign,
  TrendingUp,
  Receipt,
  FileCheck2,
  RefreshCw,
  FileSpreadsheet,
  Truck,
  Users,
  Package,
  FileText,
  Wrench,
  ShoppingCart,
  ScrollText,
  MapPin,
  BarChart3,
  CheckCheck,
  HelpCircle,
  Settings,
  Download,
  Menu,
  Search,
  Bell,
  Building2,
  ChevronDown,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Send,
  CreditCard,
  Compass,
  MoreHorizontal,
  Sun,
  Moon,
  Laptop,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

export default function Layout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { state, activeCompany, pendingMonitorCount, store } = useMockStore()
  const { openHelp, helpInfo, isHelpDrawerOpen, setIsHelpDrawerOpen } = useScreenHelp()
  const { resolvedTheme, setTheme } = useTheme()

  const mainRef = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)

  // Sidebar collapse state on desktop
  const [collapsed, setCollapsed] = useState(false)
  // Mobile drawer open state
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  // Mobile 'Mais' sheet open state
  const [mobileMaisOpen, setMobileMaisOpen] = useState(false)
  // Search query
  const [searchQuery, setSearchQuery] = useState('')

  // Route change focus management
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
    setMobileDrawerOpen(false)
    setMobileMaisOpen(false)
  }, [pathname])

  // Top breadcrumb label
  const getBreadcrumbs = () => {
    const parts = pathname.split('/').filter(Boolean)
    if (parts.length === 0 || parts[0] === 'inicio') {
      return [{ label: 'Início', to: '/inicio' }]
    }
    const crumbs = [{ label: 'Início', to: '/inicio' }]
    if (parts[0] === 'monitor') {
      crumbs.push({ label: 'Monitor de Lançamentos', to: '/monitor' })
      if (parts[1]) {
        crumbs.push({ label: `Documento #${parts[1]}`, to: `/monitor/${parts[1]}` })
      }
    } else if (parts[0] === 'financeiro') {
      crumbs.push({ label: 'Financeiro', to: '/financeiro' })
      if (parts[1] === 'movimentacao')
        crumbs.push({ label: 'Movimentação Financeira', to: '/financeiro/movimentacao' })
      if (parts[1] === 'contas-a-pagar')
        crumbs.push({ label: 'Contas a Pagar', to: '/financeiro/contas-a-pagar' })
      if (parts[1] === 'contas-a-receber')
        crumbs.push({ label: 'Contas a Receber', to: '/financeiro/contas-a-receber' })
      if (parts[1] === 'extratos')
        crumbs.push({ label: 'Extratos e Conciliação', to: '/financeiro/extratos' })
      if (parts[1] === 'recorrencias')
        crumbs.push({ label: 'Recorrências', to: '/financeiro/recorrencias' })
      if (parts[1] === 'importar')
        crumbs.push({ label: 'Importar Planilha', to: '/financeiro/importar' })
    } else if (parts[0] === 'operacao') {
      crumbs.push({ label: 'Operação', to: '/operacao/ordens-servico' })
      if (parts[1] === 'cadastros') crumbs.push({ label: 'Cadastros', to: '/operacao/cadastros' })
      if (parts[1] === 'itens-servicos')
        crumbs.push({ label: 'Itens e Serviços', to: '/operacao/itens-servicos' })
      if (parts[1] === 'orcamentos')
        crumbs.push({ label: 'Orçamentos', to: '/operacao/orcamentos' })
      if (parts[1] === 'ordens-servico')
        crumbs.push({ label: 'Ordens de Serviço', to: '/operacao/ordens-servico' })
      if (parts[1] === 'pedidos') crumbs.push({ label: 'Pedidos', to: '/operacao/pedidos' })
      if (parts[1] === 'contratos') crumbs.push({ label: 'Contratos', to: '/operacao/contratos' })
      if (parts[1] === 'fretes') crumbs.push({ label: 'Fretes', to: '/operacao/fretes' })
      if (parts[1] === 'viagens') crumbs.push({ label: 'Viagens', to: '/operacao/viagens' })
    } else if (parts[0] === 'relatorios') {
      crumbs.push({ label: 'Relatórios Gerenciais', to: '/relatorios' })
    } else if (parts[0] === 'fechamento') {
      crumbs.push({ label: 'Fechamento Contábil', to: '/fechamento' })
    } else if (parts[0] === 'sistema') {
      crumbs.push({ label: 'Central de Ajuda', to: '/sistema/ajuda' })
    } else if (parts[0] === 'configuracoes') {
      crumbs.push({ label: 'Configurações', to: '/configuracoes' })
    } else if (parts[0] === 'enviar-comprovante') {
      crumbs.push({ label: 'Enviar Comprovante', to: '/enviar-comprovante' })
    } else if (parts[0] === 'minhas-viagens') {
      crumbs.push({ label: 'Minhas Viagens', to: '/minhas-viagens' })
    } else if (parts[0] === 'minha-conta') {
      crumbs.push({ label: 'Minha Conta Corrente', to: '/minha-conta' })
    } else if (parts[0] === 'meus-documentos') {
      crumbs.push({ label: 'Meus Documentos', to: '/meus-documentos' })
    }
    return crumbs
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    navigate(`/monitor?q=${encodeURIComponent(searchQuery.trim())}`)
  }

  // Grupos do menu conforme o ramo projeto/prontidao-clientes (docs/REVISAO-TELAS-MENU.md)
  const navGroups = [
    {
      group: 'Início',
      items: [{ label: 'Início', to: '/inicio', icon: LayoutDashboard }],
    },
    {
      group: 'Monitor de Lançamentos',
      items: [
        {
          label: 'Monitor de Lançamentos',
          to: '/monitor',
          icon: Inbox,
          badge: pendingMonitorCount > 0 ? pendingMonitorCount : undefined,
          badgeColor: 'bg-[#2E7CC4] text-white',
        },
      ],
    },
    {
      group: 'Lançamentos',
      items: [
        { label: 'Visão Geral Financeira', to: '/financeiro', icon: DollarSign },
        { label: 'Movimentação Financeira', to: '/financeiro/movimentacao', icon: TrendingUp },
        { label: 'Conciliação bancária', to: '/financeiro/extratos', icon: RefreshCw },
        { label: 'Contas a Pagar', to: '/financeiro/contas-a-pagar', icon: Receipt },
        { label: 'Contas a Receber', to: '/financeiro/contas-a-receber', icon: FileCheck2 },
        { label: 'Recorrências', to: '/financeiro/recorrencias', icon: RefreshCw },
        { label: 'Viagens', to: '/operacao/viagens', icon: MapPin },
        { label: 'Orçamento', to: '/operacao/orcamentos', icon: FileText },
        { label: 'Ordem de Serviço', to: '/operacao/ordens-servico', icon: Wrench },
        { label: 'Pedidos de Venda', to: '/operacao/pedidos', icon: ShoppingCart },
        { label: 'Contratos Fixos', to: '/operacao/contratos', icon: ScrollText },
        { label: 'Fretes Avulsos', to: '/operacao/fretes', icon: Truck },
      ],
    },
    {
      group: 'Cadastros',
      items: [
        { label: 'Cadastros Gerais', to: '/operacao/cadastros', icon: Users },
        { label: 'Produtos e Serviços', to: '/operacao/itens-servicos', icon: Package },
      ],
    },
    {
      group: 'Relatórios',
      items: [
        { label: 'Relatórios Gerenciais', to: '/relatorios', icon: BarChart3 },
        { label: 'Fechamento Contábil', to: '/fechamento', icon: CheckCheck },
      ],
    },
    {
      group: 'Controles',
      items: [
        { label: 'Enviar Comprovante (Campo)', to: '/enviar-comprovante', icon: Send },
        { label: 'Meus Documentos (Campo)', to: '/meus-documentos', icon: FileCheck2 },
      ],
    },
    {
      group: 'Arquivo',
      items: [{ label: 'Importar Planilha', to: '/financeiro/importar', icon: FileSpreadsheet }],
    },
  ]

  const bottomNavItems = [
    { label: 'Início', to: '/inicio', icon: LayoutDashboard },
    {
      label: 'Monitor',
      to: '/monitor',
      icon: Inbox,
      badge: pendingMonitorCount > 0 ? pendingMonitorCount : undefined,
    },
    { label: 'Lançamentos', to: '/financeiro', icon: DollarSign },
    { label: 'Cadastros', to: '/operacao/cadastros', icon: Users },
    { label: 'Enviar', to: '/enviar-comprovante', icon: Send, highlight: true },
  ]

  const renderSidebarItem = (
    item: { label: string; to: string; icon: any; badge?: number; badgeColor?: string },
    isCollapsed: boolean,
  ) => {
    const Icon = item.icon
    const isActive =
      pathname === item.to || (item.to !== '/inicio' && pathname.startsWith(item.to + '/'))

    const content = (
      <NavLink
        to={item.to}
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all group relative',
          isActive
            ? 'bg-[#14B8A6]/20 text-white font-semibold shadow-inner border-l-4 border-[#14B8A6]'
            : 'text-slate-300 hover:text-white hover:bg-white/5',
          isCollapsed && 'justify-center px-2',
        )}
      >
        <Icon
          className={cn(
            'w-4 h-4 shrink-0 transition-transform group-hover:scale-110',
            isActive && 'text-[#14B8A6]',
          )}
        />
        {!isCollapsed && <span className="truncate">{item.label}</span>}
        {!isCollapsed && item.badge !== undefined && (
          <span
            className={cn(
              'ml-auto text-[11px] font-bold px-1.5 py-0.5 rounded-full',
              item.badgeColor || 'bg-[#E8940A] text-white',
            )}
          >
            {item.badge}
          </span>
        )}
        {isCollapsed && item.badge !== undefined && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#E8940A] ring-2 ring-sidebar" />
        )}
      </NavLink>
    )

    if (isCollapsed) {
      return (
        <Tooltip key={item.to} delayDuration={150}>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right" className="font-medium">
            {item.label} {item.badge ? `(${item.badge})` : ''}
          </TooltipContent>
        </Tooltip>
      )
    }

    return <div key={item.to}>{content}</div>
  }

  return (
    <div className="h-dvh overflow-hidden flex flex-col bg-background text-foreground">
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:text-foreground focus:px-4 focus:py-2 focus:ring-2 focus:ring-primary focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      <div className="flex-1 flex overflow-hidden">
        {/* DESKTOP SIDEBAR */}
        <aside
          aria-label="Menu Principal"
          className={cn(
            'hidden md:flex flex-col shrink-0 bg-[#0B3838] border-r border-[#0E4B4A] transition-all duration-200 z-30 select-none',
            collapsed ? 'w-16' : 'w-[248px]',
          )}
        >
          {/* Logo Brand Header */}
          <div className="h-16 flex items-center justify-between px-3.5 border-b border-[#0E4B4A]/80">
            <Link to="/inicio" className="flex items-center gap-2.5 overflow-hidden group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#14B8A6] to-[#0E7C7B] flex items-center justify-center font-extrabold text-white text-lg tracking-wider shadow-md shrink-0">
                M
              </div>
              {!collapsed && (
                <div className="flex flex-col">
                  <span className="text-white font-extrabold tracking-wider text-base leading-none">
                    MIDHAS
                  </span>
                  <span className="text-[10px] text-slate-300 font-medium tracking-wide">
                    GESTÃO INTEGRADA
                  </span>
                </div>
              )}
            </Link>

            <Button
              variant="ghost"
              size="icon"
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              aria-label={collapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
              className="text-slate-300 hover:text-white hover:bg-white/10 h-8 w-8 ml-auto"
            >
              {collapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </Button>
          </div>

          {/* Navigation Links Scrollable */}
          <nav
            aria-label="Navegação do Sistema"
            className="flex-1 overflow-y-auto px-2 py-3 space-y-5 scrollbar-thin scrollbar-thumb-white/10"
          >
            {navGroups.map((grp) => (
              <div key={grp.group} className="space-y-1">
                {!collapsed && (
                  <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-teal-200/60">
                    {grp.group}
                  </p>
                )}
                <div className="space-y-0.5">
                  {grp.items.map((item) => renderSidebarItem(item, collapsed))}
                </div>
              </div>
            ))}
          </nav>

          {/* Bottom Utilities: Ajuda, Config, Instalador */}
          <div className="p-2 border-t border-[#0E4B4A]/80 bg-[#092B2B]/60 space-y-0.5">
            {renderSidebarItem(
              { label: 'Central de Ajuda', to: '/sistema/ajuda', icon: HelpCircle },
              collapsed,
            )}
            {renderSidebarItem(
              { label: 'Configurações', to: '/configuracoes', icon: Settings },
              collapsed,
            )}
            {renderSidebarItem(
              { label: 'Instalador Windows', to: '/configuracoes?tab=instalador', icon: Download },
              collapsed,
            )}
          </div>
        </aside>

        {/* MAIN BODY (HEADER + CONTENT + FOOTER) */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
          {/* HEADER */}
          <header className="sticky top-0 z-20 h-16 bg-card/95 backdrop-blur border-b border-border px-4 flex items-center justify-between gap-3">
            {/* Mobile hamburger */}
            <div className="flex items-center gap-2 md:hidden">
              <Button
                variant="ghost"
                size="icon"
                type="button"
                aria-label="Abrir menu de navegação"
                onClick={() => setMobileDrawerOpen(true)}
              >
                <Menu className="w-5 h-5 text-foreground" />
              </Button>
              <Link to="/inicio" className="flex items-center gap-1.5 font-bold text-foreground">
                <span className="w-7 h-7 rounded bg-[#0E7C7B] text-white flex items-center justify-center text-xs font-black">
                  M
                </span>
                <span className="font-extrabold text-sm tracking-wide">MIDHAS</span>
              </Link>
            </div>

            {/* Desktop Breadcrumbs */}
            <nav
              aria-label="Localização atual"
              className="hidden md:flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              {getBreadcrumbs().map((c, idx, arr) => (
                <span key={c.to} className="flex items-center gap-1.5">
                  {idx > 0 && <span className="text-border">/</span>}
                  {idx === arr.length - 1 ? (
                    <span className="font-semibold text-foreground">{c.label}</span>
                  ) : (
                    <Link to={c.to} className="hover:text-primary hover:underline">
                      {c.label}
                    </Link>
                  )}
                </span>
              ))}
            </nav>

            {/* Global Company Switcher */}
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-9 max-w-[200px] sm:max-w-[280px] flex items-center gap-2 border-primary/25 bg-background hover:bg-muted/60"
                    aria-label={`Empresa ativa: ${activeCompany.nome}. Clique para trocar.`}
                  >
                    <Building2 className="w-4 h-4 text-primary shrink-0" />
                    <span className="truncate text-xs font-semibold">{activeCompany.nome}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0 ml-auto" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72">
                  <DropdownMenuLabel className="text-xs uppercase text-muted-foreground">
                    Empresas com Vínculo Ativo
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {state.companies.map((comp) => (
                    <DropdownMenuItem
                      key={comp.id}
                      onClick={() => store.setActiveCompany(comp.id)}
                      className={cn(
                        'flex flex-col items-start py-2 cursor-pointer',
                        comp.id === activeCompany.id && 'bg-primary/10 font-semibold',
                      )}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-xs font-bold text-foreground">{comp.nome}</span>
                        {comp.id === activeCompany.id && (
                          <Badge
                            variant="outline"
                            className="text-[10px] bg-primary/20 text-primary border-primary/30"
                          >
                            Ativa
                          </Badge>
                        )}
                      </div>
                      <span className="text-[11px] text-muted-foreground tnum">{comp.cnpj}</span>
                      <span className="text-[10px] text-muted-foreground">{comp.segmento}</span>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => navigate('/empresas')}
                    className="text-xs text-primary font-medium"
                  >
                    Gerenciar vínculos de empresas →
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Quick Search */}
              <form
                onSubmit={handleSearchSubmit}
                className="hidden lg:flex items-center relative w-56"
              >
                <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" />
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar documento, placa…"
                  className="h-8 pl-8 text-xs bg-muted/40 border-border focus-visible:ring-primary"
                />
              </form>

              {/* Contextual Screen Help Button */}
              <Tooltip delayDuration={150}>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    type="button"
                    onClick={() => openHelp()}
                    aria-label="Abrir ajuda desta tela"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Como usar esta tela</TooltipContent>
              </Tooltip>

              {/* Theme toggle */}
              <Tooltip delayDuration={150}>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    type="button"
                    onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                    aria-label={resolvedTheme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  >
                    {resolvedTheme === 'dark' ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Alternar tema claro/escuro</TooltipContent>
              </Tooltip>

              {/* Notifications Bell */}
              <Tooltip delayDuration={150}>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    type="button"
                    onClick={() => navigate('/monitor?estado=Recebido')}
                    aria-label={`Notificações: ${pendingMonitorCount} documentos recebidos aguardando`}
                    className="h-8 w-8 relative text-muted-foreground hover:text-foreground"
                  >
                    <Bell className="w-4 h-4" />
                    {pendingMonitorCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E8940A] animate-pulse ring-2 ring-card" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  {pendingMonitorCount > 0
                    ? `${pendingMonitorCount} documento(s) no Monitor aguardando conferência`
                    : 'Sem documentos pendentes'}
                </TooltipContent>
              </Tooltip>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2 flex items-center gap-2 hover:bg-muted"
                    aria-label="Menu do usuário Rodrigo Medeiros"
                  >
                    <img
                      src={state.currentUser.avatarUrl}
                      alt=""
                      width={28}
                      height={28}
                      className="w-7 h-7 rounded-full object-cover border border-primary/30"
                    />
                    <span className="hidden sm:inline text-xs font-semibold">
                      {state.currentUser.nome.split(' ')[0]}
                    </span>
                    <ChevronDown className="w-3 h-3 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <p className="text-xs font-bold text-foreground">{state.currentUser.nome}</p>
                    <p className="text-[11px] text-muted-foreground">{state.currentUser.email}</p>
                    <p className="text-[10px] text-primary mt-0.5">{state.currentUser.perfil}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/minha-conta')}>
                    <CreditCard className="w-3.5 h-3.5 mr-2" />
                    Minha Conta Corrente
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/meus-documentos')}>
                    <FileCheck2 className="w-3.5 h-3.5 mr-2" />
                    Meus Documentos
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/empresas')}>
                    <Building2 className="w-3.5 h-3.5 mr-2" />
                    Trocar de Empresa
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/configuracoes')}>
                    <Settings className="w-3.5 h-3.5 mr-2" />
                    Configurações
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/login')} className="text-destructive">
                    <LogOut className="w-3.5 h-3.5 mr-2" />
                    Sair do Sistema
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* MAIN CONTENT AREA */}
          <main
            id="main-content"
            ref={mainRef}
            tabIndex={-1}
            className="flex-1 min-h-0 overflow-y-auto flex flex-col focus:outline-none p-3 sm:p-4 pb-20 md:pb-4"
          >
            <Outlet />
          </main>

          {/* FOOTER */}
          <footer className="shrink-0 border-t border-border bg-card/60 px-6 py-2 text-xs text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-[#0E7C7B]">MIDHAS</span>
              <span>— Gestão Operacional e Financeira</span>
              <span className="hidden sm:inline text-border">|</span>
              <span className="hidden sm:inline italic">Feito para o escritório e o campo.</span>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span>Versão 3.4.0 (Redesign)</span>
              <button
                type="button"
                onClick={() => {
                  store.resetToDefaults()
                  window.location.reload()
                }}
                className="text-primary hover:underline"
              >
                Restaurar dados demo
              </button>
            </div>
          </footer>
        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav
        aria-label="Navegação inferior mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur border-t border-border flex items-center justify-around h-14 px-1"
      >
        {bottomNavItems.map((item) => {
          const Icon = item.icon
          const isActive =
            pathname === item.to || (item.to !== '/inicio' && pathname.startsWith(item.to))
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-medium transition-colors relative',
                isActive ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground',
                item.highlight && 'text-[#E8940A] font-bold',
              )}
            >
              <div className="relative">
                <Icon className={cn('w-4 h-4', item.highlight && 'w-5 h-5 text-[#E8940A]')} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2 bg-[#E8940A] text-white text-[9px] font-bold px-1 rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="mt-0.5">{item.label}</span>
            </NavLink>
          )
        })}
        <button
          type="button"
          onClick={() => setMobileMaisOpen(true)}
          className="flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-medium text-muted-foreground hover:text-foreground"
          aria-label="Mais opções e módulos"
        >
          <MoreHorizontal className="w-4 h-4" />
          <span className="mt-0.5">Mais</span>
        </button>
      </nav>

      {/* MOBILE DRAWER (Menu completo) */}
      <Sheet open={mobileDrawerOpen} onOpenChange={setMobileDrawerOpen}>
        <SheetContent side="left" className="w-[300px] bg-[#0B3838] text-white p-0 flex flex-col">
          <SheetHeader className="p-4 border-b border-[#0E4B4A]">
            <SheetTitle className="text-white flex items-center gap-2 text-left">
              <span className="w-8 h-8 rounded bg-[#14B8A6] text-white flex items-center justify-center font-black">
                M
              </span>
              <div>
                <div className="font-extrabold text-base">MIDHAS</div>
                <div className="text-[10px] text-teal-200/80 font-normal">{activeCompany.nome}</div>
              </div>
            </SheetTitle>
            <SheetDescription className="sr-only">Navegação completa para celular</SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {navGroups.map((grp) => (
              <div key={grp.group} className="space-y-1">
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-teal-200/60">
                  {grp.group}
                </p>
                <div className="space-y-0.5">
                  {grp.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileDrawerOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all',
                          isActive
                            ? 'bg-[#14B8A6]/20 text-white font-bold border-l-4 border-[#14B8A6]'
                            : 'text-slate-300 hover:text-white hover:bg-white/5',
                        )
                      }
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full bg-[#E8940A] text-white">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-[#0E4B4A] bg-[#092B2B]">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setMobileDrawerOpen(false)
                navigate('/login')
              }}
              className="w-full text-xs text-white border-white/20 bg-transparent hover:bg-white/10"
            >
              <LogOut className="w-3.5 h-3.5 mr-2" />
              Sair do Sistema
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* MOBILE SHEET "MAIS" */}
      <Sheet open={mobileMaisOpen} onOpenChange={setMobileMaisOpen}>
        <SheetContent side="bottom" className="rounded-t-2xl max-h-[85dvh] flex flex-col">
          <SheetHeader className="text-left pb-2">
            <SheetTitle>Mais Módulos & Recursos</SheetTitle>
            <SheetDescription>Acesse todas as ferramentas de gestão e campo</SheetDescription>
          </SheetHeader>
          <div className="grid grid-cols-3 gap-2.5 py-4 overflow-y-auto">
            <Link
              to="/enviar-comprovante"
              onClick={() => setMobileMaisOpen(false)}
              className="flex flex-col items-center text-center p-3 rounded-lg border bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50 hover:bg-amber-100"
            >
              <Send className="w-5 h-5 text-[#E8940A] mb-1.5" />
              <span className="text-xs font-bold text-foreground">Enviar Comprovante</span>
              <span className="text-[10px] text-muted-foreground">3 toques</span>
            </Link>
            <Link
              to="/meus-documentos"
              onClick={() => setMobileMaisOpen(false)}
              className="flex flex-col items-center text-center p-3 rounded-lg border bg-card hover:bg-muted"
            >
              <FileCheck2 className="w-5 h-5 text-primary mb-1.5" />
              <span className="text-xs font-bold text-foreground">Meus Docs</span>
              <span className="text-[10px] text-muted-foreground">Status / Reenviar</span>
            </Link>
            <Link
              to="/minhas-viagens"
              onClick={() => setMobileMaisOpen(false)}
              className="flex flex-col items-center text-center p-3 rounded-lg border bg-card hover:bg-muted"
            >
              <Truck className="w-5 h-5 text-primary mb-1.5" />
              <span className="text-xs font-bold text-foreground">Minhas Viagens</span>
              <span className="text-[10px] text-muted-foreground">Iniciar / Concluir</span>
            </Link>
            <Link
              to="/minha-conta"
              onClick={() => setMobileMaisOpen(false)}
              className="flex flex-col items-center text-center p-3 rounded-lg border bg-card hover:bg-muted"
            >
              <CreditCard className="w-5 h-5 text-primary mb-1.5" />
              <span className="text-xs font-bold text-foreground">Conta Corrente</span>
              <span className="text-[10px] text-muted-foreground">Adiantamentos</span>
            </Link>
            <Link
              to="/relatorios"
              onClick={() => setMobileMaisOpen(false)}
              className="flex flex-col items-center text-center p-3 rounded-lg border bg-card hover:bg-muted"
            >
              <BarChart3 className="w-5 h-5 text-primary mb-1.5" />
              <span className="text-xs font-bold text-foreground">Relatórios</span>
              <span className="text-[10px] text-muted-foreground">Gerenciais</span>
            </Link>
            <Link
              to="/fechamento"
              onClick={() => setMobileMaisOpen(false)}
              className="flex flex-col items-center text-center p-3 rounded-lg border bg-card hover:bg-muted"
            >
              <CheckCheck className="w-5 h-5 text-primary mb-1.5" />
              <span className="text-xs font-bold text-foreground">Fechamento</span>
              <span className="text-[10px] text-muted-foreground">Contador</span>
            </Link>
            <Link
              to="/sistema/ajuda"
              onClick={() => setMobileMaisOpen(false)}
              className="flex flex-col items-center text-center p-3 rounded-lg border bg-card hover:bg-muted"
            >
              <HelpCircle className="w-5 h-5 text-primary mb-1.5" />
              <span className="text-xs font-bold text-foreground">Ajuda</span>
              <span className="text-[10px] text-muted-foreground">Benefícios & Uso</span>
            </Link>
            <Link
              to="/configuracoes"
              onClick={() => setMobileMaisOpen(false)}
              className="flex flex-col items-center text-center p-3 rounded-lg border bg-card hover:bg-muted"
            >
              <Settings className="w-5 h-5 text-primary mb-1.5" />
              <span className="text-xs font-bold text-foreground">Configurações</span>
              <span className="text-[10px] text-muted-foreground">Empresa & Perfil</span>
            </Link>
            <Link
              to="/empresas"
              onClick={() => setMobileMaisOpen(false)}
              className="flex flex-col items-center text-center p-3 rounded-lg border bg-card hover:bg-muted"
            >
              <Building2 className="w-5 h-5 text-primary mb-1.5" />
              <span className="text-xs font-bold text-foreground">Trocar Empresa</span>
              <span className="text-[10px] text-muted-foreground">Vínculos</span>
            </Link>
          </div>
        </SheetContent>
      </Sheet>

      {/* CONTEXTUAL SCREEN HELP DRAWER */}
      <Sheet open={isHelpDrawerOpen} onOpenChange={setIsHelpDrawerOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md flex flex-col">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-primary">
              <HelpCircle className="w-5 h-5" />
              {helpInfo?.titulo || 'Como usar esta tela'}
            </SheetTitle>
            <SheetDescription>
              {helpInfo?.paraQueServe ||
                'Guia prático de orientação, situação e próxima ação para esta seção.'}
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto py-4 space-y-4 text-sm">
            <div className="p-3.5 rounded-lg bg-secondary/50 border border-primary/20 space-y-1">
              <h4 className="font-semibold text-primary text-xs uppercase tracking-wide">
                Princípio MIDHAS nesta tela
              </h4>
              <p className="text-xs text-muted-foreground">
                Observe os três pilares: <strong>ONDE</strong> você está (título e filtros),{' '}
                <strong>O QUE</strong> precisa ser feito (botão âmbar da Próxima Ação) e{' '}
                <strong>O QUE</strong> já foi concluído (pílula verde de estado).
              </p>
            </div>

            {helpInfo?.comoUsar && helpInfo.comoUsar.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-bold text-foreground text-xs uppercase tracking-wide">
                  Passo a passo rápido
                </h4>
                <ol className="list-decimal pl-5 space-y-1.5 text-xs text-muted-foreground">
                  {helpInfo.comoUsar.map((passo, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {passo}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {helpInfo?.dicaImportante && (
              <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200">
                <strong>Dica de ouro:</strong> {helpInfo.dicaImportante}
              </div>
            )}

            <div className="pt-4 border-t border-border space-y-2">
              <h4 className="font-bold text-xs text-foreground uppercase tracking-wide">
                Precisa de treinamento completo?
              </h4>
              <p className="text-xs text-muted-foreground">
                Consulte a visão geral de todos os módulos na Central de Ajuda.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsHelpDrawerOpen(false)
                  navigate('/sistema/ajuda')
                }}
                className="w-full text-xs"
              >
                Abrir Central de Ajuda Completa
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
