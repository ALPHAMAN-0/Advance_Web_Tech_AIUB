type SkeletonCardsProps = {
  count?: number;
};

// Gray cards that pulse. They are shown while the data is loading.
export default function SkeletonCards({ count = 6 }: SkeletonCardsProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 motion-reduce:animate-none dark:border-slate-700 dark:bg-slate-800"
        >
          <div className="h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-3 h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-4 h-4 w-full rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-2 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-5 h-9 w-full rounded bg-slate-200 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  );
}
