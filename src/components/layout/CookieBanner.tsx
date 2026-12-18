"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const CONSENT_KEY = "ubari_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY) as
        | "granted"
        | "denied"
        | null;
      if (stored === "granted" || stored === "denied") {
        setConsent(stored);
      } else {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function decide(value: "granted" | "denied") {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* ignore */
    }
    setConsent(value);
    setVisible(false);
  }

  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <>
      {consent === "granted" && gtmId && (
        <Script id="gtm" strategy="lazyOnload">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${gtmId}');
        `}</Script>
      )}

      {visible && (
        <div
          role="dialog"
          aria-label="Consentimento de cookies"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-[1100px] flex-col gap-4 rounded-2xl bg-white p-5 shadow-[0_8px_40px_rgba(0,0,0,0.18)] md:inset-x-6 md:bottom-6 md:flex-row md:items-center md:justify-between md:gap-8 md:p-6"
        >
          <div>
            <p className="font-serif text-lg leading-tight text-ink">
              Uso de cookies por nosso site.
            </p>
            <p className="mt-2 font-sans text-xs leading-relaxed text-ink-soft">
              Ao utilizar este website você concorda com o uso de cookies para
              tornar a navegação possível, analisar métricas e contribuir com
              estratégias de marketing. Veja nossa{" "}
              <a href="/politica-de-privacidade" className="underline">
                Política de Privacidade
              </a>
              .
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => decide("denied")}
              className="rounded-full border border-line px-5 py-3 font-sans text-xs uppercase tracking-[1px] text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              Recusar
            </button>
            <button
              type="button"
              onClick={() => decide("granted")}
              className="rounded-full border border-ink bg-ink px-5 py-3 font-sans text-xs uppercase tracking-[1px] text-white transition-opacity hover:opacity-80"
            >
              Concordar →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
