import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { footerNav } from "@/content/navigation";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ContactMessageForm } from "@/components/forms/ContactMessageForm";

const socialLinks = [
  {
    label: "Facebook",
    href: site.social.facebook,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M14 8.5h2.5V5.2c-.4-.1-1.8-.2-3.4-.2-3.4 0-5.7 2-5.7 5.8V13H5v3.7h2.4V23h3.7v-6.3H14l.5-3.7h-3.1v-2.1c0-1.1.3-1.8 1.6-1.8z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: site.social.instagram,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2z" />
        <path d="M17.5 6.3a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0z" />
        <path d="M12 2.5c-2.6 0-2.9 0-3.9.1-2.6.1-3.8 1.4-3.9 3.9-.1 1-.1 1.3-.1 3.9s0 2.9.1 3.9c.1 2.5 1.3 3.8 3.9 3.9 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c2.6-.1 3.8-1.4 3.9-3.9.1-1 .1-1.3.1-3.9s0-2.9-.1-3.9c-.1-2.5-1.3-3.8-3.9-3.9-1-.1-1.3-.1-3.9-.1zm0 1.5c2.5 0 2.8 0 3.8.1 1.8.1 2.6.9 2.7 2.7.1 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 1.8-.9 2.6-2.7 2.7-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-1.8-.1-2.6-.9-2.7-2.7-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8c.1-1.8.9-2.6 2.7-2.7 1-.1 1.3-.1 3.8-.1z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: site.social.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M6.3 9.3H3.2V20.8h3.1V9.3zM4.7 3.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.8 13.6c0-3.3-1.8-4.8-4.1-4.8-1.9 0-2.7 1-3.2 1.7V9.3H10.4c0 .8 0 11.5 0 11.5h3.1v-6.4c0-.3 0-.7.1-.9.3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.7v6H20.8v-6.4z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: site.social.youtube,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.9 12 4.9 12 4.9s-6 0-7.7.4A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.4 7.7.4 7.7.4s6 0 7.7-.4a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" />
      </svg>
    ),
  },
] as const;

const iconCls = "h-6 w-6 shrink-0";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" strokeLinejoin="round" />
    </svg>
  );
}
function WhatsIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.8a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88zM12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.33 11.89-11.89A11.82 11.82 0 0 0 20.45 3.5 11.8 11.8 0 0 0 12.05 0z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6.5 8.5 7 8.5-7" strokeLinejoin="round" />
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M4 5h16v11H9l-5 4V5z" strokeLinejoin="round" />
    </svg>
  );
}

function ContactRow({
  icon,
  value,
  cta,
  href,
  external,
}: {
  icon: React.ReactNode;
  value: string;
  cta: string;
  href: string;
  external?: boolean;
}) {
  return (
    <div className="border-b border-line py-6 first:pt-0 last:border-b-0">
      <p className="flex items-center gap-3 font-sans text-[15px] font-medium text-ink">
        {icon}
        <span className="break-all">{value}</span>
      </p>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="btn-outline-dark mt-4 w-full !text-xs"
      >
        {cta}
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <section id="contato" className="scroll-mt-24 bg-paper px-4 py-12 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-12 rounded-2xl bg-cream p-6 md:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
          <div className="bg-white p-6 md:p-10">
            <div className="flex items-start gap-4">
              <ChatIcon />
              <h2 className="text-h2 text-ink">Envie sua mensagem</h2>
            </div>
            <ContactMessageForm />
          </div>

          <div className="lg:pt-6">
            <h2 className="text-h2 text-ink">Precisa de ajuda?</h2>
            <p className="text-body mt-4 text-ink">
              Entre em contato conosco em qualquer um dos meios:
            </p>

            <p className="eyebrow mt-8">Ubari · Taquaral, Campinas</p>
            <div className="mt-6">
              <ContactRow
                icon={<PhoneIcon />}
                value={site.contact.phone}
                cta="Ligue para a Ubari"
                href={site.contact.phoneHref}
              />
              <ContactRow
                icon={<WhatsIcon />}
                value={site.contact.phone}
                cta="Mande um WhatsApp"
                href={getWhatsAppUrl()}
                external
              />
              <ContactRow
                icon={<MailIcon />}
                value={site.contact.email}
                cta="Mande e-mail"
                href={`mailto:${site.contact.email}`}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white">
        <div className="container-ubari pb-10 pt-16 md:pt-20">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="eyebrow">Endereço</h2>
              <p className="mt-5 font-sans text-[15px] font-medium text-ink">
                {site.name}
              </p>
              <p className="text-small mt-2 leading-6 text-ink-soft">
                {site.locationLine}
              </p>
              <p className="text-small mt-2 leading-6 text-ink-soft">
                {site.address.full}
              </p>
              <div className="my-5 h-px w-full max-w-sm bg-line" />
              <p className="text-small leading-6 text-ink-soft">
                {site.hours.weekdays}
                <br />
                {site.hours.saturday}
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="eyebrow">Links úteis</h2>
              <ul className="mt-5 space-y-3 font-sans text-[15px] font-medium text-ink">
                {[...footerNav.atendimentos, ...footerNav.mapa].map((item) => (
                  <li key={item.href + item.label}>
                    <Link href={item.href} className="transition-opacity hover:opacity-60">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="eyebrow">Redes sociais</h2>
              <ul className="mt-5 space-y-3 font-sans text-[15px] font-medium text-ink">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 transition-opacity hover:opacity-60"
                    >
                      {item.icon}
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 border-t border-line pt-6 text-center">
            <Link href="/" aria-label="Ubari — página inicial" className="inline-block">
              <Image src="/brand/logo.png" alt="Ubari" width={264} height={328} className="mx-auto h-12 w-auto" />
            </Link>
            <p className="text-small mt-4 text-ink-soft">
              © Todos os direitos reservados. {site.name} · {site.address.neighborhood}, {site.address.city}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
