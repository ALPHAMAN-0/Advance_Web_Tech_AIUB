import Card from '@/custom_components/Card';
import TextLink from '@/custom_components/TextLink';

const topics = [
  {
    title: 'Home',
    text: 'Shows the total number of products, the active products and the total stock.',
  },
  {
    title: 'Products',
    text: 'Shows every product as a card. You can search, open a category, add a product, switch a product between active and inactive, and delete it.',
  },
  {
    title: 'Product details',
    text: 'Click "View details" on a card. There you can update the price and stock, or open the edit form.',
  },
  {
    title: 'Rendering',
    text: 'Shows the same products rendered in three ways: in the browser (CSR), on the server for every request (SSR) and one time during the build (SSG).',
  },
  {
    title: 'About',
    text: 'Shows what this project is and who made it.',
  },
];

export default function HelpPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Help</h1>
      <p className="text-slate-600 dark:text-slate-400">How to use the dashboard.</p>

      {/* One column on a phone, two columns from sm up. */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {topics.map((topic) => (
          <Card key={topic.title}>
            <h2 className="font-semibold">{topic.title}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{topic.text}</p>
          </Card>
        ))}
      </div>

      <TextLink href="/products">Go to products</TextLink>
    </div>
  );
}
