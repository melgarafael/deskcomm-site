import type { Metadata } from "next";

import type { Idioma } from "./tipos";

/**
 * As páginas do site e o endereço de cada uma, por idioma.
 *
 * Existe porque o site deixou de ter uma página só. Com a home como única rota,
 * três coisas funcionavam por acaso e quebravam em qualquer página nova:
 *   - a âncora em pt-BR saía relativa (`#instalar`), e em `/guias` virava
 *     `/guias#instalar`, que não existe;
 *   - o seletor de idioma sempre levava para a HOME do outro idioma, e não para
 *     a mesma página;
 *   - o layout de cada idioma declara canonical e hreflang da home, e toda
 *     página-filha herdava — dizendo ao buscador que `/guias` É a home.
 */
/**
 * O endereço que responde 200. `deskcomm.com.br` redireciona (308) para o `www`
 * na Vercel; canonical, hreflang, robots e sitemap apontando para o domínio sem
 * `www` mandavam o buscador a uma URL que não é a final. O curso estático
 * (`lib/curso-localizacao.mjs`) já usava o `www`.
 */
export const ORIGEM = "https://www.deskcomm.com.br";

export type PaginaId = "home" | "guias" | "changelog";

export const ROTAS: Record<PaginaId, Record<Idioma, string>> = {
  home: { "pt-BR": "/", en: "/en", es: "/es" },
  guias: { "pt-BR": "/guias", en: "/en/guides", es: "/es/guias" },
  changelog: { "pt-BR": "/changelog", en: "/en/changelog", es: "/es/changelog" },
};

/** O curso preserva ids de aulas e progresso entre os três idiomas. */
export const ROTAS_CURSO: Record<Idioma, string> = { "pt-BR": "/curso", en: "/en/course", es: "/es/curso" };
export const CURSO = ROTAS_CURSO["pt-BR"];

/** O guia de instalação editorial está disponível em português. */
export const INSTALACAO = "/instalar";

/** Âncora de uma seção da home, válida de qualquer página: `/#instalar`, `/en#instalar`. */
export function ancoraDaHome(idioma: Idioma, fragmento: string, naHome: boolean): string {
  if (naHome) return fragmento;
  return `${ROTAS.home[idioma]}${fragmento}`;
}

/** Endereço de uma versão no changelog: `/changelog/1.27.2`, `/en/changelog/1.27.2`. */
export function rotaDaVersao(idioma: Idioma, versao: string): string {
  return `${ROTAS.changelog[idioma]}/${versao}`;
}

/**
 * Canonical e hreflang de UMA página. As páginas-filhas sobrescrevem o que o
 * layout herda — sem isto, canonical apontaria para a home.
 * x-default é o inglês, como na home.
 */
export function alternatesDe(pagina: PaginaId, idioma: Idioma, sufixo = ""): Metadata["alternates"] {
  return {
    canonical: `${ROTAS[pagina][idioma]}${sufixo}`,
    languages: {
      "pt-BR": `${ROTAS[pagina]["pt-BR"]}${sufixo}`,
      en: `${ROTAS[pagina].en}${sufixo}`,
      es: `${ROTAS[pagina].es}${sufixo}`,
      "x-default": `${ROTAS[pagina].en}${sufixo}`,
    },
  };
}

const LOCALE_OG: Record<Idioma, string> = { "pt-BR": "pt_BR", en: "en_US", es: "es_419" };

/**
 * Open Graph de UMA página, com `og:url` igual ao canonical.
 * O Next troca o objeto `openGraph` inteiro (não funde campo a campo): a página que
 * declara o seu perde `siteName` e `locale` do layout. Por isso o objeto sai completo daqui.
 */
export function openGraphDe(
  pagina: PaginaId,
  idioma: Idioma,
  sufixo = "",
  tipo: "website" | "article" = "website",
): NonNullable<Metadata["openGraph"]> {
  return { type: tipo, siteName: "DeskcommCRM", locale: LOCALE_OG[idioma], url: `${ROTAS[pagina][idioma]}${sufixo}` };
}
