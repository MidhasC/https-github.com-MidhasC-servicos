import { Link } from 'react-router-dom'
import { CONTACT_EMAIL, SITE_DOMAIN } from '@/config/site'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

export function SiteFooter() {
  const anoAtual = new Date().getFullYear()
  return (
    <footer className="bg-[#0B3838] px-4 py-12 text-teal-50">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <p className="text-lg font-black tracking-tight text-white">MIDHAS Gestão</p>
          <p className="text-sm text-teal-100">
            Gestão operacional e financeira para empresas de serviços, transporte e frotas.
          </p>
          <p className="text-sm font-semibold text-teal-200">{SITE_DOMAIN}</p>
        </div>

        <nav aria-label="Rodapé">
          <ul role="list" className="space-y-2 text-sm">
            <li>
              <Link
                to="/login"
                className="rounded underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Entrar no sistema
              </Link>
            </li>
            <li>
              <Link
                to="/ativacao"
                className="rounded underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Ativar minha empresa
              </Link>
            </li>
            <li>
              <Link
                to="/ajuda"
                className="rounded underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Ajuda
              </Link>
            </li>
            <li>
              <a
                href="#modulos"
                className="rounded underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Módulos
              </a>
            </li>
            <li>
              <a
                href="#contato"
                className="rounded underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Contato
              </a>
            </li>
          </ul>
        </nav>

        <div className="space-y-2 text-sm">
          <p className="font-semibold text-white">Fale conosco</p>
          <p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              WhatsApp da empresa
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </p>
          <p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="rounded underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-xs text-teal-200">
        © {anoAtual} MIDHAS Gestão · midhasgestao.com.br. Todos os direitos reservados.
      </div>
    </footer>
  )
}
