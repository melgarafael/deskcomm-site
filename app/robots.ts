import type { MetadataRoute } from "next";

import { ORIGEM } from "@/conteudo/rotas";

/**
 * Permitimos explicitamente os bots de BUSCA das IAs (distintos dos de treino).
 * A doc da OpenAI é clara: site que sai do OAI-SearchBot não aparece nas
 * respostas do ChatGPT Search. O site é indexável: os layouts não declaram
 * `noindex`. Para segurar a indexação de novo, faça-o no `metadata` dos layouts
 * — bloquear no robots.txt ensinaria os rastreadores a pular o host, e isso não
 * se desfaz rápido.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "Claude-SearchBot", allow: "/" },
      { userAgent: "Claude-User", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
    ],
    host: ORIGEM,
    sitemap: `${ORIGEM}/sitemap.xml`,
  };
}
