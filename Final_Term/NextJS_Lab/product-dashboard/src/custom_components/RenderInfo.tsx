import Card from '@/custom_components/Card';

type RenderInfoProps = {
  label: string;
};

// A Server Component: there is no 'use client', so this code runs on the server
// and never in the browser. The time is the moment the server made the HTML.
export default function RenderInfo({ label }: RenderInfoProps) {
  const time = new Date().toLocaleTimeString('en-US');

  return (
    <Card>
      <p className="text-sm text-slate-600 dark:text-slate-400">{label}</p>
      <p className="text-2xl font-bold">{time}</p>
    </Card>
  );
}
