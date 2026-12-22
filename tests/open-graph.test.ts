/**
 * `og:url` de cada página é o próprio canonical, e o objeto Open Graph sai completo.
 *
 * O Next troca o `openGraph` do layout pelo da página inteiro: sem `siteName` e `locale` aqui,
 * a página que declara `og:url` perderia os dois sem nada ficar vermelho.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

import { ROTAS, alternatesDe, openGraphDe, type PaginaId } from "../conteudo/rotas.ts";

const IDIOMAS = ["pt-BR", "en", "es"] as const;
const PAGINAS = Object.keys(ROTAS) as PaginaId[];

test("og:url é igual ao canonical em todas as páginas e idiomas", () => {
  for (const p of PAGINAS)
    for (const i of IDIOMAS)
      for (const sufixo of ["", "/1.139.0"]) {
        const og = openGraphDe(p, i, sufixo) as { url?: string };
        assert.equal(og.url, alternatesDe(p, i, sufixo)?.canonical, `${p} ${i} ${sufixo}`);
      }
});

test("o Open Graph de cada página leva siteName e o locale do idioma", () => {
  const locale = { "pt-BR": "pt_BR", en: "en_US", es: "es_419" };
  for (const p of PAGINAS)
    for (const i of IDIOMAS) {
      const og = openGraphDe(p, i) as { siteName?: string; locale?: string };
      assert.equal(og.siteName, "DeskcommCRM");
      assert.equal(og.locale, locale[i]);
    }
});
