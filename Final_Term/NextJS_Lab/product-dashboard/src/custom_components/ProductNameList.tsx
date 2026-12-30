import Card from '@/custom_components/Card';
import type { Product } from '@/types/product';

type ProductNameListProps = {
  products: Product[];
};

// A simple list of product names. The three rendering pages all use it.
export default function ProductNameList({ products }: ProductNameListProps) {
  return (
    <Card>
      <h2 className="font-semibold">Products ({products.length})</h2>
      <ul className="mt-2 list-inside list-disc space-y-1">
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </Card>
  );
}
