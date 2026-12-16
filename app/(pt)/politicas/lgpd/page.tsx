import { metadataPolitica } from '@/content/politicas'
import FormLgpd from '@/components/politicas/FormLgpd'
import { comSeoDoCms } from '@/lib/seo-cms'

const metadata = metadataPolitica('pt', 'lgpd')

/* o formulário (estado, envio ao webhook e feedback) fica em components/politicas/FormLgpd.tsx */
export default function LgpdPage() {
	return (
		<article className="legal-text">
			<h1>Central de Privacidade (LGPD)</h1>
			<p className="policy-updated">Última atualização: 16/01/2026</p>
			<p className="policy-lead">
				Este é o canal para você exercer seus direitos como titular de dados pessoais, nos termos da LGPD.
				Se preferir, você também pode solicitar diretamente pelo e-mail do Encarregado (DPO):{' '}
				<strong> privacidade@fastsistemasconstrutivos.com.br</strong>.
			</p>

			<section className="policy-section" aria-labelledby="lgpd-direitos">
				<h2 id="lgpd-direitos">1. Quais direitos você pode exercer</h2>
				<ul>
					<li>
						<strong>Confirmação e acesso:</strong> confirmar se tratamos seus dados e acessar cópia/relatório.
					</li>
					<li>
						<strong>Retificação:</strong> corrigir dados incompletos, inexatos ou desatualizados.
					</li>
					<li>
						<strong>Anonimização, bloqueio ou eliminação:</strong> para dados desnecessários, excessivos ou tratados
						em desconformidade.
					</li>
					<li>
						<strong>Portabilidade:</strong> quando aplicável, receber dados em formato interoperável.
					</li>
					<li>
						<strong>Informações sobre compartilhamento:</strong> com quem compartilhamos e para quais finalidades.
					</li>
					<li>
						<strong>Revogação de consentimento e opt-out:</strong> para comunicações de marketing e cookies não
						essenciais (quando aplicável).
					</li>
				</ul>
			</section>

			<section className="policy-section" aria-labelledby="lgpd-form">
				<h2 id="lgpd-form">2. Envie sua solicitação</h2>
				<p>
					Preencha o formulário abaixo para registrar sua solicitação. Para sua segurança, podemos solicitar
					comprovação de identidade antes de atender ao pedido.
				</p>

				<FormLgpd idioma="pt" />

				<div className="policy-note">
					<strong>Para sua segurança,</strong> podemos solicitar comprovação de identidade antes de atender à
					solicitação.
				</div>
			</section>

			<section className="policy-section" aria-labelledby="lgpd-mkt">
				<h2 id="lgpd-mkt">3. Informações sobre marketing, UTMs e mensuração</h2>
				<p>
					Para mensurar e otimizar campanhas, podemos registrar parâmetros de URL (como <code>utm_*</code>,{' '}
					<code>gclid</code>, <code>fbclid</code>) e utilizar ferramentas de terceiros (ex.: Meta e Google) para análise de
					conversões e atribuição. Quando aplicável, você pode gerenciar preferências de cookies e optar por não
					receber comunicações de marketing.
				</p>
			</section>
		</article>
	);
}

export function generateMetadata() {
  return comSeoDoCms('/politicas/lgpd', metadata)
}
