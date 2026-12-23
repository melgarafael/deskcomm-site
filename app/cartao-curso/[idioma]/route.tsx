// O curso é HTML estático (public/curso), fora do Next: não há `opengraph-image.tsx` que valha
// para ele. Este é o mesmo cartão das outras páginas, num endereço fixo que o HTML pode citar.
import type { Idioma } from "@/conteudo";
import { cartaoOg } from "@/lib/cartao-og";
import { BUSCA_CURSO, IDIOMAS_CURSO } from "@/lib/curso-localizacao.mjs";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return IDIOMAS_CURSO.map((idioma) => ({ idioma }));
}

export async function GET(_: Request, { params }: { params: Promise<{ idioma: string }> }) {
  const idioma = (await params).idioma as Idioma;
  return cartaoOg(idioma, BUSCA_CURSO[idioma].titulo);
}
