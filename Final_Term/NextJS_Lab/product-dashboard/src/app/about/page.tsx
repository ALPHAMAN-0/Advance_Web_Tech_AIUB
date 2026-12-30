import Card from '@/custom_components/Card';

// TODO: write your own AIUB student ID here.
const STUDENT_NAME = 'Siam Hossain';
const STUDENT_ID = 'XX-XXXXX-X';

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">About</h1>
      <p className="text-slate-600 dark:text-slate-400">
        Product Inventory Dashboard is a Next.js app for the Advanced Web Technologies lab. It
        lists the products of an inventory and lets you add, edit and delete them.
      </p>

      <Card>
        <dl className="grid grid-cols-1 items-baseline gap-x-6 gap-y-1 sm:grid-cols-[10rem_1fr] sm:gap-y-3">
          <dt className="text-sm font-medium text-slate-600 dark:text-slate-400">Name</dt>
          <dd>{STUDENT_NAME}</dd>
          <dt className="text-sm font-medium text-slate-600 dark:text-slate-400">ID</dt>
          <dd>{STUDENT_ID}</dd>
        </dl>
      </Card>
    </div>
  );
}
