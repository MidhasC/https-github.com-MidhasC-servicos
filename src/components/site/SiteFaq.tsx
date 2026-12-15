import { ChevronDown } from 'lucide-react'

const PERGUNTAS = [
  {
    pergunta: 'Preciso instalar algo?',
    resposta:
      'Não. O MIDHAS Gestão funciona no navegador. Para quem usa o computador do escritório, também há um instalador para Windows.',
  },
  {
    pergunta: 'Funciona no celular?',
    resposta:
      'Sim. O envio de comprovantes, as viagens e a conta corrente foram pensados para o celular, com poucos toques.',
  },
  {
    pergunta: 'Como ativo minha empresa?',
    resposta:
      'Pela tela de ativação, com os dados da empresa, o e-mail do administrador e o código de convite, quando houver. Depois é só escolher a empresa para operar.',
  },
  {
    pergunta: 'Os dados ficam salvos?',
    resposta:
      'Este site não salva nenhum dado. O formulário de contato apenas monta uma mensagem e abre o seu WhatsApp, onde você confirma o envio.',
  },
]

export function SiteFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      className="scroll-mt-28 border-t border-border bg-muted/40 px-4 py-16 md:py-20"
    >
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-3 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0E7C7B] dark:text-teal-300">
            Dúvidas
          </p>
          <h2 id="faq-titulo" className="text-2xl font-black tracking-tight sm:text-3xl">
            Perguntas frequentes
          </h2>
        </div>
        <div className="divide-y divide-border rounded-xl border border-border bg-card px-5">
          {PERGUNTAS.map((item) => (
            <details key={item.pergunta} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {item.pergunta}
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-muted-foreground motion-safe:transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
