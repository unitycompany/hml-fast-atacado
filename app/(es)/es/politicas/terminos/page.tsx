import { metadataPolitica } from '@/content/politicas'
import { comSeoDoCms } from '@/lib/seo-cms'

const metadata = metadataPolitica('es', 'termos')

export default function TerminosDeUsoPage() {
	return (
		<article className="legal-text">
			<h1>Términos de Uso</h1>
			<p className="policy-updated">Última actualización: 16/01/2026</p>
			<p className="policy-lead">
				Estos Términos de Uso regulan el acceso y la utilización del sitio institucional y de la página de venta al por mayor (en conjunto, "Sitio") de{' '}
				<strong> Fast Drywall Franchising Ltda.</strong>. Al navegar por el Sitio, usted acepta estos Términos.
				Si no está de acuerdo, le recomendamos no utilizar el Sitio.
			</p>

			<section className="policy-section" aria-labelledby="tu-aceite">
				<h2 id="tu-aceite">1. Aceptación y actualizaciones</h2>
				<p>
					Podemos actualizar estos Términos en cualquier momento, por motivos legales, técnicos u operativos.
					La versión vigente se publicará en esta página, con indicación de la fecha.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="tu-uso">
				<h2 id="tu-uso">2. Uso permitido</h2>
				<p>Usted se compromete a utilizar el Sitio de forma lícita y compatible con su finalidad institucional.</p>
				<ul>
					<li>No realizar intentos de intrusión, escaneo, ingeniería inversa ni explotación de vulnerabilidades.</li>
					<li>No introducir contenido ilícito, ofensivo, malicioso o que vulnere derechos de terceros.</li>
					<li>No interferir en el funcionamiento del Sitio, los servidores, las redes o los servicios relacionados.</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="tu-propriedade">
				<h2 id="tu-propriedade">3. Propiedad intelectual</h2>
				<p>
					Todo el contenido del Sitio (textos, marcas, logotipos, diseño, imágenes, videos, códigos y demás elementos)
					es propiedad de <strong>Fast Drywall Franchising Ltda.</strong> o de terceros licenciantes, y está protegido
					por las leyes de propiedad intelectual.
				</p>
				<p>
					Se prohíbe la reproducción, distribución, modificación, exhibición pública o explotación comercial del contenido
					sin autorización previa y expresa, salvo cuando lo permita la ley.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="tu-links">
				<h2 id="tu-links">4. Enlaces y servicios de terceros</h2>
				<p>
					El Sitio puede contener enlaces a páginas y servicios de terceros (por ejemplo, redes sociales, proveedores de
					medios, herramientas de medición y socios). No controlamos las prácticas de privacidad, seguridad ni el
					contenido de dichos terceros. Recomendamos la lectura de las políticas aplicables.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="tu-isencao">
				<h2 id="tu-isencao">5. Exenciones y limitaciones de responsabilidad</h2>
				<ul>
					<li>
						El Sitio se ofrece "tal cual", y puede presentar inestabilidades, mantenimientos, actualizaciones o
						períodos de indisponibilidad.
					</li>
					<li>
						Aunque adoptamos buenas prácticas de seguridad, ningún entorno en línea está exento de riesgos.
					</li>
					<li>
						No garantizamos que el Sitio esté libre de errores, interrupciones o vulnerabilidades, ni que el contenido
						satisfaga íntegramente las expectativas específicas del usuario.
					</li>
				</ul>
				<p>
					En la máxima medida permitida por la ley, <strong>Fast Drywall Franchising Ltda.</strong> no será responsable por
					daños indirectos, lucro cesante, pérdida de datos o perjuicios derivados del uso o de la imposibilidad de uso
					del Sitio.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="tu-privacidade">
				<h2 id="tu-privacidade">6. Privacidad y cookies</h2>
				<p>
					El tratamiento de datos personales derivado del uso del Sitio se rige por nuestra{' '}
					<a href="/es/politicas/privacidad"> Política de Privacidad</a> y por la{' '}
					<a href="/es/politicas/cookies"> Política de Cookies</a>.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="tu-foro">
				<h2 id="tu-foro">7. Ley aplicable y jurisdicción</h2>
				<p>
					Estos Términos se rigen por las leyes de la República Federativa de Brasil. Se elige el fuero de la comarca de{' '}
					<strong> Rio de Janeiro/RJ</strong>, con renuncia a cualquier otro, por más privilegiado que sea, para dirimir
					las cuestiones relacionadas con estos Términos, salvo supuestos legales de competencia distinta.
				</p>
			</section>

			<section className="policy-section" aria-labelledby="tu-contato">
				<h2 id="tu-contato">8. Contacto</h2>
				<p>
					En caso de dudas sobre estos Términos, comuníquese con nosotros por correo electrónico a <strong>privacidade@fastsistemasconstrutivos.com.br</strong>.
				</p>
			</section>
		</article>
	);
}

export function generateMetadata() {
  return comSeoDoCms('/es/politicas/terminos', metadata)
}
