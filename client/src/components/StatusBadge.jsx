const STATUS_STYLE = {
  open: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  'in-progress': 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  resolved: 'bg-green-100 text-green-800 dark:bg-green-950/60 dark:text-green-300',
  closed: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

const StatusBadge = ({ status, className = '' }) => {
  const key = status?.toLowerCase().replace(/\s+/g, '-') || 'closed';
  return (
    <span className={`inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[key] || STATUS_STYLE.closed} ${className}`.trim()}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {status || 'Unknown'}
    </span>
  );
};

export default StatusBadge;
