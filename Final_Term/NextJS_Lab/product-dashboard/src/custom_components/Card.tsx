type CardProps = {
  children: React.ReactNode;
  className?: string;
};

// A white box with a border. In dark mode it is dark gray.
export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 ${className}`}
    >
      {children}
    </div>
  );
}
