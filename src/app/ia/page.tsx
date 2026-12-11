// Página de inteligência artificial em português. A versão em inglês fica em /en/ai.
import IaView, { iaMetadata } from "@/views/IaView";

export const revalidate = 3600;

export const generateMetadata = () => iaMetadata("pt");

export default function IaPage() {
  return <IaView locale="pt" />;
}
