import { WHATSAPP_NUMBER } from '@/config/site'

/**
 * Monta o link de WhatsApp com a mensagem já preenchida.
 * Nada é salvo: a mensagem vai apenas para a conversa aberta pelo usuário.
 */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
