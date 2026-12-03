const PRIORITY_CLASSES = {
  Urgent: 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300',
  High: 'bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300',
  Medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950/60 dark:text-yellow-300',
  Low: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

export const getPriorityClass = (priority) => PRIORITY_CLASSES[priority] || '';
