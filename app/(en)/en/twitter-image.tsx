import { cartaoOg, TAMANHO_CARTAO, textoAlternativoDoCartao } from "@/lib/cartao-og";

export const alt = textoAlternativoDoCartao("en");
export const size = TAMANHO_CARTAO;
export const contentType = "image/png";

export default function Image() {
  return cartaoOg("en");
}
