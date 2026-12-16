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

export function Footer() {
  return (
    <footer id="contato" className="bg-white text-ubari-ink">
      <div className="mx-[5%] py-16 min-[480px]:py-20 min-[1920px]:mx-[10%]">
        <h2 className="font-serif text-[36px] font-normal leading-[1.25] tracking-[-0.02em] min-[480px]:text-[39px] min-[480px]:leading-[49px]">
          Fale conosco
        </h2>
        <p className="mt-4 max-w-xl font-sans text-base leading-[26px] text-ubari-mute">
          Entre em contato conosco em qualquer um dos meios:
        </p>

        <div className="mt-10 grid gap-8 min-[768px]:grid-cols-3">
          <a href={getWhatsAppUrl()} className="block">
            <span className="block font-sans text-base">{site.contact.phone}</span>
            <span className="mt-1 block font-sans text-[10px] font-medium uppercase tracking-[3px]">
              Mande um WhatsApp
            </span>
          </a>
          <a href={site.contact.phoneHref} className="block">
            <span className="block font-sans text-base">{site.contact.phone}</span>
            <span className="mt-1 block font-sans text-[10px] font-medium uppercase tracking-[3px]">
              Ligue para a Ubari
            </span>
          </a>
          <a href={`mailto:${site.contact.email}`} className="block">
            <span className="block font-sans text-base">{site.contact.email}</span>
            <span className="mt-1 block font-sans text-[10px] font-medium uppercase tracking-[3px]">
              Mande e-mail
            </span>
          </a>
        </div>

        <div className="mt-8 max-w-xl">
          <ContactMessageForm />
        </div>

        <div className="mt-[80px] border-t border-ubari-line pt-12 min-[480px]:mt-[100px] min-[992px]:mt-[120px]">
          <div className="grid gap-10 min-[640px]:grid-cols-2 min-[992px]:grid-cols-5 min-[992px]:gap-8">
            <div className="min-[992px]:col-span-1">
              <Link href="/" aria-label="Ubari — página inicial" className="inline-flex items-center gap-3">
                <Image
                  src="/brand/logo-circle.png"
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 object-contain"
                />
                <span className="font-serif text-xl text-ubari-bronze">Ubari</span>
              </Link>
              <p className="mt-5 max-w-xs font-sans text-sm leading-6 text-ubari-mute">
                {site.puv[1]}
              </p>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold text-ubari-bronze">
                Redes Sociais
              </h3>
              <ul className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="inline-flex text-ubari-ink transition-opacity hover:opacity-60"
                    >
                      {item.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold text-ubari-bronze">
                Atendimentos
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerNav.atendimentos.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-sans text-sm text-ubari-mute transition-colors hover:text-ubari-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold text-ubari-bronze">
                Links Úteis
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerNav.mapa.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-sans text-sm text-ubari-mute transition-colors hover:text-ubari-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold text-ubari-bronze">
                Informações
              </h3>
              <div className="mt-4 space-y-3 font-sans text-sm leading-6 text-ubari-mute">
                <p>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="transition-colors hover:text-ubari-ink"
                  >
                    {site.contact.email}
                  </a>
                </p>
                <p>
                  WhatsApp:{" "}
                  <a
                    href={getWhatsAppUrl()}
                    className="transition-colors hover:text-ubari-ink"
                  >
                    {site.contact.phone}
                  </a>
                </p>
                <p>
                  Telefone:{" "}
                  <a
                    href={site.contact.phoneHref}
                    className="transition-colors hover:text-ubari-ink"
                  >
                    {site.contact.phone}
                  </a>
                </p>
                <div className="space-y-1 pt-1">
                  <p>{site.hours.weekdays}</p>
                  <p>{site.hours.saturday}</p>
                </div>
                <p className="pt-1">{site.address.full}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
