import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const STATUS_BORDER = {
  Open: 'border-l-amber-500',
  'In Progress': 'border-l-sky-500',
  Resolved: 'border-l-green-500',
  Closed: 'border-l-slate-400',
};

const ComplaintRow = ({ complaint }) => {
  const isHigh = complaint.priority === 'High' || complaint.priority === 'Urgent';

  return (
    <article className={`flex flex-col justify-between gap-3 border-l-4 bg-white px-4 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:px-5 dark:bg-slate-900 dark:hover:bg-slate-800/70 ${STATUS_BORDER[complaint.status] || 'border-l-slate-300'}`}>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link to={`/complaint/${complaint._id}`} className="truncate font-semibold text-ink-900 no-underline hover:text-brand-600 dark:hover:text-sky-400">
            {complaint.title}
          </Link>
          <StatusBadge status={complaint.status} />
          <span className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase ${isHigh ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
            {complaint.priority}
          </span>
        </div>
        <p className="line-clamp-1 text-sm text-muted-500">{complaint.description}</p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-500">
          <span>{complaint.department?.name || 'N/A'}</span>
          <span>· {complaint.category}</span>
          {complaint.location?.city && <span>· {complaint.location.city}</span>}
          <span>· {new Date(complaint.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      <Link to={`/complaint/${complaint._id}`} className="shrink-0 text-sm font-semibold text-brand-600 no-underline hover:underline dark:text-sky-400">
        View details →
      </Link>
    </article>
  );
};

export default ComplaintRow;
