/**
 * Google Ads — conversão "Clique de saída" para o WhatsApp.
 *
 * ÚNICO lugar da tag no site. Este arquivo:
 * 1) carrega o gtag.js da conta AW-616473026;
 * 2) contém o snippet de evento "Clique de saída" (gtag_report_conversion);
 * 3) registra a conversão em toda saída para o WhatsApp, sem alterar nenhum botão:
 *    - link de WhatsApp (wa.me / api.whatsapp.com) que abre direto: ouvinte de clique abaixo;
 *    - clique interceptado pelo GestAuto ou pelo modal (src/gestauto/mkt.ts): o mkt.ts chama
 *      registrarConversaoWhatsApp() no momento em que abre o WhatsApp.
 *    Cada saída conta uma vez só.
 *
 * Para trocar de conta ou de conversão, altere apenas as duas constantes abaixo.
 */

const GOOGLE_ADS_ID = 'AW-616473026';
const CONVERSAO_CLIQUE_SAIDA = 'AW-616473026/PSZsCMbc5LkdEMLD-qUC';

const LINK_WHATSAPP = 'a[href*="wa.me/"],a[href*="api.whatsapp.com/send"]';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

/** Tag global do Google (gtag.js). */
function carregarGtag() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // O gtag.js espera o objeto "arguments" (não um array).
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
  }
  window.gtag('js', new Date());
  window.gtag('config', GOOGLE_ADS_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GOOGLE_ADS_ID;
  document.head.appendChild(script);
}

/** Event snippet for Clique de saída conversion page (Google Ads). */
function gtag_report_conversion(url?: string): boolean {
  const callback = function () {
    if (typeof url != 'undefined') {
      window.location.href = url;
    }
  };
  window.gtag('event', 'conversion', {
    send_to: CONVERSAO_CLIQUE_SAIDA,
    event_callback: callback,
  });
  return false;
}

/** Registra a conversão de saída para o WhatsApp. Nunca impede a abertura do WhatsApp. */
export function registrarConversaoWhatsApp(): void {
  try {
    gtag_report_conversion();
  } catch {
    /* falha na tag nunca bloqueia o WhatsApp */
  }
}

/**
 * Clique em link de WhatsApp. O ouvinte fica na window, que recebe o clique depois do
 * document: quando o GestAuto ou o modal (mkt.ts) interceptam o clique (preventDefault),
 * a conversão é registrada pelo mkt.ts na abertura real do WhatsApp, e não aqui.
 */
function aoClicar(ev: MouseEvent) {
  if (ev.defaultPrevented) return;
  const el = ev.target as Element | null;
  const link = el && el.closest ? el.closest(LINK_WHATSAPP) : null;
  if (link) registrarConversaoWhatsApp();
}

if (typeof window !== 'undefined') {
  try {
    carregarGtag();
  } catch {
    /* a tag nunca pode quebrar o site */
  }
  window.addEventListener('click', aoClicar, false);
}
