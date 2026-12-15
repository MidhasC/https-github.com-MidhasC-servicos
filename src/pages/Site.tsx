import { useEffect } from 'react'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteHero } from '@/components/site/SiteHero'
import { SiteModulos } from '@/components/site/SiteModulos'
import { SiteParaQuem, SiteDiferenciais } from '@/components/site/SiteBeneficios'
import { SiteComoFunciona } from '@/components/site/SiteComoFunciona'
import { SiteContato } from '@/components/site/SiteContato'
import { SiteFaq } from '@/components/site/SiteFaq'
import { SiteFooter } from '@/components/site/SiteFooter'

export default function Site() {
  useEffect(() => {
    const tituloAnterior = document.title
    document.title =
      'MIDHAS Gestão | Gestão operacional e financeira para serviços, transporte e frotas'
    return () => {
      document.title = tituloAnterior
    }
  }, [])

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:ring-2 focus:ring-ring"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
        <SiteHero />
        <SiteModulos />
        <SiteParaQuem />
        <SiteDiferenciais />
        <SiteComoFunciona />
        <SiteContato />
        <SiteFaq />
      </main>
      <SiteFooter />
    </div>
  )
}
