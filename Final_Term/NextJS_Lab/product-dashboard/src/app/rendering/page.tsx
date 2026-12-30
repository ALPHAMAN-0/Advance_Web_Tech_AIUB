import Card from '@/custom_components/Card';
import TextLink from '@/custom_components/TextLink';

// The three pages show the same product names. Only the place and the time
// of the rendering are different.
const pages = [
  {
    href: '/rendering/csr',
    title: 'CSR: Client-Side Rendering',
    text: 'The browser gets a page that only says "Loading...", then loads the products itself with Axios.',
  },
  {
    href: '/rendering/ssr',
    title: 'SSR: Server-Side Rendering',
    text: 'The server loads the products and builds the page again for every request.',
  },
  {
    href: '/rendering/ssg',
    title: 'SSG: Static Site Generation',
    text: 'The page is built one time, during the build. Every visitor gets that saved page.',
  },
];

export default function RenderingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Rendering</h1>
      <p className="text-slate-600 dark:text-slate-400">
        The same product data, rendered in three ways. Test these pages with a production build
        (npm run build, then npm start). In development mode every page is rendered on each
        request, so they all look like SSR.
      </p>

      {/* 1 column on a phone, 3 columns from md up. */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {pages.map((page) => (
          <Card key={page.href} className="flex flex-col gap-2">
            <h2 className="font-semibold">{page.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">{page.text}</p>
            <div className="mt-auto pt-2">
              <TextLink href={page.href}>Open the page</TextLink>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
