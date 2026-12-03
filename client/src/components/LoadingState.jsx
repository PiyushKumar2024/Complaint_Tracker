const LoadingState = ({ label = 'Loading...', count = 3 }) => (
  <div className="mx-auto max-w-6xl p-4 sm:p-8" role="status" aria-label={label}>
    <span className="mb-4 block text-sm font-semibold text-muted-500">{label}</span>
    <div className="divide-y divide-slate-200 border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div className="animate-pulse space-y-2.5 p-5" key={index}>
          <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
          <div className="h-3 w-1/3 rounded bg-slate-100 dark:bg-slate-800/70" />
        </div>
      ))}
    </div>
  </div>
);

export default LoadingState;
