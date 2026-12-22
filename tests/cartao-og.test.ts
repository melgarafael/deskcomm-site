/**
 * O cartão de compartilhamento (lib/cartao-og.tsx) parte o `meta.titulo` em "marca — chamada".
 * Se alguém trocar o travessão por hífen, ou tirar a marca da frente, o cartão sai com a frase
 * inteira em verde e a chamada vazia, sem nada ficar vermelho no build. Esta guarda segura isso.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

import { en } from "../conteudo/en.ts";
import { es } from "../conteudo/es.ts";
import { ptBR } from "../conteudo/pt-BR.ts";

for (const [idioma, c] of Object.entries({ "pt-BR": ptBR, en, es })) {
  test(`cartão og (${idioma}): título é "DeskcommCRM — <chamada>"`, () => {
    const [marca, ...resto] = c.meta.titulo.split(" — ");
    assert.equal(marca, "DeskcommCRM");
    assert.ok(resto.join(" — ").trim().length > 10, "chamada vazia ou curta demais");
  });
}
