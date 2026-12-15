import { useState, type FormEvent } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CONTACT_EMAIL } from '@/config/site'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

interface ContatoErros {
  nome?: string
  mensagem?: string
}

export function SiteContato() {
  const [nome, setNome] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [errors, setErrors] = useState<ContatoErros>({})
  const [status, setStatus] = useState('')

  // Este formulário não salva nada: apenas monta a mensagem e abre o WhatsApp da empresa.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors: ContatoErros = {}
    if (!nome.trim()) nextErrors.nome = 'Informe seu nome'
    if (!mensagem.trim()) nextErrors.mensagem = 'Escreva a mensagem que deseja enviar'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('')
      return
    }

    const linhas = [`Olá! Meu nome é ${nome.trim()}.`]
    if (empresa.trim()) linhas.push(`Empresa: ${empresa.trim()}`)
    if (email.trim()) linhas.push(`E-mail: ${email.trim()}`)
    if (telefone.trim()) linhas.push(`Telefone: ${telefone.trim()}`)
    linhas.push('', mensagem.trim())

    window.open(buildWhatsAppUrl(linhas.join('\n')), '_blank', 'noopener,noreferrer')
    setStatus(
      'Abrimos o WhatsApp com a sua mensagem. Confirme o envio por lá: nada foi salvo neste site.',
    )
  }

  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="scroll-mt-28 bg-background px-4 py-16 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
        <div className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0E7C7B] dark:text-teal-300">
            Contato
          </p>
          <h2 id="contato-titulo" className="text-2xl font-black tracking-tight sm:text-3xl">
            Fale com a gente
          </h2>
          <p className="text-muted-foreground">
            Conte um pouco sobre a sua operação e a equipe responde pelo WhatsApp. Você também pode
            escrever por e-mail.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <Button asChild variant="outline" className="justify-start">
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp da empresa
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <Mail className="mr-2 h-4 w-4" />
                {CONTACT_EMAIL}
              </a>
            </Button>
          </div>
        </div>

        <Card className="border-border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl font-bold">Envie sua mensagem</CardTitle>
            <p className="text-xs text-muted-foreground">
              Campos com * são obrigatórios. Este formulário não salva dados: ele abre o WhatsApp
              com a mensagem pronta para você enviar.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="contato-nome" className="text-xs font-semibold">
                  Seu nome{' '}
                  <span aria-hidden="true" className="text-destructive">
                    *
                  </span>
                </Label>
                <Input
                  id="contato-nome"
                  autoComplete="name"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  aria-invalid={errors.nome ? true : undefined}
                  aria-describedby={errors.nome ? 'contato-nome-erro' : undefined}
                />
                {errors.nome && (
                  <p id="contato-nome-erro" className="text-xs font-medium text-destructive">
                    {errors.nome}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contato-empresa" className="text-xs font-semibold">
                  Empresa
                </Label>
                <Input
                  id="contato-empresa"
                  autoComplete="organization"
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contato-email" className="text-xs font-semibold">
                    E-mail
                  </Label>
                  <Input
                    id="contato-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contato-telefone" className="text-xs font-semibold">
                    Telefone
                  </Label>
                  <Input
                    id="contato-telefone"
                    type="tel"
                    autoComplete="tel"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contato-mensagem" className="text-xs font-semibold">
                  Mensagem{' '}
                  <span aria-hidden="true" className="text-destructive">
                    *
                  </span>
                </Label>
                <Textarea
                  id="contato-mensagem"
                  rows={4}
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  aria-invalid={errors.mensagem ? true : undefined}
                  aria-describedby={errors.mensagem ? 'contato-mensagem-erro' : undefined}
                />
                {errors.mensagem && (
                  <p id="contato-mensagem-erro" className="text-xs font-medium text-destructive">
                    {errors.mensagem}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-[#0E7C7B] font-semibold text-white hover:bg-[#0C6766]"
              >
                Enviar pelo WhatsApp
              </Button>

              <p role="status" className="min-h-[1.25rem] text-xs text-muted-foreground">
                {status}
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
