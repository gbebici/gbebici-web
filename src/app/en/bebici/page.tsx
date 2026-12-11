// Página do artista Bebici (carreira autoral), em inglês. A versão em português fica em /bebici.
// O conteúdo e as fontes de cada fato estão em src/views/BebiciView.tsx.
import BebiciView, { bebiciMetadata } from "@/views/BebiciView";

// Atualiza a cada hora: o link do blog aparece sozinho quando sai o primeiro texto.
export const revalidate = 3600;

export const metadata = bebiciMetadata("en");

export default function BebiciPage() {
  return <BebiciView locale="en" />;
}
