// Produção musical em inglês. A versão em português fica em /producao.
import ProductionView from "@/views/ProductionView";
import { productionMetadata } from "@/lib/productionMeta";

export const metadata = productionMetadata("en");

export default function ProductionPage() {
  return <ProductionView locale="en" />;
}
