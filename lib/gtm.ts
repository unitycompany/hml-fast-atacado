/* Google Tag Manager — ponto ÚNICO de instalação do site (mesmo padrão do institucional).

   Como funciona
   - O layout raiz (app/_raiz.tsx) põe `GTM_HEAD_SCRIPT` no <head> de TODAS as páginas
     (pt, /es, políticas, 404...). Página nova já nasce com o GTM: não instale o container
     em página nenhuma, nem crie outro <script> do Google.
   - LGPD: o consentimento padrão é "denied" (Consent Mode v2). O gtm.js só é baixado depois
     que o visitante aceita os cookies — na hora, pelo aviso (components/AvisoCookies.tsx), ou
     nas visitas seguintes, já no <head>, antes de a página montar.
   - Eventos do site (cta_click, generate_lead, phone_click) vão para o dataLayer por
     lib/rastreamento.ts; ficam na fila e são lidos quando o GTM carregar. */

export const GTM_ID = 'GTM-M2BPC3G'
export const CONSENT_STORAGE_KEY = 'cookie_consent_choice'

type ConsentState = 'granted' | 'denied'
type DataLayerItem = Record<string, unknown> | IArguments
type GtmWindow = Window & {
  dataLayer?: DataLayerItem[]
  gtag?: (...args: unknown[]) => void
  __gtm_loaded?: boolean
}

function consentObject(state: ConsentState) {
  return {
    ad_storage: state,
    analytics_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  }
}

/** Script inline do <head>. Sem dependências: roda antes do React. */
export const GTM_HEAD_SCRIPT = `(function(w,d){
w.dataLayer=w.dataLayer||[];
w.gtag=w.gtag||function(){w.dataLayer.push(arguments);};
var denied=${JSON.stringify(consentObject('denied'))};
w.gtag('consent','default',Object.assign({wait_for_update:500},denied));
w.dataLayer.push({event:'consent_default',consent:Object.assign({wait_for_update:500},denied)});
var aceito=false;try{aceito=w.localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)})==='accepted';}catch(e){}
if(!aceito)return;
var granted=${JSON.stringify(consentObject('granted'))};
w.gtag('consent','update',granted);
w.dataLayer.push({event:'consent_update',consent:granted});
w.__gtm_loaded=true;
w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
d.head.appendChild(s);
})(window,document);`

function gtmWindow(): GtmWindow | null {
  if (typeof window === 'undefined') return null
  const w = window as GtmWindow
  w.dataLayer = w.dataLayer || []
  if (!w.gtag) {
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments)
    }
  }
  return w
}

/** Atualiza o Consent Mode e empurra `consent_update` (mesmo formato do institucional). */
export function updateConsent(state: ConsentState): void {
  const w = gtmWindow()
  if (!w) return
  const consent = consentObject(state)
  w.gtag!('consent', 'update', consent)
  w.dataLayer!.push({ event: 'consent_update', consent })
}

/** Baixa o gtm.js uma única vez por carregamento de página. */
export function loadGTM(): void {
  const w = gtmWindow()
  if (!w || w.__gtm_loaded) return
  w.__gtm_loaded = true
  w.dataLayer!.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(script)
}
