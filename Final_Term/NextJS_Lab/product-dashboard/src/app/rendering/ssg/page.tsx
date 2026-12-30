import ErrorAlert from '@/custom_components/ErrorAlert';
import ProductNameList from '@/custom_components/ProductNameList';
import RenderInfo from '@/custom_components/RenderInfo';
import TextLink from '@/custom_components/TextLink';
import { api, getErrorMessages } from '@/lib/api';
import type { Product, ProductListResponse } from '@/types/product';

// SSG: 'force-static' tells Next.js to render this page one time, during
// "npm run build", and to cache the result. Every visitor gets that saved HTML.
export const dynamic = 'force-static';

// The code is the same as on the SSR page. Only the line above is different.
// The API is called during the build, so the backend must be running then.
export default async function SsgPage() {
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
      <h1 className="text-2xl font-bold sm:text-3xl">SSG: Static Site Generation</h1>
      <p className="text-slate-600 dark:text-slate-400">
        This page was built one time, during the build. Refresh the page: the time stays the
        same, and a new product does not appear until the next build.
      </p>

      <RenderInfo label="This page was built at" />

      <ErrorAlert messages={errors} />

      {errors.length === 0 && <ProductNameList products={products} />}

      <TextLink href="/rendering">Back to rendering</TextLink>
    </div>
  );
}
