import { products } from '@/data/products';

export default function HomePage() {
  // The three numbers are calculated from the array, not typed by hand.
  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  return (
    <>
      <h1 className="page-title">Product Inventory Dashboard</h1>
      <p className="muted">See every product, its price and its stock in one place.</p>

      <div className="stats">
        <div className="stat">
          <p className="stat-number">{totalProducts}</p>
          <p className="muted">Total products</p>
        </div>
        <div className="stat">
          <p className="stat-number">{activeProducts}</p>
          <p className="muted">Active products</p>
        </div>
        <div className="stat">
          <p className="stat-number">{totalStock}</p>
          <p className="muted">Total stock</p>
        </div>
      </div>
    </>
  );
}
