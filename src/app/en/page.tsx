// Home em inglês. A versão em português fica em /.
import HomeView, { homeMetadata } from "@/views/HomeView";

export const metadata = homeMetadata("en");

export default function HomeEn() {
  return <HomeView locale="en" />;
}
