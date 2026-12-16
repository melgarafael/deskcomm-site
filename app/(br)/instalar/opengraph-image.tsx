// O /instalar declara o próprio `openGraph` (title, type: article), e no Next isso substitui o
// herdado do layout inteiro, imagem junto. Por isso o cartão é repetido aqui.
import { cartaoOg, TAMANHO_CARTAO, textoAlternativoDoCartao } from "@/lib/cartao-og";

export const alt = textoAlternativoDoCartao("pt-BR");
export const size = TAMANHO_CARTAO;
export const contentType = "image/png";

export default function Image() {
  return cartaoOg("pt-BR");
}
