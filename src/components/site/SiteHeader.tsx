import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const NAV_ITEMS = [
  { href: '#modulos', label: 'Módulos' },
  { href: '#para-quem', label: 'Para quem é' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#contato', label: 'Contato' },
  { href: '#faq', label: 'Dúvidas' },
  { href: '/ajuda', label: 'Ajuda' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E7C7B] text-lg font-black text-white"
          >
            M
          </span>
          <span className="font-black tracking-tight text-[#0E7C7B] dark:text-teal-300">
            MIDHAS Gestão
          </span>
        </Link>
        <Button
          asChild
          size="sm"
          className="bg-[#0E7C7B] font-semibold text-white hover:bg-[#0C6766]"
        >
          <Link to="/login">Entrar</Link>
        </Button>
      </div>
      <nav aria-label="Principal" className="border-t border-border/60">
        <ul role="list" className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 text-sm">
          {NAV_ITEMS.map((item) => (
            <li key={item.href} className="shrink-0">
              {item.href.startsWith('/') ? (
                <Link
                  to={item.href}
                  className="block rounded-md px-3 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href}
                  className="block rounded-md px-3 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
