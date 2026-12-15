import {
  Building2,
  Car,
  Inbox,
  MessageCircle,
  RefreshCw,
  Send,
  Smartphone,
  Truck,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const PARA_QUEM: { titulo: string; descricao: string; icone: LucideIcon }[] = [
  {
    titulo: 'Empresas de serviços',
    descricao:
      'Orçamentos, ordens de serviço com estados claros, cadastros de clientes e controle de contas a receber.',
    icone: Wrench,
  },
  {
    titulo: 'Transporte',
    descricao:
      'Viagens com adiantamento, despesas comprovadas pelo motorista, fretes e conta corrente de cada colaborador.',
    icone: Truck,
  },
  {
    titulo: 'Frotas',
    descricao:
      'Acompanhamento de veículos e despesas, com comprovantes enviados do campo direto para o escritório.',
    icone: Car,
  },
]

const DIFERENCIAIS: { titulo: string; descricao: string; icone: LucideIcon }[] = [
  {
    titulo: 'Mesma conta no escritório e no celular',
    descricao: 'Quem lança no escritório e quem envia do campo usa o mesmo acesso.',
    icone: Smartphone,
  },
  {
    titulo: 'Escolha de empresa com vínculos ativos',
    descricao: 'Quem trabalha com mais de uma empresa escolhe onde operar, sem misturar dados.',
    icone: Building2,
  },
  {
    titulo: 'Estados claros de cada documento',
    descricao:
      'Cada comprovante mostra em que etapa está: recebido, em conferência ou aguardando efetivação.',
    icone: Inbox,
  },
  {
    titulo: 'Conciliação guiada',
    descricao:
      'O extrato bancário é comparado com os lançamentos, com divergências e sugestões de correspondência.',
    icone: RefreshCw,
  },
  {
    titulo: 'Envio de comprovante em poucos toques',
    descricao: 'Empresa, arquivo e confirmação: o comprovante sai do celular em segundos.',
    icone: Send,
  },
  {
    titulo: 'WhatsApp Business da sua empresa',
    descricao:
      'Um canal adicional de atendimento pelo WhatsApp Business da própria empresa, ao lado do sistema.',
    icone: MessageCircle,
  },
]

export function SiteParaQuem() {
  return (
    <section
      id="para-quem"
      aria-labelledby="para-quem-titulo"
      className="scroll-mt-28 border-y border-border bg-muted/40 px-4 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0E7C7B] dark:text-teal-300">
            Para quem é
          </p>
          <h2 id="para-quem-titulo" className="text-2xl font-black tracking-tight sm:text-3xl">
            Feito para quem serve, transporta e cuida de frotas
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PARA_QUEM.map((item) => {
            const Icone = item.icone
            return (
              <Card key={item.titulo} className="border-border bg-card">
                <CardHeader className="space-y-3 pb-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0E7C7B] text-white">
                    <Icone className="h-5 w-5" />
                  </span>
                  <CardTitle>
                    <h3 className="text-lg font-bold">{item.titulo}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.descricao}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function SiteDiferenciais() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-titulo"
      className="scroll-mt-28 bg-background px-4 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0E7C7B] dark:text-teal-300">
            Diferenciais
          </p>
          <h2 id="diferenciais-titulo" className="text-2xl font-black tracking-tight sm:text-3xl">
            Por que escolher o MIDHAS Gestão
          </h2>
        </div>
        <ul role="list" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DIFERENCIAIS.map((item) => {
            const Icone = item.icone
            return (
              <li
                key={item.titulo}
                className="flex gap-4 rounded-xl border border-border bg-card p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8940A]/15 text-[#9A5F00] dark:text-amber-300">
                  <Icone className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <h3 className="font-bold">{item.titulo}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.descricao}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
