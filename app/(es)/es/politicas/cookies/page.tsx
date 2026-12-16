import { metadataPolitica } from '@/content/politicas'
import { comSeoDoCms } from '@/lib/seo-cms'

const metadata = metadataPolitica('es', 'cookies')

export default function PoliticaDeCookiesPage() {
	return (
		<article className="legal-text">
			<h1>Política de Cookies</h1>
			<p className="policy-updated">Última actualización: 16/01/2026</p>
			<p className="policy-lead">
				Esta Política explica qué son las cookies, qué tipos pueden ser utilizados por{' '}
				<strong> Fast Drywall Franchising Ltda.</strong> y cómo usted puede gestionarlas.
			</p>

			<section className="policy-section" aria-labelledby="ck-def">
				<h2 id="ck-def">1. Qué son las cookies</h2>
				<p>
					Las cookies son pequeños archivos de texto almacenados en su navegador o dispositivo cuando usted visita
					un sitio web. Ayudan a reconocer preferencias, mantener sesiones, medir el rendimiento y habilitar funcionalidades.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="ck-dados">
				<h2 id="ck-dados">2. Qué datos pueden recopilarse mediante cookies y tecnologías similares</h2>
				<ul>
					<li>
						<strong>Identificadores técnicos:</strong> identificadores de sesión, preferencias de idioma, configuraciones.
					</li>
					<li>
						<strong>Datos de navegación:</strong> páginas visitadas, clics, tiempo de permanencia, origen del tráfico.
					</li>
					<li>
						<strong>Parámetros de marketing:</strong> registro de parámetros como <code>utm_*</code>, <code>gclid</code>,{' '}
						<code>fbclid</code> y afines para atribución y medición.
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="ck-tipos">
				<h2 id="ck-tipos">3. Tipos de cookies</h2>

				<h3>3.1 Cookies esenciales (necesarias)</h3>
				<p>
					Son indispensables para el funcionamiento del Sitio y para la prestación de funcionalidades básicas (por ejemplo,
					seguridad, estabilidad y preferencias esenciales). En general, no pueden desactivarse en nuestros sistemas.
				</p>

				<h3>3.2 Cookies analíticas (rendimiento y métricas)</h3>
				<p>
					Ayudan a comprender cómo los visitantes interactúan con el Sitio, midiendo la audiencia y el comportamiento (p. ej.: páginas
					más visitadas, tiempo de navegación). Utilizamos estos datos para mejorar la experiencia y el rendimiento.
				</p>
				<p>
					Ejemplos de herramientas (editables): Google Analytics, etiquetas mediante Google Tag Manager y similares.
				</p>

				<h3>3.3 Cookies de marketing (publicidad y remarketing)</h3>
				<p>
					Pueden utilizarse para mostrar anuncios más relevantes, medir campañas y crear audiencias (p. ej.:
					remarketing). Ejemplos (editables): Meta Pixel/Meta Ads, Google Ads y similares.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="ck-gestao">
				<h2 id="ck-gestao">4. Cómo gestionar las cookies</h2>
				<p>
					Usted puede gestionar las cookies mediante la configuración de su navegador, lo que incluye bloquear o eliminar
					las cookies ya almacenadas. Tenga en cuenta que la desactivación de las cookies esenciales puede afectar el funcionamiento del Sitio.
				</p>
				<ul>
					<li>
						<strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies y otros datos de sitios.
					</li>
					<li>
						<strong>Firefox:</strong> Ajustes → Privacidad &amp; Seguridad → Cookies y datos del sitio.
					</li>
					<li>
						<strong>Safari:</strong> Ajustes/Preferencias → Privacidad.
					</li>
					<li>
						<strong>Edge:</strong> Configuración → Cookies y permisos del sitio.
					</li>
				</ul>
				<p>
					Si el Sitio utiliza un banner/gestor de consentimiento (CMP), usted podrá ajustar sus preferencias allí.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="ck-base-legal">
				<h2 id="ck-base-legal">5. Bases legales (LGPD)</h2>
				<p>
					Las cookies esenciales pueden tratarse con fundamento en el interés legítimo y/o en la necesidad técnica para la
					prestación del servicio. Las cookies analíticas y de marketing, cuando corresponda, se tratan mediante el
					consentimiento del titular.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="ck-contato">
				<h2 id="ck-contato">6. Contacto</h2>
				<p>
					Para consultas sobre cookies y privacidad, escriba a <strong>privacidade@fastsistemasconstrutivos.com.br</strong>.
				</p>
			</section>
		</article>
	);
}

export function generateMetadata() {
  return comSeoDoCms('/es/politicas/cookies', metadata)
}
