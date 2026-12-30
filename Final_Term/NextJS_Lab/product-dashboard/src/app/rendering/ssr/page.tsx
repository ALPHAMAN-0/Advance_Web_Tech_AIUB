import ErrorAlert from '@/custom_components/ErrorAlert';
import ProductNameList from '@/custom_components/ProductNameList';
import RenderInfo from '@/custom_components/RenderInfo';
import TextLink from '@/custom_components/TextLink';
import { api, getErrorMessages } from '@/lib/api';
import type { Product, ProductListResponse } from '@/types/product';

// SSR: 'force-dynamic' tells Next.js to render this page again for every request.
// Without this line the page would be built one time, like the SSG page.
export const dynamic = 'force-dynamic';

// An async Server Component. This code runs on the server, so it is the server
// that calls the API. The browser gets the finished HTML with the product names.
export default async function SsrPage() {
  let products: Product[] = [];
  let errors: string[] = [];

  try {
    const response = await api.get<ProductListResponse>('/products');
    products = response.data.data;
  } catch (error) {
    errors = getErrorMessages(error);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">SSR: Server-Side Rendering</h1>
      <p className="text-slate-600 dark:text-slate-400">
        The server loaded these products and built this page for your request. Refresh the page:
        the time changes, and a new product appears at once.
      </p>

      <RenderInfo label="The server rendered this page at" />

      <ErrorAlert messages={errors} />

      {errors.length === 0 && <ProductNameList products={products} />}

      <TextLink href="/rendering">Back to rendering</TextLink>
    </div>
  );
}
