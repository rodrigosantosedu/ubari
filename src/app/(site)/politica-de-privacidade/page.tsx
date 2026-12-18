import type { Metadata } from "next";
import { site } from "@/content/site";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Política de Privacidade e tratamento de dados da ${site.name}, em conformidade com a LGPD.`,
};

// TODO: revisar com assessoria jurídica antes da publicação.
const sections = [
  {
    id: "dados",
    title: "Dados que coletamos",
    body: "Dados enviados voluntariamente no formulário de agendamento (nome, WhatsApp, e-mail, preferências de atendimento) e dados técnicos de navegação quando há consentimento para cookies (métricas e campanhas).",
  },
  {
    id: "finalidade",
    title: "Finalidade",
    body: "Qualificar e responder solicitações de atendimento, melhorar o site e — somente com consentimento — medir campanhas de marketing.",
  },
  {
    id: "compartilhamento",
    title: "Compartilhamento",
    body: "Dados de leads podem ser enviados ao CRM utilizado pela clínica (ex.: Kommo) para contato da equipe. Não vendemos dados pessoais.",
  },
  {
    id: "direitos",
    title: "Seus direitos",
    body: `Você pode solicitar acesso, correção ou exclusão dos dados pelo e-mail ${site.contact.email}.`,
  },
  {
    id: "cookies",
    title: "Cookies",
    body: "Cookies não essenciais só são carregados após aceite no banner de consentimento. Você pode alterar sua preferência limpando o armazenamento local do navegador.",
  },
];

export default function PrivacidadePage() {
  return (
    <>
      <section className="bg-cream pb-12 pt-[140px] text-center md:pb-16 md:pt-[180px]">
        <div className="container-ubari">
          <p className="eyebrow">Legal</p>
          <h1 className="text-h1 mx-auto mt-4 max-w-[750px] text-balance text-ink">
            Política de Privacidade
          </h1>
          <p className="text-body mx-auto mt-5 max-w-[52ch] text-ink-soft">
            Como a {site.name} trata dados pessoais, com sigilo profissional e
            em conformidade com a Lei Geral de Proteção de Dados (LGPD).
          </p>
        </div>
      </section>

      <section className="bg-paper py-12 md:py-20">
        <div className="container-ubari grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="Nesta página" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">Nesta página</p>
              <ul className="space-y-3">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-small text-ink-soft transition-colors hover:text-ink"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-8 lg:col-start-5">
            {sections.map((s, i) => (
              <FadeIn key={s.id}>
                <section
                  id={s.id}
                  className="scroll-mt-28 border-t border-ink/15 py-8 first:border-t-0 first:pt-0 md:py-10"
                >
                  <p className="font-serif text-[28px] leading-none text-gold-deep">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="text-h3 mt-4 text-ink">{s.title}</h2>
                  <p className="text-body mt-3 max-w-[62ch] text-ink-soft">{s.body}</p>
                </section>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
