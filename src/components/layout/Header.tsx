"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { desktopNav } from "@/content/navigation";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const menuLinks = [
  { label: "Home", href: "/" },
  ...desktopNav,
  { label: "Fale conosco", href: "/#contato" },
];

export function Header() {
  const pathname = usePathname();
  const hasTransparentHero = pathname !== "/politica-de-privacidade";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const solid = !hasTransparentHero || scrolled || menuOpen;

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2 focus:text-sm"
      >
        Ir para o conteúdo
      </a>

      <header
        className={cn(
          "inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
          solid
            ? "fixed bg-paper text-ink shadow-[0_2px_5px_rgba(0,0,0,0.2)]"
            : "absolute bg-transparent text-white"
        )}
      >
        <nav
          aria-label="Principal"
          className={cn(
            "flex items-center justify-between px-6 min-[992px]:px-8",
            solid
              ? "h-[85px] min-[992px]:px-[5%]"
              : "h-[88px] min-[992px]:h-[112px]"
          )}
        >
          <Link href="/" aria-label="Ubari — página inicial" className="shrink-0">
            <Image
              src={solid ? "/brand/logo.png" : "/brand/logo-light.png"}
              alt="Ubari"
              width={264}
              height={328}
              priority
              className={cn("w-auto", solid ? "h-[52px]" : "h-14 min-[992px]:h-16")}
            />
          </Link>

          <ul className="hidden items-center gap-5 min-[1024px]:flex">
            {desktopNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block whitespace-nowrap py-3 font-sans text-[12.8px] uppercase leading-none tracking-[0.5px] transition-opacity hover:opacity-60"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#contato"
                className="block whitespace-nowrap py-3 font-sans text-[12.8px] uppercase leading-none tracking-[0.5px] transition-opacity hover:opacity-60"
              >
                Contato
              </Link>
            </li>
          </ul>

          <Link
            href="/agendar"
            className={cn(
              "hidden shrink-0 items-center gap-[15px] rounded-full border px-[22px] py-3 font-sans text-xs uppercase leading-[1.2] tracking-[0.5px] transition-colors duration-200 min-[1024px]:inline-flex",
              solid
                ? "border-ink hover:bg-ink hover:text-white"
                : "border-white hover:bg-white hover:text-ink"
            )}
          >
            <svg viewBox="0 0 13 15" className="h-[15px] w-[13px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
              <path d="M1 1h11v9H5.5L2.5 13V10H1V1z" strokeLinejoin="round" />
            </svg>
            Agende sua consulta
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="border-y border-current px-2 py-2 font-sans text-sm uppercase tracking-[1px] min-[1024px]:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            aria-label="Abrir menu"
          >
            Menu
          </button>
        </nav>
      </header>

      <div
        id="menu-principal"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "fixed inset-0 z-[60] bg-paper text-ink transition-opacity duration-300",
          menuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        )}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto px-6 py-6 md:px-10 md:py-8">
          <div>
            <div className="flex items-center justify-between">
              <Image
                src="/brand/logo.png"
                alt=""
                width={264}
                height={328}
                className="h-12 w-auto"
              />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                className="border-y border-ink px-2 py-2 font-sans text-sm uppercase tracking-[1px]"
              >
                Fechar
              </button>
            </div>

            <nav className="mt-12 flex flex-col gap-3 md:mt-16" aria-label="Menu completo">
              {menuLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-[32px] font-normal leading-[1.15] tracking-[-0.02em] text-ink transition-colors duration-200 hover:text-gold-deep md:text-[44px]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/agendar"
              onClick={() => setMenuOpen(false)}
              className="btn-pill mt-10"
            >
              Agendar consulta
            </Link>
          </div>

          <div className="mt-16 space-y-2 border-t border-line pt-6 text-small text-ink-soft">
            <a href={site.contact.phoneHref} className="block hover:text-ink">
              {site.contact.phone}
            </a>
            <a href={`mailto:${site.contact.email}`} className="block hover:text-ink">
              {site.contact.email}
            </a>
            <p>{site.address.full}</p>
          </div>
        </div>
      </div>
    </>
  );
}
