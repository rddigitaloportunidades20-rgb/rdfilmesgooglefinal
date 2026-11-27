/**
 * Configuration for WhatsApp rotation and site constants
 */

export const WHATSAPP_POOLS = {
  TESTE: [
    "554398561481", // TELEFONE 1
    "554398561481", // TELEFONE 2
    "554398561481", // TELEFONE 3
    "554398561481", // TELEFONE 4
    "554398561481", // TELEFONE 5
    "554398561481", // TELEFONE 6
    "554398561481", // TELEFONE 7
    "554398561481", // TELEFONE 8
  ],
  COMPRA: [
    "554398561481", // TELEFONE 1
    "554398561481", // TELEFONE 2
    "554398561481", // TELEFONE 3
    "554398561481", // TELEFONE 4
    "554398561481", // TELEFONE 5
    "554398561481", // TELEFONE 6
    "554398561481", // TELEFONE 7
    "554398561481", // TELEFONE 8
  ],
  COMPLETO: [
    "554398561481", // TELEFONE 1
    "554398561481", // TELEFONE 2
    "554398561481", // TELEFONE 3
    "554398561481", // TELEFONE 4
    "554398561481", // TELEFONE 5
    "554398561481", // TELEFONE 6
    "554398561481", // TELEFONE 7
    "554398561481", // TELEFONE 8
  ],
  HOME: [
    "554398561481", // TELEFONE 1
    "554398561481", // TELEFONE 2
    "554398561481", // TELEFONE 3
    "554398561481", // TELEFONE 4
    "554398561481", // TELEFONE 5
    "554398561481", // TELEFONE 6
    "554398561481", // TELEFONE 7
    "554398561481", // TELEFONE 8
  ],
};

export const WHATSAPP_MODAL_CONFIG = {
  ativo: true,
  modelo: 1 as 1 | 2,
  nomeObrigatorio: false,
  telefoneObrigatorio: true,
  titulo: "Vamos começar seu atendimento?",
  subtitulo: "Preencha os dados abaixo para continuar.",
  rotuloNome: "Seu nome",
  placeholderNome: "Digite seu nome",
  rotuloTelefone: "Seu WhatsApp",
  placeholderTelefone: "(DDD) 99999-9999",
  textoBotao: "Falar No Whatsapp - Gerar Teste",
  textoContinuarSemPreencher: "Continuar sem preencher",
  textoFinalidade: "Usamos seu WhatsApp somente para identificar e agilizar o seu atendimento.",
};

export const SITE_CONFIG = {
  name: "Marcos Rodrigo Lourenço Soares",
  email: "rdgraficooportunidades20@gmail.com",
  phone: "554398561481",
  address: "QR 306 CONJUNTO 10 CASA 01 - SAMAMBAIA SUL - CEP 72306-201",
  cnpj: "00211094196",
  description: "Filmes My View - O maior portal de recomendações de filmes e séries. Conteúdo 100% legal.",
  regionTitle: "Atendimento em São José dos Campos e Região",
  footerDisclaimer: "Este site não hospeda, transmite ou disponibiliza conteúdos audiovisuais. Apenas publicamos informações e recomendamos plataformas oficiais.",
  copyright: "© 2026 Filmes My View - Portal em conformidade com Google Ads"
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
  message: string = "Olá, gostaria de saber mais sobre o guia Filmes My View.",
  pool: PoolType = "TESTE"
): string {
  const number = getActiveWhatsApp(pool);
  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encodedMsg}`;
}
