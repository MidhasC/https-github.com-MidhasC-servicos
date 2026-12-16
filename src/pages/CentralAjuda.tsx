import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  Inbox,
  LifeBuoy,
  LogIn,
  MapPin,
  Search,
  Send,
  Star,
  Wallet,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { AJUDA_CATEGORIAS, AJUDA_ARTIGOS, buscarArtigos } from '@/data/ajudaArtigos'
import type { AjudaArtigo } from '@/data/ajudaArtigos'

const CATEGORIA_ICONE: Record<string, typeof FolderOpen> = {
  'primeiros-passos': LogIn,
  'extrato-conciliacao': Wallet,
  'importacao-planilhas': FileSpreadsheet,
  'envio-documentos': Send,
  'backup-recuperacao': LifeBuoy,
}

function ArtigoCard({ artigo, onAbrir }: { artigo: AjudaArtigo; onAbrir: (id: string) => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onAbrir(artigo.id)}
        aria-describedby={`artigo-resumo-${artigo.id}`}
        className="group w-full rounded-xl border border-border bg-card p-4 text-left shadow-sm transition hover:border-[#0E7C7B]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="flex items-start justify-between gap-3">
          <span className="font-bold text-foreground group-hover:text-[#0E7C7B] dark:group-hover:text-teal-300">
            {artigo.titulo}
          </span>
          {artigo.destaque && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E8940A]/15 px-2.5 py-0.5 text-xs font-semibold text-[#B36F00] dark:text-amber-300">
              <Star className="h-3 w-3" aria-hidden="true" />
              Importante
            </span>
          )}
        </div>
        <p id={`artigo-resumo-${artigo.id}`} className="mt-1 text-sm text-muted-foreground">
          {artigo.oQueFaz.length > 110 ? `${artigo.oQueFaz.slice(0, 110)}…` : artigo.oQueFaz}
        </p>
      </button>
    </li>
  )
}

