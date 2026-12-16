import { metadataPolitica } from '@/content/politicas'
import { comSeoDoCms } from '@/lib/seo-cms'

const metadata = metadataPolitica('es', 'seguranca')

export default function SeguridadPage() {
	return (
		<article className="legal-text">
			<h1>Seguridad de la Información</h1>
			<p className="policy-updated">Última actualización: 16/01/2026</p>
			<p className="policy-lead">
				La seguridad de la información es un pilar para <strong>Fast Drywall Franchising Ltda.</strong>. Esta página describe,
				de forma transparente y accesible, las principales medidas técnicas y administrativas aplicadas para
				proteger los datos y reducir riesgos. Ninguna medida aislada elimina totalmente los riesgos, pero trabajamos con
				capas de protección y mejora continua.
			</p>

			<section className="policy-section" aria-labelledby="sec-https">
				<h2 id="sec-https">1. Cifrado en tránsito (HTTPS/SSL)</h2>
				<p>
					Utilizamos un certificado digital (SSL/TLS) para ofrecer el Sitio mediante <code>HTTPS</code>. Esto significa que
					los datos viajan cifrados entre su navegador y nuestros servidores, lo que reduce el riesgo de interceptación
					en redes públicas y de ataques del tipo "man-in-the-middle".
				</p>
				<ul>
					<li>
						<strong>Qué protege:</strong> formularios de contacto, navegación autenticada (cuando exista) y tráfico en
						general.
					</li>
					<li>
						<strong>Qué no sustituye:</strong> los cuidados del usuario (dispositivo limpio, contraseñas seguras) y las políticas de acceso.
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="sec-acesso">
				<h2 id="sec-acesso">2. Acceso restringido y control interno</h2>
				<p>
					Adoptamos el principio del <strong>mínimo privilegio</strong>: solo las personas autorizadas y con una necesidad real de
					acceso pueden visualizar o tratar datos personales.
				</p>
				<ul>
					<li>
						<strong>Control de permisos:</strong> perfiles de acceso por función y revisión periódica.
					</li>
					<li>
						<strong>Autenticación:</strong> uso de autenticación robusta (p. ej.: MFA/2FA) cuando esté disponible.
					</li>
					<li>
						<strong>Trazabilidad:</strong> registros (logs) para auditoría e investigación de incidentes.
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="sec-parceiros">
				<h2 id="sec-parceiros">3. Alojamiento y socios seguros</h2>
				<p>
					Utilizamos proveedores de infraestructura y servicios con estándares de seguridad reconocidos (editable según
					su arquitectura), como <strong>AWS</strong>, <strong>Google Cloud</strong>, <strong>Microsoft Azure</strong> o equivalentes.
					Cuando contratamos a terceros (p. ej.: medición, CRM, e-mail marketing), adoptamos criterios de seguridad,
					confidencialidad y minimización de datos.
				</p>
				<ul>
					<li>
						<strong>Contratos y DPA:</strong> cláusulas de protección de datos, confidencialidad y obligaciones del encargado del tratamiento.
					</li>
					<li>
						<strong>Transferencia internacional:</strong> cuando corresponda, utilizamos salvaguardas para tratar datos fuera de
						Brasil.
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="sec-monitoramento">
				<h2 id="sec-monitoramento">4. Monitoreo, prevención y respuesta a incidentes</h2>
				<p>
					Mantenemos prácticas de monitoreo y protección para reducir los riesgos de ataques, abusos, malware y accesos
					no autorizados.
				</p>
				<ul>
					<li>
						<strong>Monitoreo de disponibilidad y eventos:</strong> alertas y observabilidad.
					</li>
					<li>
						<strong>Protección perimetral:</strong> reglas de firewall/WAF, limitación de tasa (rate limiting) y mitigación de tráfico sospechoso.
					</li>
					<li>
						<strong>Copias de seguridad:</strong> rutinas de copia de seguridad (backup) y restauración para la continuidad.
					</li>
					<li>
						<strong>Gestión de incidentes:</strong> procesos internos para identificar, contener, investigar y corregir.
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="sec-marketing">
				<h2 id="sec-marketing">5. Seguridad y privacidad en herramientas de marketing (Meta/Google/UTM)</h2>
				<p>
					Para medir las campañas y el rendimiento del Sitio, podemos utilizar herramientas como Meta y Google (p. ej.: etiquetas,
					píxeles, conversiones) y registrar parámetros de URL (<code>utm_*</code>, <code>gclid</code>, <code>fbclid</code> y
					afines). Esta recopilación se describe en las páginas de <a href="/es/politicas/privacidad">Privacidad</a> y{' '}
					<a href="/es/politicas/cookies">Cookies</a>, incluidas las bases legales y las opciones de gestión.
				</p>
				<div className="policy-note">
					<strong>Transparencia y control:</strong> siempre que corresponda, utilizamos mecanismos de consentimiento para cookies
					no esenciales y ofrecemos la exclusión voluntaria (opt-out) de las comunicaciones de marketing.
				</div>
			</section>

			<section className="policy-section" aria-labelledby="sec-boas-praticas">
				<h2 id="sec-boas-praticas">6. Buenas prácticas para usted</h2>
				<ul>
					<li>
						<strong>Verifique el candado/HTTPS:</strong> confirme que se encuentra en el dominio oficial.
					</li>
					<li>
						<strong>No comparta contraseñas ni códigos:</strong> no solicitamos contraseñas por correo electrónico/WhatsApp.
					</li>
					<li>
						<strong>Mantenga su dispositivo actualizado:</strong> navegador y sistema con las correcciones de seguridad.
					</li>
					<li>
						<strong>Desconfíe de mensajes sospechosos:</strong> las estafas pueden hacerse pasar por marcas (phishing).
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="sec-contato">
				<h2 id="sec-contato">7. Contacto</h2>
				<p>
					Si identifica una vulnerabilidad, un comportamiento sospechoso o tiene dudas sobre seguridad y privacidad,
					comuníquese con nosotros: <strong>privacidade@fastsistemasconstrutivos.com.br</strong>.
				</p>
			</section>
		</article>
	);
}

export function generateMetadata() {
  return comSeoDoCms('/es/politicas/seguridad', metadata)
}
