/**
 * Configuration for WhatsApp rotation and site constants
 */

export const WHATSAPP_POOLS = {
  TESTE: [
    "5555555555555", // TELEFONE 1
    "5555555555555", // TELEFONE 2
    "5555555555555", // TELEFONE 3
    "5555555555555", // TELEFONE 4
    "5555555555555", // TELEFONE 5
    "5555555555555", // TELEFONE 6
    "5555555555555", // TELEFONE 7
    "5555555555555", // TELEFONE 8
  ],
  COMPRA: [
    "5555555555555", // TELEFONE 1
    "5555555555555", // TELEFONE 2
    "5555555555555", // TELEFONE 3
    "5555555555555", // TELEFONE 4
    "5555555555555", // TELEFONE 5
    "5555555555555", // TELEFONE 6
    "5555555555555", // TELEFONE 7
    "5555555555555", // TELEFONE 8
  ],
  COMPLETO: [
    "5555555555555", // TELEFONE 1
    "5555555555555", // TELEFONE 2
    "5555555555555", // TELEFONE 3
    "5555555555555", // TELEFONE 4
    "5555555555555", // TELEFONE 5
    "5555555555555", // TELEFONE 6
    "5555555555555", // TELEFONE 7
    "5555555555555", // TELEFONE 8
  ],
  HOME: [
    "5555555555555", // TELEFONE 1
    "5555555555555", // TELEFONE 2
    "5555555555555", // TELEFONE 3
    "5555555555555", // TELEFONE 4
    "5555555555555", // TELEFONE 5
    "5555555555555", // TELEFONE 6
    "5555555555555", // TELEFONE 7
    "5555555555555", // TELEFONE 8
  ],
};

export const SITE_CONFIG = {
  name: "COLOQUE_NOME_DO_SITE_AQUI",
  email: "COLOQUE_SEU_EMAIL_AQUI",
  address: "COLOQUE_SEU_ENDEREÇO_AQUI",
  cnpj: "COLOQUE_SEU_CPF/CNPJ_AQUI",
  description: "Filmes My View - O maior portal de compra de IPTV e P2P",
  regionTitle: "Atendimento 100% ONLINE",
  footerDisclaimer: "Venha Conferir com um teste Gratuito de 2 horas",
  copyright: "© 2026 Filmes My View - Melhor No Rank em 2026"
};

export type PoolType = keyof typeof WHATSAPP_POOLS;

export function getActiveWhatsApp(pool: PoolType = "TESTE"): string {
  const numbers = WHATSAPP_POOLS[pool];
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  return numbers[dayOfYear % numbers.length];
}

export function getWhatsAppLink(
  message: string = "Olá, gostaria de um teste gratuito.",
  pool: PoolType = "TESTE"
): string {
  const number = getActiveWhatsApp(pool);
  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encodedMsg}`;
}
