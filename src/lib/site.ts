// Constantes compartilhadas do site (domínio oficial e contato de shows).
// Fonte dos dados: links já publicados em gabrielbebici.com/shows.

// Domínio canônico em produção (os links do próprio site usam o www).
export const SITE_URL = "https://www.gabrielbebici.com";

// WhatsApp de contato para shows (mesmo número já usado nos botões da página /shows).
export const WHATSAPP_NUMBER = "5527995096289";

// Mensagem padrão já usada nos botões de orçamento da página /shows.
export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá, gostaria de fazer um orçamento para um evento particular!";

// Monta o link do WhatsApp com a mensagem já preenchida.
export const whatsappUrl = (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Registra o clique no WhatsApp no Google Tag Manager.
// Mantém o mesmo nome de evento ("whatsapp_click") que a página já enviava,
// para não quebrar conversões configuradas nos anúncios.
export const trackWhatsAppClick = (label = "") => {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  if (!w.dataLayer) return;
  w.dataLayer.push({
    event: "whatsapp_click",
    label,
    timestamp: new Date().toISOString(),
  });
};
