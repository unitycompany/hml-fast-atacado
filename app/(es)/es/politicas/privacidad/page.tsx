import { metadataPolitica } from '@/content/politicas'
import { comSeoDoCms } from '@/lib/seo-cms'

const metadata = metadataPolitica('es', 'privacidade')

export default function PoliticaPrivacidadPage() {
	return (
		<article className="legal-text">
			<h1>Política de Privacidad</h1>
			<p className="policy-updated">Última actualización: 16/01/2026</p>
			<p className="policy-lead">
				Esta Política de Privacidad describe cómo <strong>Fast Drywall Franchising Ltda.</strong> ("nosotros", "nuestro")
				recopila, utiliza, comparte y protege datos personales en nuestro sitio institucional y en nuestra página de venta al por mayor (en conjunto, "Sitio"), en
				conformidad con la Ley General de Protección de Datos de Brasil (LGPD) — Ley n.º 13.709/2018 y demás normas
				aplicables.
			</p>

			<div className="policy-note">
				<strong>Aviso importante:</strong> este documento tiene carácter informativo y no sustituye la orientación jurídica.
				Para una adecuación completa, revíselo con su equipo jurídico y de seguridad.
			</div>

			<section className="policy-section" aria-labelledby="pp-escopo">
				<h2 id="pp-escopo">1. Alcance y definiciones</h2>
				<p>
					A efectos de esta Política, "<strong>datos personales</strong>" son las informaciones relacionadas con una persona
					natural identificada o identificable. El "<strong>tratamiento</strong>" comprende operaciones como recopilación, producción,
					recepción, clasificación, utilización, acceso, reproducción, transmisión, almacenamiento, eliminación,
					evaluación, control de la información, comunicación y transferencia.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="pp-quem">
				<h2 id="pp-quem">2. Quién es el responsable del tratamiento y cómo contactarnos</h2>
				<p>
					El <strong>Responsable del tratamiento</strong> de los datos personales tratados en el Sitio es <strong>Fast Drywall Franchising Ltda.</strong>,
					inscrita bajo el CNPJ n.º <strong>40.436.034/0001-48</strong>, con domicilio en{' '}
					<strong>Rua Equador, 43, Bloco 003, Sala 0720, Santo Cristo, Rio de Janeiro/RJ, CEP 20220-410</strong>.
				</p>
				<p>
					Canal de privacidad (DPO/Encargado): <strong>privacidade@fastsistemasconstrutivos.com.br</strong>.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="pp-coleta">
				<h2 id="pp-coleta">3. Qué datos recopilamos</h2>
				<h3>3.1. Datos proporcionados por usted</h3>
				<ul>
					<li>
						<strong>Formulario de contacto:</strong> nombre, correo electrónico, teléfono (si se informa), empresa (si se informa) y
						contenido del mensaje.
					</li>
					<li>
						<strong>Boletín/marketing:</strong> nombre (si se informa), correo electrónico y preferencias de comunicación.
					</li>
				</ul>

				<h3>3.2. Datos recopilados automáticamente (navegación y tecnología)</h3>
				<ul>
					<li>
						<strong>Datos técnicos:</strong> dirección IP, tipo/versión del navegador, idioma, zona horaria, tipo de
						dispositivo, sistema operativo, resolución de pantalla, páginas visitadas, fecha/hora de acceso,
						origen/referencia (referrer) y registros de eventos.
					</li>
					<li>
						<strong>Cookies e identificadores:</strong> cookies esenciales, analíticas y de marketing (conforme a la Política
						de Cookies), identificadores de sesión y preferencias.
					</li>
					<li>
						<strong>Parámetros de campaña (marketing):</strong> podemos registrar parámetros de URL como{' '}
						<code>utm_source</code>, <code>utm_medium</code>, <code>utm_campaign</code>, <code>utm_content</code>,{' '}
						<code>utm_term</code>, además de identificadores como <code>gclid</code>, <code>fbclid</code> y similares, con la
						finalidad de atribución, medición y optimización de campañas.
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="pp-finalidades">
				<h2 id="pp-finalidades">4. Para qué utilizamos los datos (finalidades)</h2>
				<ul>
					<li>
						<strong>Atención y relación:</strong> responder solicitudes, consultas y contactos.
					</li>
					<li>
						<strong>Marketing y comunicación:</strong> envío de boletines, contenidos y ofertas (cuando corresponda),
						segmentación y medición de campañas.
					</li>
					<li>
						<strong>Mejora del Sitio:</strong> comprender cómo se utiliza el Sitio y mejorar el rendimiento, la accesibilidad y la
						experiencia.
					</li>
					<li>
						<strong>Seguridad y prevención de fraudes:</strong> detección de abusos, ataques, intentos de intrusión y
						protección de la infraestructura.
					</li>
					<li>
						<strong>Cumplimiento de obligaciones legales/regulatorias:</strong> cuando sea necesario.
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="pp-base-legal">
				<h2 id="pp-base-legal">5. Bases legales (LGPD)</h2>
				<p>
					Tratamos datos personales con fundamento en una o más de las bases legales previstas en la LGPD, entre ellas:
				</p>
				<ul>
					<li>
						<strong>Consentimiento (art. 7.º, I):</strong> para comunicaciones de marketing/boletín y para cookies no
						esenciales (analíticas/marketing), cuando corresponda.
					</li>
					<li>
						<strong>Interés legítimo (art. 7.º, IX):</strong> para mejorar el Sitio, mantener la seguridad, prevenir fraudes y
						realizar análisis internos de rendimiento, observando los límites legales, la evaluación de impacto y
						los mecanismos de exclusión voluntaria (opt-out) cuando corresponda.
					</li>
					<li>
						<strong>Cumplimiento de una obligación legal/regulatoria (art. 7.º, II):</strong> cuando sea exigido.
					</li>
				</ul>
				<p>
					Cuando utilicemos el interés legítimo, podremos realizar pruebas de ponderación (LIA) para
					asegurar que sus derechos y libertades sean preservados.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="pp-compartilhamento">
				<h2 id="pp-compartilhamento">6. Intercambio con terceros y herramientas</h2>
				<p>
					Para operar y desarrollar el Sitio, podemos compartir datos con prestadores de servicios ("Encargados del tratamiento")
					bajo contrato, confidencialidad y medidas de seguridad compatibles. Ejemplos (editables según su
					implementación):
				</p>
				<ul>
					<li>
						<strong>Medición y marketing:</strong> Google Analytics/Google Tag Manager, Google Ads,
						Meta Pixel/Meta Ads y herramientas equivalentes.
					</li>
					<li>
						<strong>Alojamiento e infraestructura:</strong> proveedores de nube como AWS, Google Cloud, Azure o
						similares.
					</li>
					<li>
						<strong>Formularios y atención:</strong> plataformas de CRM, e-mail marketing, mesa de ayuda (helpdesk) y automatización.
					</li>
				</ul>
				<p>
					Algunos proveedores pueden estar ubicados fuera de Brasil. En esos casos, adoptamos salvaguardas
					apropiadas para las transferencias internacionales, como cláusulas contractuales, normas corporativas y
					evaluaciones de seguridad.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="pp-retencao">
				<h2 id="pp-retencao">7. Conservación y eliminación</h2>
				<p>
					Conservamos los datos personales solo durante el tiempo necesario para cumplir las finalidades descritas en esta
					Política, o conforme a los plazos legales/regulatorios aplicables. Ejemplos comunes:
				</p>
				<ul>
					<li>
						<strong>Contactos:</strong> durante el tiempo necesario para la atención y el historial, o hasta la solicitud de eliminación,
						respetando las obligaciones legales.
					</li>
					<li>
						<strong>Marketing:</strong> hasta que usted cancele la suscripción (opt-out) o revoque su consentimiento.
					</li>
					<li>
						<strong>Registros de seguridad:</strong> durante un período razonable para la investigación y prevención de incidentes.
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="pp-direitos">
				<h2 id="pp-direitos">8. Sus derechos como titular</h2>
				<p>
					Usted puede ejercer los derechos previstos en la LGPD, como la confirmación del tratamiento, el acceso, la corrección,
					la anonimización, la portabilidad, la eliminación, la información sobre el intercambio de datos y la revocación del
					consentimiento.
				</p>
				<p>
					Para solicitarlo, acceda a la <a href="/es/politicas/lgpd">Central de Privacidad</a> o escriba a{' '}
					<strong> privacidade@fastsistemasconstrutivos.com.br</strong>.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="pp-seguranca">
				<h2 id="pp-seguranca">9. Seguridad de la información</h2>
				<p>
					Adoptamos controles técnicos y administrativos para proteger los datos personales contra accesos no
					autorizados, destrucción, pérdida, alteración, comunicación o difusión. Encontrará más detalles en la
					página <a href="/es/politicas/seguridad">Seguridad de la Información</a>.
				</p>
			</section>

			<hr className="policy-divider" />

			<section className="policy-section" aria-labelledby="pp-alteracoes">
				<h2 id="pp-alteracoes">10. Modificaciones de esta Política</h2>
				<p>
					Podemos actualizar este documento para reflejar cambios legales, técnicos u operativos. Cuando
					corresponda, indicaremos la fecha de actualización y publicaremos la versión vigente en esta página.
				</p>
			</section>
		</article>
	);
}

export function generateMetadata() {
  return comSeoDoCms('/es/politicas/privacidad', metadata)
}
