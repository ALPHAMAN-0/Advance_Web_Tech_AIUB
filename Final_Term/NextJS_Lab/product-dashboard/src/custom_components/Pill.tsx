const colors = {
  green: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  gray: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  red: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

type PillProps = {
  children: React.ReactNode;
  color: 'green' | 'gray' | 'red';
};

// A small rounded label, used for "Active", "Inactive" and "Low stock".
export default function Pill({ children, color }: PillProps) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[color]}`}>
      {children}
    </span>
  );
}