function ArtigoDetalhe({ artigo, onVoltar }: { artigo: AjudaArtigo; onVoltar: () => void }) {
  return (
    <article aria-labelledby="artigo-titulo" className="space-y-5">
      <button
        type="button"
        onClick={onVoltar}
        className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-[#0E7C7B] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-teal-300"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Voltar para todos os artigos
      </button>

      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#0E7C7B] dark:text-teal-300">
          {AJUDA_CATEGORIAS.find((c) => c.id === artigo.categoria)?.nome}
        </p>
        <h1 id="artigo-titulo" className="text-2xl font-black tracking-tight sm:text-3xl">
          {artigo.titulo}
        </h1>
      </header>

      <div className="space-y-4 rounded-xl border border-border bg-card p-5 shadow-sm">
        <section aria-labelledby="artigo-o-que-faz" className="space-y-1">
          <h2
            id="artigo-o-que-faz"
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#0E7C7B] dark:text-teal-300"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            O que a função faz
          </h2>
          <p className="text-sm leading-relaxed text-foreground">{artigo.oQueFaz}</p>
        </section>

        <section aria-labelledby="artigo-onde" className="space-y-1">
          <h2
            id="artigo-onde"
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#0E7C7B] dark:text-teal-300"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Onde encontrar
          </h2>
          <p className="text-sm leading-relaxed text-foreground">{artigo.ondeEncontrar}</p>
        </section>

        <section aria-labelledby="artigo-passos" className="space-y-2">
          <h2
            id="artigo-passos"
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#0E7C7B] dark:text-teal-300"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            Passos a seguir
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground">
            {artigo.passos.map((passo, i) => (
              <li key={i}>{passo}</li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="artigo-confirmar"
          className="rounded-lg border border-[#0E7C7B]/25 bg-[#0E7C7B]/5 p-4"
        >
          <h2
            id="artigo-confirmar"
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#0E7C7B] dark:text-teal-300"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Como confirmar o resultado
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-foreground">{artigo.comoConfirmar}</p>
        </section>
      </div>
    </article>
  )
}

export default function CentralAjuda() {
  const [termo, setTermo] = useState('')
  const [artigoAbertoId, setArtigoAbertoId] = useState<string | null>(null)

  useEffect(() => {
    const tituloAnterior = document.title
    document.title = 'Central de Ajuda | MIDHAS Gestão'
    return () => {
      document.title = tituloAnterior
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [artigoAbertoId])

  const resultados = useMemo(() => {
    if (!termo.trim()) return null
    return buscarArtigos(termo)
  }, [termo])

  const artigoAberto = AJUDA_ARTIGOS.find((a) => a.id === artigoAbertoId) ?? null
  const destaque = AJUDA_ARTIGOS.find((a) => a.destaque) ?? null

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#conteudo-ajuda"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:ring-2 focus:ring-ring"
      >
        Pular para o conteúdo
      </a>

      {/* Header com a identidade do site institucional */}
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
            <Link to="/login">Entrar no sistema</Link>
          </Button>
        </div>
      </header>

      <main id="conteudo-ajuda" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* Faixa de título com gradiente petróleo, igual ao hero do site */}
        <section className="bg-gradient-to-br from-[#0B3838] via-[#0E4B4A] to-[#0E7C7B] text-white">
          <div className="mx-auto max-w-4xl space-y-5 px-4 py-12 sm:py-16">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100">
              <LifeBuoy className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
              Central de Ajuda
            </p>
            <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Como podemos ajudar você hoje?
            </h1>
            <p className="max-w-2xl text-base text-teal-100">
              Procure pelo tema que você precisa — por exemplo: OFX, planilha, comprovante ou XML —
              ou navegue pelas categorias abaixo. Todo o passo a passo usa os mesmos nomes de menus
              e botões que você vê no sistema.
            </p>
            <form role="search" onSubmit={(e) => e.preventDefault()} className="relative max-w-2xl">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <label htmlFor="ajuda-busca" className="sr-only">
                Buscar artigo na Central de Ajuda
              </label>
              <Input
                id="ajuda-busca"
                type="search"
                value={termo}
                onChange={(e) => {
                  setTermo(e.target.value)
                  setArtigoAbertoId(null)
                }}
                placeholder='Buscar por "OFX", "planilha", "comprovante", "XML"…'
                className="h-12 rounded-full border-white/30 bg-white/95 pl-10 pr-4 text-foreground shadow-lg focus-visible:ring-2 focus-visible:ring-[#E8940A]"
              />
            </form>
          </div>
        </section>

        <div className="mx-auto w-full max-w-4xl px-4 py-10">
          {artigoAberto ? (
            <ArtigoDetalhe artigo={artigoAberto} onVoltar={() => setArtigoAbertoId(null)} />
          ) : resultados ? (
            <section aria-labelledby="resultados-titulo" className="space-y-4">
              <h2 id="resultados-titulo" className="text-lg font-bold">
                {resultados.length === 0
                  ? `Nenhum artigo encontrado para "${termo}"`
                  : `${resultados.length} ${resultados.length === 1 ? 'artigo encontrado' : 'artigos encontrados'} para "${termo}"`}
              </h2>
              {resultados.length === 0 ? (
                <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
                  Tente outro termo — por exemplo: <strong>OFX</strong>, <strong>planilha</strong>,{' '}
                  <strong>comprovante</strong>, <strong>XML</strong>, <strong>monitor</strong>,{' '}
                  <strong>fechamento</strong> — ou navegue pelas categorias abaixo.
                </div>
              ) : (
                <ul role="list" className="space-y-3">
                  {resultados.map((artigo) => (
                    <ArtigoCard key={artigo.id} artigo={artigo} onAbrir={setArtigoAbertoId} />
                  ))}
                </ul>
              )}
            </section>
          ) : (
            <div className="space-y-10">
              {/* Artigo em destaque: os três momentos do comprovante */}
              {destaque && (
                <section
                  aria-labelledby="destaque-titulo"
                  className="rounded-2xl border-2 border-[#E8940A]/50 bg-[#E8940A]/10 p-6"
                >
                  <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B36F00] dark:text-amber-300">
                    <Star className="h-4 w-4" aria-hidden="true" />
                    Entenda de uma vez: os três momentos do comprovante
                  </p>
                  <h2 id="destaque-titulo" className="text-xl font-black tracking-tight">
                    {destaque.titulo}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground">
                    Receber um comprovante, salvar a conferência e efetivar o lançamento são
                    momentos diferentes — e é o Monitor de Lançamentos que separa um do outro. Só o
                    terceiro momento gera valor no caixa.
                  </p>
                  <Button
                    onClick={() => setArtigoAbertoId(destaque.id)}
                    className="mt-4 bg-[#E8940A] font-semibold text-[#0B3838] hover:bg-[#F0A526]"
                  >
                    Ler o artigo completo
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Button>
                </section>
              )}

              {/* Categorias */}
              <section aria-labelledby="categorias-titulo" className="space-y-6">
                <h2 id="categorias-titulo" className="text-lg font-bold">
                  Navegue por categoria
                </h2>
                {AJUDA_CATEGORIAS.map((cat) => {
                  const Icone = CATEGORIA_ICONE[cat.id] ?? FolderOpen
                  const artigos = AJUDA_ARTIGOS.filter((a) => a.categoria === cat.id)
                  return (
                    <div key={cat.id} className="space-y-3">
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0E7C7B]/10 text-[#0E7C7B] dark:text-teal-300"
                        >
                          <Icone className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="font-bold text-foreground">{cat.nome}</h3>
                          <p className="text-sm text-muted-foreground">{cat.descricao}</p>
                        </div>
                      </div>
                      {artigos.length === 0 ? (
                        <p className="rounded-lg border border-dashed border-border bg-muted/40 p-4 text-sm text-muted-foreground">
                          Nenhum artigo publicado nesta categoria ainda. As instruções de backup e
                          recuperação constam na lista de pendências da entrega (aguardando
                          confirmação na versão distribuída).
                        </p>
                      ) : (
                        <ul role="list" className="grid gap-3 sm:grid-cols-2">
                          {artigos.map((artigo) => (
                            <ArtigoCard
                              key={artigo.id}
                              artigo={artigo}
                              onAbrir={setArtigoAbertoId}
                            />
                          ))}
                        </ul>
                      )}
                    </div>
                  )
                })}
              </section>

              {/* Pendências da entrega (fora do escopo público confirmado) */}
              <section
                aria-labelledby="pendencias-titulo"
                className="rounded-2xl border border-border bg-muted/40 p-6"
              >
                <h2 id="pendencias-titulo" className="flex items-center gap-2 text-lg font-bold">
                  <ExternalLink
                    className="h-5 w-5 text-[#0E7C7B] dark:text-teal-300"
                    aria-hidden="true"
                  />
                  Pendências de confirmação (fora desta página)
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Os itens abaixo aparecem no guia de ajuda (revisão <strong>bf86de6</strong>, ramo{' '}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">revisao/guia-ajuda</code>),
                  mas dependem de confirmação nas telas da versão distribuída (gestao.html,
                  cadastros.html, index.html, web/src/app/e/page.tsx — repositório MidhasC/servicos,
                  inacessível nesta entrega) e por isso NÃO foram publicados como instrução passo a
                  passo:
                </p>
                <Accordion type="single" collapsible className="mt-4">
                  <AccordionItem value="p1">
                    <AccordionTrigger className="text-sm font-semibold">
                      1. Orientação sobre leitura de XML de documentos fiscais
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">
                      A política de até onde o sistema lê o XML e a orientação de consulta de
                      situação nos portais oficiais (Receita Federal / SEFAZ) deve ser reproduzida
                      com as palavras exatas do guia. Enquanto o guia não é reapresentado, a seção
                      "XML de documentos fiscais" da categoria "Envio e conferência de documentos"
                      registra o tema sem publicar a política reescrita.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="p2">
                    <AccordionTrigger className="text-sm font-semibold">
                      2. Backup e recuperação — categoria sem artigo
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">
                      Nenhuma instrução de backup/recuperação existe no código desta revisão e o
                      guia (única fonte autorizada para o tema) não pôde ser consultado. A categoria
                      foi mantida vazia com aviso visível.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="p3">
                    <AccordionTrigger className="text-sm font-semibold">
                      3. Revisão do guia não publicada no GitHub
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">
                      O commit <code className="rounded bg-muted px-1 py-0.5 text-xs">bf86de6</code>{' '}
                      existe apenas localmente no ramo{' '}
                      <code className="rounded bg-muted px-1 py-0.5 text-xs">
                        revisao/guia-ajuda
                      </code>{' '}
                      (não publicado). A conferência dos nomes de menus/botões citados no guia
                      contra as telas reais da versão distribuída fica como tarefa de validação.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </section>
            </div>
          )}

          {/* Navegação de volta */}
          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Button asChild variant="outline">
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                Voltar para o site
              </Link>
            </Button>
            <Button asChild className="bg-[#0E7C7B] font-semibold text-white hover:bg-[#0C6766]">
              <Link to="/login">
                Entrar no sistema
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </main>

      {/* Rodapé com a identidade do site */}
      <footer className="bg-[#0B3838] px-4 py-8 text-teal-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="font-bold text-white">MIDHAS Gestão · Central de Ajuda</p>
          <nav aria-label="Rodapé da ajuda">
            <ul role="list" className="flex flex-wrap gap-4">
              <li>
                <Link
                  to="/"
                  className="rounded underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Site institucional
                </Link>
              </li>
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
                  to="/sistema/ajuda"
                  className="rounded underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Ajuda interna (logado)
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  )
}
