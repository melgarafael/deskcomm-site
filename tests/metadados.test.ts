/**
 * Título e descrição que a busca mostra: a descrição cabe no resultado e nenhum título ou descrição
 * se repete entre páginas ou idiomas. Lê o dicionário, que é o que a página passa ao `metadata`.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

import { TEXTOS_CHANGELOG } from "../conteudo/changelog.ts";
import { en } from "../conteudo/en.ts";
import { es } from "../conteudo/es.ts";
import { TEXTOS_GUIAS } from "../conteudo/guias.ts";
import { ptBR } from "../conteudo/pt-BR.ts";
import { LIMITE_DESCRICAO } from "../lib/changelog.ts";

const HOMES = { "pt-BR": ptBR, en, es } as const;
const IDIOMAS = ["pt-BR", "en", "es"] as const;
const METAS = IDIOMAS.flatMap((i) => [
  { onde: `home ${i}`, ...HOMES[i].meta },
  { onde: `guias ${i}`, ...TEXTOS_GUIAS[i].meta },
  { onde: `changelog ${i}`, ...TEXTOS_CHANGELOG[i].meta },
]);

test("a descrição cabe no limite do resultado de busca", () => {
  for (const m of METAS) assert.ok(m.descricao.length <= LIMITE_DESCRICAO, `${m.onde}: ${m.descricao.length} > ${LIMITE_DESCRICAO}`);
});

test("nenhum título nem descrição se repete entre páginas e idiomas", () => {
  for (const campo of ["titulo", "descricao"] as const) assert.equal(new Set(METAS.map((m) => m[campo])).size, METAS.length, campo);
});
