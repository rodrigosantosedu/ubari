import Link from "next/link";
import { site } from "@/content/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { FadeIn } from "@/components/ui/FadeIn";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function ContactCta() {
  return (
    <section id="agendar" className="section-padding bg-ubari-cream">
      <div className="container-ubari">
        <FadeIn className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-h2 text-ink">Fale conosco</h2>
          <p className="mt-5 font-sans text-sm font-light text-ubari-mute">
            Dê o primeiro passo. Estamos aqui para te acolher.
          </p>
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl bg-white p-5 transition-shadow hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
            >
              <p className="eyebrow">
                WhatsApp
              </p>
              <p className="mt-2 font-serif text-xl text-ubari-ink">
                Conversar agora
              </p>
            </a>
            <a
              href={site.contact.phoneHref}
              className="block rounded-2xl bg-white p-5 transition-shadow hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
            >
              <p className="eyebrow">
                Telefone
              </p>
              <p className="mt-2 font-serif text-xl text-ubari-ink">
                {site.contact.phone}
              </p>
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="block rounded-2xl bg-white p-5 transition-shadow hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
            >
              <p className="eyebrow">
                E-mail
              </p>
              <p className="mt-2 font-serif text-xl text-ubari-ink">
                {site.contact.email}
              </p>
            </a>
            <p className="font-sans text-xs font-light leading-relaxed text-ubari-mute">
              {site.address.full}
              <br />
              {site.hours.weekdays}
            </p>
            <p className="font-sans text-xs text-ubari-mute">
              Suas informações são tratadas com total sigilo.{" "}
              <Link href="/politica-de-privacidade" className="link-bronze">
                Política de Privacidade
              </Link>
            </p>
          </div>

          <FadeIn className="lg:col-span-8">
            <LeadForm formId="home_contact" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
