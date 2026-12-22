/**
 * A meta description de cada página de versão: única por versão, dentro de 160 caracteres e,
 * em en/es, sem citar o texto em português.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

import { LIMITE_DESCRICAO, descricaoDaVersao, interpretarChangelog } from "../lib/changelog.ts";

const ROTULOS_EN = { atencao: "Action required", adicionado: "Added", alterado: "Changed", corrigido: "Fixed", seguranca: "Security" };

const FIXTURE = `# Changelog

## [2.1.0] — 2026-02-03

### Adicionado

- **Agenda com fuso** Corpo.
- **Etiqueta em massa** Corpo.

### Corrigido

- **Busca de contatos ignorava acento** Corpo.

### ⚠️ Requer atenção

- **Rode a migração antes de atualizar** Corpo.

## [2.0.0] — 2026-01-02

### Adicionado

- **${"Um título muito comprido ".repeat(10).trim()}** Corpo.

## [1.0.0] — 2025-07-27

Primeira versão, escrita à mão, sem seções.
`;

const [v210, v200, v100] = interpretarChangelog(FIXTURE);
const BASE = (v: string) => `O que mudou na versão ${v} do DeskcommCRM, publicada em hoje.`;

test("pt-BR cita os títulos, «Requer atenção» primeiro", () => {
  const d = descricaoDaVersao(v210, BASE("2.1.0"), { comTitulos: true, rotulos: ROTULOS_EN });
  assert.equal(
    d,
    "DeskcommCRM 2.1.0: Rode a migração antes de atualizar; Agenda com fuso; Etiqueta em massa; Busca de contatos ignorava acento.",
  );
});

test("título que não cabe entra cortado e a descrição respeita o limite", () => {
  const d = descricaoDaVersao(v200, BASE("2.0.0"), { comTitulos: true, rotulos: ROTULOS_EN });
  assert.ok(d.length <= LIMITE_DESCRICAO, `${d.length} > ${LIMITE_DESCRICAO}`);
  assert.ok(d.endsWith("…"));
  assert.ok(d.startsWith("DeskcommCRM 2.0.0: Um título"));
});

test("título que já termina em ponto não ganha outro", () => {
  const [v] = interpretarChangelog("## [3.0.0] — 2026-03-01\n\n### Corrigido\n\n- **Node 22 é obrigatório.** Corpo.\n");
  assert.equal(descricaoDaVersao(v, "Base.", { comTitulos: true, rotulos: ROTULOS_EN }), "DeskcommCRM 3.0.0: Node 22 é obrigatório.");
});

test("en/es contam por tipo e não citam o português", () => {
  const d = descricaoDaVersao(v210, "What changed in DeskcommCRM version 2.1.0, released on today.", {
    comTitulos: false,
    rotulos: ROTULOS_EN,
  });
  assert.equal(d, "What changed in DeskcommCRM version 2.1.0, released on today — Action required: 1 · Added: 2 · Fixed: 1.");
  assert.ok(!/Agenda|migração/.test(d));
});

test("versão sem entradas fica com a frase-base", () => {
  assert.equal(descricaoDaVersao(v100, BASE("1.0.0"), { comTitulos: true, rotulos: ROTULOS_EN }), BASE("1.0.0"));
  assert.equal(descricaoDaVersao(v100, "Base.", { comTitulos: false, rotulos: ROTULOS_EN }), "Base.");
});
