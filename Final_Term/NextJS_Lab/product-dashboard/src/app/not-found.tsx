import TextLink from '@/custom_components/TextLink';

// Next.js shows this page for a URL that does not exist.
export default function NotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold sm:text-3xl">404 - Page not found</h1>
      <p className="text-slate-600 dark:text-slate-400">
        The page you are looking for does not exist.
      </p>
      <TextLink href="/products">Back to products</TextLink>
    </div>
  );
}
