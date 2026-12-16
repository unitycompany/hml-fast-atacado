import { metadataPolitica } from '@/content/politicas'
import FormLgpd from '@/components/politicas/FormLgpd'
import { comSeoDoCms } from '@/lib/seo-cms'

const metadata = metadataPolitica('es', 'lgpd')

/* o formulário (estado, envio ao webhook e feedback) fica em components/politicas/FormLgpd.tsx */
export default function LgpdPage() {
	return (
		<article className="legal-text">
			<h1>Central de Privacidad (LGPD)</h1>
			<p className="policy-updated">Última actualización: 16/01/2026</p>
			<p className="policy-lead">
				Este es el canal para que usted ejerza sus derechos como titular de datos personales, en los términos de la LGPD.
				Si lo prefiere, también puede presentar su solicitud directamente al correo electrónico del Encargado (DPO):{' '}
				<strong> privacidade@fastsistemasconstrutivos.com.br</strong>.
			</p>

			<section className="policy-section" aria-labelledby="lgpd-direitos">
				<h2 id="lgpd-direitos">1. Qué derechos puede ejercer</h2>
				<ul>
					<li>
						<strong>Confirmación y acceso:</strong> confirmar si tratamos sus datos y acceder a una copia/informe.
					</li>
					<li>
						<strong>Rectificación:</strong> corregir datos incompletos, inexactos o desactualizados.
					</li>
					<li>
						<strong>Anonimización, bloqueo o eliminación:</strong> de datos innecesarios, excesivos o tratados
						en disconformidad con la ley.
					</li>
					<li>
						<strong>Portabilidad:</strong> cuando corresponda, recibir los datos en un formato interoperable.
					</li>
					<li>
						<strong>Información sobre el intercambio de datos:</strong> con quién los compartimos y con qué finalidades.
					</li>
					<li>
						<strong>Revocación del consentimiento y exclusión voluntaria (opt-out):</strong> para comunicaciones de marketing y cookies no
						esenciales (cuando corresponda).
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="lgpd-form">
				<h2 id="lgpd-form">2. Envíe su solicitud</h2>
				<p>
					Complete el siguiente formulario para registrar su solicitud. Por su seguridad, podemos solicitar
					la comprobación de su identidad antes de atender el pedido.
				</p>

				<FormLgpd idioma="es" />

				<div className="policy-note">
					<strong>Por su seguridad,</strong> podemos solicitar la comprobación de su identidad antes de atender la
					solicitud.
				</div>
			</section>

			<section className="policy-section" aria-labelledby="lgpd-mkt">
				<h2 id="lgpd-mkt">3. Información sobre marketing, UTM y medición</h2>
				<p>
					Para medir y optimizar campañas, podemos registrar parámetros de URL (como <code>utm_*</code>,{' '}
					<code>gclid</code>, <code>fbclid</code>) y utilizar herramientas de terceros (p. ej.: Meta y Google) para el análisis de
					conversiones y la atribución. Cuando corresponda, usted puede gestionar sus preferencias de cookies y optar por no
					recibir comunicaciones de marketing.
				</p>
			</section>
		</article>
	);
}

export function generateMetadata() {
  return comSeoDoCms('/es/politicas/lgpd', metadata)
}
