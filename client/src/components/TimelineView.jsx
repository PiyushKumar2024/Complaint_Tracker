const TimelineView = ({ timeline }) => {
  if (!timeline || timeline.length === 0) {
    return <p className="text-sm text-muted-500">No timeline entries yet.</p>;
  }

  const getStatusDot = (status) => {
    switch (status) {
      case 'Open': return 'bg-amber-500';
      case 'In Progress': return 'bg-sky-500';
      case 'Resolved': return 'bg-green-500';
      case 'Closed': return 'bg-slate-400';
      default: return 'bg-slate-400';
    }
  };

  return (
    <div className="space-y-0">
      {timeline.map((entry, index) => (
        <div key={index} className="flex gap-4">
          <div className="flex w-5 shrink-0 flex-col items-center pt-1.5">
            <span className={`size-2.5 rounded-full ${getStatusDot(entry.status)}`} />
            {index < timeline.length - 1 && <div className="my-1.5 min-h-8 w-px flex-1 bg-slate-200 dark:bg-slate-700" />}
          </div>
          <div className="mb-4 min-w-0 flex-1 pb-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-ink-900">{entry.status}</span>
              <span className="text-xs text-muted-500">
                {new Date(entry.timestamp).toLocaleString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
            {entry.comment && (
              <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-ink-700">{entry.comment}</p>
            )}
            {entry.updatedBy && (
              <span className="mt-1.5 block text-xs text-muted-500">
                by {entry.updatedBy.name || 'System'} ({entry.updatedBy.role || ''})
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TimelineView;
