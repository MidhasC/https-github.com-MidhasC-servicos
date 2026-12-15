import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, MessageCircle, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

const DEMO_URL = buildWhatsAppUrl('Olá! Gostaria de agendar uma demonstração do MIDHAS Gestão.')

const DESTAQUES = [
  'Mesma conta no escritório e no celular',
  'Estados claros em cada documento, do recebimento à efetivação',
  'Comprovantes do campo enviados em poucos toques',
]

const NUMEROS = [
  { valor: '3 em 1', texto: 'Escritório, portal e celular' },
  { valor: '3 toques', texto: 'para enviar um comprovante do campo' },
  { valor: 'Guiada', texto: 'conciliação bancária com sugestões' },
]

export function SiteHero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="scroll-mt-28 bg-gradient-to-br from-[#0B3838] via-[#0E4B4A] to-[#0E7C7B] text-white"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:items-center md:py-24">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
            <Truck className="h-3.5 w-3.5 text-[#14B8A6]" />
            Movimento e controle operacional
          </p>
          <h1
            id="hero-titulo"
            className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            Gestão operacional e financeira para empresas de serviços, transporte e frotas.
          </h1>
          <p className="text-base leading-relaxed text-teal-100">
            O MIDHAS Gestão reúne escritório e campo em um só sistema: conferência de documentos no
            Monitor, conciliação bancária guiada, ordens de serviço, viagens e fechamento pronto
            para o contador.
          </p>
          <ul role="list" className="space-y-2 text-sm text-teal-50">
            {DESTAQUES.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-[#E8940A] font-semibold text-[#0B3838] hover:bg-[#F0A526]"
            >
              <Link to="/login">
                Entrar no sistema
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Agendar demonstração
                <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
              </a>
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/5 p-6 shadow-xl backdrop-blur">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-teal-200">
            Pensado para o dia a dia
          </p>
          <ul role="list" className="grid grid-cols-1 gap-5 sm:grid-cols-3 md:grid-cols-1">
            {NUMEROS.map((n) => (
              <li
                key={n.valor}
                className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0"
              >
                <p className="text-2xl font-black text-white">{n.valor}</p>
                <p className="text-sm text-teal-100">{n.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
