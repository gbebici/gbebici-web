// Página Sobre em português. A versão em inglês fica em /en/about.
import SobreView, { sobreMetadata } from "@/views/SobreView";

export const metadata = sobreMetadata("pt");

export default function SobrePage() {
  return <SobreView locale="pt" />;
}
