import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ProductsCatalog } from "@/components/productos/ProductsCatalog";

export const metadata: Metadata = {
  title: "Catálogo de productos",
  description:
    "Explora el catálogo de DE AGRO por categoría: fertilizantes, herbicidas, fungicidas, insecticidas y rodenticidas.",
};

export default function ProductosPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container>
        <ProductsCatalog />
      </Container>
    </div>
  );
}
