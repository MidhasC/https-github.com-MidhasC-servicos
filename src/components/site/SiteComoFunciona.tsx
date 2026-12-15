import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const PASSOS = [
  {
    titulo: 'Ative sua empresa',
    descricao:
      'Informe os dados da empresa, crie o acesso do administrador e use o código de convite, se tiver.',
  },
  {
    titulo: 'Escolha a empresa',
    descricao:
      'Depois de entrar, veja as empresas com vínculo ativo e escolha onde vai operar naquele momento.',
  },
  {
    titulo: 'Comece a usar',
    descricao:
      'Acompanhe o Início, confira o Monitor, concilie o financeiro e receba comprovantes do campo pelo celular.',
  },
]

export function SiteComoFunciona() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="scroll-mt-28 border-y border-border bg-muted/40 px-4 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0E7C7B] dark:text-teal-300">
            Primeiros passos
          </p>
          <h2 id="como-funciona-titulo" className="text-2xl font-black tracking-tight sm:text-3xl">
            Como funciona
          </h2>
          <p className="text-muted-foreground">
            Do primeiro acesso ao uso diário, são três passos. Você pode começar pela ativação da
            sua empresa agora mesmo.
          </p>
          <Button asChild className="bg-[#0E7C7B] font-semibold text-white hover:bg-[#0C6766]">
            <Link to="/ativacao">
              Ativar minha empresa
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <ol className="space-y-4">
          {PASSOS.map((passo, index) => (
            <li
              key={passo.titulo}
              className="flex gap-4 rounded-xl border border-border bg-card p-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B3838] text-sm font-black text-white">
                {index + 1}
              </span>
              <div className="space-y-1">
                <h3 className="font-bold">{passo.titulo}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{passo.descricao}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
