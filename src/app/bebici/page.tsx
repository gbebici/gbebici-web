// Página do artista Bebici (carreira autoral), em português. A versão em inglês fica em /en/bebici.
// O conteúdo e as fontes de cada fato estão em src/views/BebiciView.tsx.
import BebiciView, { bebiciMetadata } from "@/views/BebiciView";

// Atualiza a cada hora: o link do blog aparece sozinho quando sai o primeiro texto.
export const revalidate = 3600;

export const metadata = bebiciMetadata("pt");

export default function BebiciPage() {
  return <BebiciView locale="pt" />;
}
