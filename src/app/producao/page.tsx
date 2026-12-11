// Produção musical em português. A versão em inglês fica em /en/production.
import ProductionView from "@/views/ProductionView";
import { productionMetadata } from "@/lib/productionMeta";

export const metadata = productionMetadata("pt");

export default function ProducaoPage() {
  return <ProductionView locale="pt" />;
}
