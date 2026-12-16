import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from 'next-themes'
import { Toaster } from '@/components/ui/sonner'
import { ScreenHelpProvider } from '@/contexts/ScreenHelpContext'

import Layout from '@/components/Layout'
import Index from '@/pages/Index'
import Site from '@/pages/Site'
import CentralAjuda from '@/pages/CentralAjuda'
import Ativacao from '@/pages/Ativacao'
import Empresas from '@/pages/Empresas'
import Inicio from '@/pages/Inicio'
import MonitorList from '@/pages/MonitorList'
import MonitorDetail from '@/pages/MonitorDetail'
import FinanceiroOverview from '@/pages/FinanceiroOverview'
import Movimentacao from '@/pages/Movimentacao'
import ContasPagarReceberPage from '@/pages/ContasPagarReceber'
import ExtratosConciliacao from '@/pages/ExtratosConciliacao'
import Recorrencias from '@/pages/Recorrencias'
import ImportarPlanilha from '@/pages/ImportarPlanilha'
import Cadastros from '@/pages/Cadastros'
import ItensServicos from '@/pages/ItensServicos'
import OrdensServico from '@/pages/OrdensServico'
import Viagens from '@/pages/Viagens'
import OperacaoSimples from '@/pages/OperacaoSimples'
import Relatorios from '@/pages/Relatorios'
import Fechamento from '@/pages/Fechamento'
import EnviarComprovante from '@/pages/EnviarComprovante'
import MeusDocumentos from '@/pages/MeusDocumentos'
import MinhasViagens from '@/pages/MinhasViagens'
import MinhaContaCorrente from '@/pages/MinhaContaCorrente'
import Ajuda from '@/pages/Ajuda'
import Configuracoes from '@/pages/Configuracoes'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ScreenHelpProvider>
        <BrowserRouter>
          <Routes>
            {/* Public marketing site (midhasgestao.com.br) */}
            <Route path="/" element={<Site />} />

            {/* Central de Ajuda pública (conteúdo estático do guia) */}
            <Route path="/ajuda" element={<Ajuda />} />

            {/* Login do sistema e rotas públicas de entrada */}
            <Route path="/login" element={<Index />} />
            <Route path="/ativacao" element={<Ativacao />} />
            <Route path="/empresas" element={<Empresas />} />

            {/* Authenticated Global App Shell */}
            <Route element={<Layout />}>
              <Route path="/inicio" element={<Inicio />} />

              {/* Monitor de Lançamentos */}
              <Route path="/monitor" element={<MonitorList />} />
              <Route path="/monitor/:id" element={<MonitorDetail />} />

              {/* Financeiro */}
              <Route path="/financeiro" element={<FinanceiroOverview />} />
              <Route path="/financeiro/movimentacao" element={<Movimentacao />} />
              <Route
                path="/financeiro/contas-a-pagar"
                element={<ContasPagarReceberPage tipo="pagar" />}
              />
              <Route
                path="/financeiro/contas-a-receber"
                element={<ContasPagarReceberPage tipo="receber" />}
              />
              <Route path="/financeiro/extratos" element={<ExtratosConciliacao />} />
              <Route path="/financeiro/recorrencias" element={<Recorrencias />} />
              <Route path="/financeiro/importar" element={<ImportarPlanilha />} />

              {/* Operação */}
              <Route path="/operacao/cadastros" element={<Cadastros />} />
              <Route path="/operacao/itens-servicos" element={<ItensServicos />} />
              <Route path="/operacao/ordens-servico" element={<OrdensServico />} />
              <Route path="/operacao/viagens" element={<Viagens />} />
              <Route path="/operacao/orcamentos" element={<OperacaoSimples tipo="orcamentos" />} />
              <Route path="/operacao/pedidos" element={<OperacaoSimples tipo="pedidos" />} />
              <Route path="/operacao/contratos" element={<OperacaoSimples tipo="contratos" />} />
              <Route path="/operacao/fretes" element={<OperacaoSimples tipo="fretes" />} />

              {/* Controladoria & Fechamento */}
              <Route path="/relatorios" element={<Relatorios />} />
              <Route path="/fechamento" element={<Fechamento />} />

              {/* Mobile Field Experience */}
              <Route path="/enviar-comprovante" element={<EnviarComprovante />} />
              <Route path="/meus-documentos" element={<MeusDocumentos />} />
              <Route path="/minhas-viagens" element={<MinhasViagens />} />
              <Route path="/minha-conta" element={<MinhaContaCorrente />} />

              {/* Support & System Setup */}
              <Route path="/sistema/ajuda" element={<Ajuda />} />
              <Route path="/configuracoes" element={<Configuracoes />} />
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster richColors position="top-right" />
      </ScreenHelpProvider>
    </ThemeProvider>
  )
}
