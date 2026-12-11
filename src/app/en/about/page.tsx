// Página Sobre em inglês. A versão em português fica em /sobre.
import SobreView, { sobreMetadata } from "@/views/SobreView";

export const metadata = sobreMetadata("en");

export default function AboutPage() {
  return <SobreView locale="en" />;
}
