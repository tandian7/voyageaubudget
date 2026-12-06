"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    goatcounter?: { count: (vars: { path: string }) => void };
  }
}

/**
 * Mesure d'audience GoatCounter : sans cookies ni données personnelles, donc sans
 * bannière de consentement. Le script compte la première page ; les navigations
 * internes de Next.js sont comptées ici.
 */
export function Analytics({ code }: { code: string }) {
  const pathname = usePathname();
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.goatcounter?.count({ path: window.location.pathname });
  }, [pathname]);

  return <Script src="https://gc.zgo.at/count.js" data-goatcounter={`https://${code}.goatcounter.com/count`} strategy="afterInteractive" />;
}
