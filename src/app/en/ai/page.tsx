// Página de inteligência artificial em inglês. A versão em português fica em /ia.
import IaView, { iaMetadata } from "@/views/IaView";

export const revalidate = 3600;

export const generateMetadata = () => iaMetadata("en");

export default function IaPage() {
  return <IaView locale="en" />;
}
