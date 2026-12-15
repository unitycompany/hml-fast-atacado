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
    carregarMetricas(endpoint);
    const visita = JSON.stringify({ path: caminho });
    if (!navigator.sendBeacon?.(endpoint, visita)) {
      void fetch(endpoint, { method: "POST", body: visita, mode: "no-cors", keepalive: true }).catch(() => {});
    }
  }, [caminho, endpoint]);

  return null;
}

/** Script do CMS que mede o tempo na página e os cliques nos botões (sem cookie). Carrega uma vez. */
function carregarMetricas(visita: string) {
  if (!visita || document.getElementById("cms-metricas")) return;
  const script = document.createElement("script");
  script.id = "cms-metricas";
  script.defer = true;
  script.src = visita.replace(/\/visit$/, "/metricas.js");
  document.head.appendChild(script);
}
