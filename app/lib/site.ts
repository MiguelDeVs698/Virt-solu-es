// Dados de contato da Virt usados em várias partes do site.

const MENSAGEM_WHATSAPP =
  "Olá! Vim pelo site da Virt e gostaria de falar sobre a TI da minha empresa.";

export const WHATSAPP_URL = `https://wa.me/5583998176828?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`;

export const LINKS_MENU = [
  { href: "#servicos", rotulo: "Serviços" },
  { href: "#ao-vivo", rotulo: "Como cuidamos" },
  { href: "#etapas", rotulo: "Etapas" },
  { href: "#sobre", rotulo: "Sobre" },
] as const;
