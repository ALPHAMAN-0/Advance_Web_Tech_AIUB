import Button from '@/custom_components/Button';
import Pill from '@/custom_components/Pill';
import TextLink from '@/custom_components/TextLink';
import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
  // The two buttons are optional. A page that passes a function gets the button.
  onToggle?: (id: number) => void;
  onDelete?: (id: number) => void;
};

// One card for one product. It gets the whole product object as a single prop.
export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
  return (
    <article
      // An inactive product is shown with lower opacity.
      className={`flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-800 ${
        product.isActive ? '' : 'opacity-60'
      }`}
    >
      <div>
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-sm text-brand dark:text-blue-400">{product.category}</p>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-400">
        {product.description || 'No description'}
      </p>

      <p className="text-xl font-bold">${Number(product.price).toFixed(2)}</p>

      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span>Stock: {product.stock}</span>
        {product.stock < 10 && <Pill color="red">Low stock</Pill>}
        <Pill color={product.isActive ? 'green' : 'gray'}>
          {product.isActive ? 'Active' : 'Inactive'}
        </Pill>
      </div>

      {/* mt-auto pushes this row to the bottom, so the buttons line up in every card. */}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
        <TextLink href={`/products/${product.id}`}>View details</TextLink>
        {onToggle && (
          <Button variant="secondary" onClick={() => onToggle(product.id)}>
            Toggle Active
          </Button>
        )}
        {onDelete && (
          <Button variant="danger" onClick={() => onDelete(product.id)}>
            Delete
          </Button>
        )}
      </div>
    </article>
  );
}
