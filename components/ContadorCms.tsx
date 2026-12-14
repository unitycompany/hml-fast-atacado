"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function ContadorCms({ endpoint }: { endpoint: string }) {
  const caminho = usePathname();
  const ultimoCaminho = useRef<string | null>(null);

  useEffect(() => {
    if (!endpoint || !caminho || caminho === ultimoCaminho.current) return;
    const dominio = new URL(endpoint).pathname.split("/").at(-2);
    if (window.location.hostname.replace(/^www\./, "") !== dominio?.replace(/^www\./, "")) return;

    ultimoCaminho.current = caminho;
    const visita = JSON.stringify({ path: caminho });
    if (!navigator.sendBeacon?.(endpoint, visita)) {
      void fetch(endpoint, { method: "POST", body: visita, mode: "no-cors", keepalive: true }).catch(() => {});
    }
  }, [caminho, endpoint]);

  return null;
}
