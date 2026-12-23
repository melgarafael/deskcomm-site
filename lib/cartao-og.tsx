import { ImageResponse } from "next/og";

import { CONTEUDO, type Idioma } from "@/conteudo";

/**
 * O cartão que aparece quando alguém cola um link do site no WhatsApp, no LinkedIn, no X ou num
 * chat de IA. Sem ele, cada um desses mostra só o título (twitter:card=summary) ou um quadrado
 * vazio.
 *
 * Só texto, de propósito: nenhuma captura de tela entra aqui, então não há dado de cliente que
 * possa vazar num cartão que fica em cache nas redes por meses. O texto é o `meta.titulo` do
 * próprio dicionário — o cartão nunca afirma nada que a página não afirme.
 */
export const TAMANHO_CARTAO = { width: 1200, height: 630 };

export function textoAlternativoDoCartao(idioma: Idioma): string {
  return CONTEUDO[idioma].meta.titulo;
}

export function cartaoOg(idioma: Idioma, titulo = CONTEUDO[idioma].meta.titulo): ImageResponse {
  const [marca, ...resto] = titulo.split(" — ");
  const chamada = resto.join(" — ");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#faf9f6",
          color: "#1c1a16",
          borderLeft: "24px solid #506d48",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, color: "#506d48", fontWeight: 700 }}>{marca}</div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.15, fontWeight: 700, maxWidth: 1000 }}>
          {chamada}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#5d594f" }}>
          Open source · MIT · deskcomm.com.br
        </div>
      </div>
    ),
    TAMANHO_CARTAO,
  );
}
