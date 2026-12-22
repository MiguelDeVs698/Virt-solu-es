// Dados da Virt usados em várias partes do site.

// Endereço público do site (prévia do link no WhatsApp, sitemap). Em dez/2026 só o endereço
// com www tinha certificado HTTPS válido.
export const SITE_URL = "https://www.virtsolucoes.com.br";

const MENSAGEM_WHATSAPP =
  "Olá! Vim pelo site da Virt e gostaria de falar sobre a TI da minha empresa.";

export const WHATSAPP_URL = `https://wa.me/5583998176828?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`;

export const TELEFONE = { texto: "+55 83 99817-6828", href: "tel:+5583998176828" };
export const EMAIL = "rodrigo@virtsolucoes.com.br";

export const INSTAGRAM = "https://www.instagram.com/virtsolucoes";
export const LINKEDIN = "https://www.linkedin.com/company/virtsolucoes";
export const NOFER = "https://www.instagram.com/nofertech";

// Com "/" na frente, os links funcionam também a partir da página de privacidade
export const LINKS_MENU = [
  { href: "/#servicos", rotulo: "Serviços" },
  { href: "/#ao-vivo", rotulo: "Como cuidamos" },
  { href: "/#etapas", rotulo: "Etapas" },
  { href: "/#sobre", rotulo: "Sobre" },
] as const;
