import {
  BarChart3,
  Inbox,
  LifeBuoy,
  Smartphone,
  Wallet,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface GrupoModulo {
  titulo: string
  icone: LucideIcon
  itens: string[]
}

const GRUPOS: GrupoModulo[] = [
  {
    titulo: 'Escritório',
    icone: Wallet,
    itens: [
      'Financeiro com visão do mês',
      'Contas a pagar e a receber',
      'Extratos e conciliação guiada',
      'Recorrências',
      'Importação de planilhas',
      'Movimentação financeira',
    ],
  },
  {
    titulo: 'Operação',
    icone: Wrench,
    itens: [
      'Cadastros de clientes, fornecedores e itens',
      'Orçamentos e pedidos',
      'Ordens de serviço',
      'Contratos e fretes',
      'Viagens',
    ],
  },
  {
    titulo: 'Equipe em campo',
    icone: Smartphone,
    itens: [
      'Envio de comprovantes pelo celular',
      'Meus documentos, com o status de cada envio',
      'Viagens próprias do motorista',
      'Conta corrente e adiantamentos',
    ],
  },
  {
    titulo: 'Monitor de Lançamentos',
    icone: Inbox,
    itens: [
      'Recebimento dos documentos enviados do campo',
      'Conferência do original antes de efetivar',
      'Estados claros do documento, do recebimento à efetivação',
      'Alerta de possíveis duplicados',
    ],
  },
  {
    titulo: 'Relatórios e fechamento',
    icone: BarChart3,
    itens: [
      'Relatórios gerenciais',
      'Fechamento do mês com pendências à vista',
      'Informações prontas para o contador',
    ],
  },
  {
    titulo: 'Acesso e suporte',
    icone: LifeBuoy,
    itens: [
      'Ativação da empresa e convites',
      'Central de ajuda com passo a passo na tela',
      'Instalador para Windows no escritório',
    ],
  },
]

export function SiteModulos() {
  return (
    <section
      id="modulos"
      aria-labelledby="modulos-titulo"
      className="scroll-mt-28 bg-background px-4 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0E7C7B] dark:text-teal-300">
            Módulos
          </p>
          <h2 id="modulos-titulo" className="text-2xl font-black tracking-tight sm:text-3xl">
            Tudo o que a operação precisa, em um só lugar
          </h2>
          <p className="text-muted-foreground">
            Cada área do sistema conversa com as outras: o que chega do campo aparece no Monitor,
            vai para o financeiro e segue para o fechamento.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {GRUPOS.map((grupo) => {
            const Icone = grupo.icone
            return (
              <Card key={grupo.titulo} className="border-border shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E7C7B]/10 text-[#0E7C7B] dark:text-teal-300">
                      <Icone className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold">{grupo.titulo}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul role="list" className="space-y-2 text-sm text-muted-foreground">
                    {grupo.itens.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8940A]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
