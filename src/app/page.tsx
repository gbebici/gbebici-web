// Home em português. A versão em inglês fica em /en.
import HomeView, { homeMetadata } from "@/views/HomeView";

export const metadata = homeMetadata("pt");

export default function Home() {
  return <HomeView locale="pt" />;
}
