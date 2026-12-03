import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ComplaintRow from '../components/ComplaintRow';
import LoadingState from '../components/LoadingState';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/admin/stats');
      setStats(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState label="Loading dashboard..." count={4} />;
  if (error) {
    return (
      <div className="mx-auto max-w-6xl p-4 sm:p-8">
        <div className="rounded-lg bg-red-50 p-4 text-red-700" role="alert">
          {error}
          <button type="button" className="ml-3 rounded-md border border-current px-3 py-1 text-sm font-semibold" onClick={fetchStats}>Try again</button>
        </div>
      </div>
    );
  }

  const { overview, departmentWise, recentComplaints } = stats;

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-8">
      <div className="mb-8 flex items-center justify-between gap-4 max-[768px]:flex-col max-[768px]:items-start">
        <div>
          <h2 className="mb-1 text-2xl font-bold text-ink-900">Admin Dashboard</h2>
          <p className="text-muted-500">Overview of all complaints and system activity</p>
        </div>
        <div className="flex items-center gap-3 max-[768px]:flex-wrap max-[480px]:w-full max-[480px]:flex-col max-[480px]:items-stretch">
          <Link to="/admin/complaints" className="rounded-lg bg-brand-500 px-5 py-3 text-center font-semibold text-white no-underline hover:bg-brand-600">
            View All Complaints
          </Link>
          <Link to="/admin/users" className="rounded-lg border border-brand-500 bg-white px-5 py-3 text-center font-semibold text-brand-600 no-underline hover:bg-brand-50 dark:bg-slate-900 dark:text-sky-400">
            Manage Users
          </Link>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="mb-10 grid grid-cols-2 divide-x divide-y divide-slate-200 border border-slate-200 bg-white sm:grid-cols-4 lg:grid-cols-7 lg:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {[
          ['Total', overview.totalComplaints, 'text-ink-900'],
          ['Open', overview.open, 'text-amber-700 dark:text-amber-400'],
          ['In Progress', overview.inProgress, 'text-sky-700 dark:text-sky-400'],
          ['Resolved', overview.resolved, 'text-green-700 dark:text-green-400'],
          ['Closed', overview.closed, 'text-slate-600 dark:text-slate-400'],
          ['Users', overview.totalUsers, 'text-ink-900'],
          ['Depts', overview.totalDepartments, 'text-ink-900'],
        ].map(([label, value, color]) => (
          <div key={label} className="px-4 py-4">
            <span className={`block text-2xl font-bold leading-none ${color}`}>{value}</span>
            <span className="mt-1.5 block text-xs font-medium uppercase tracking-wide text-muted-500">{label}</span>
          </div>
        ))}
      </div>

      {/* Department-wise Breakdown */}
      {departmentWise && departmentWise.length > 0 && (
        <section className="mb-10">
          <h3 className="mb-3 text-lg font-semibold text-ink-900">Department-wise Breakdown</h3>
          <div className="overflow-x-auto border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[580px] border-collapse">
              <thead>
                <tr>
                  {['Department', 'Total', 'Open', 'In Progress', 'Resolved'].map((heading) => (
                    <th key={heading} className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-500 dark:border-slate-800 dark:bg-slate-800/60">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {departmentWise.map((dept, index) => (
                  <tr key={index} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                      <span className="font-semibold text-ink-900">{dept.department}</span>
                      <span className="ml-2 text-xs text-slate-400">{dept.code}</span>
                    </td>
                    <td className="border-b border-slate-100 px-4 py-3 font-semibold text-ink-900 dark:border-slate-800">{dept.total}</td>
                    <td className="border-b border-slate-100 px-4 py-3 font-medium text-amber-700 dark:border-slate-800 dark:text-amber-400">{dept.open}</td>
                    <td className="border-b border-slate-100 px-4 py-3 font-medium text-sky-700 dark:border-slate-800 dark:text-sky-400">{dept.inProgress}</td>
                    <td className="border-b border-slate-100 px-4 py-3 font-medium text-green-700 dark:border-slate-800 dark:text-green-400">{dept.resolved}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Recent Complaints */}
      <section className="mb-8">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-ink-900">Recent Complaints</h3>
          <Link to="/admin/complaints" className="text-sm font-semibold text-brand-600 no-underline hover:text-brand-700 dark:text-sky-400">View All →</Link>
        </div>
        {recentComplaints && recentComplaints.length > 0 ? (
          <div className="divide-y divide-slate-200 border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {recentComplaints.map(complaint => (
              <ComplaintRow key={complaint._id} complaint={complaint} />
            ))}
          </div>
        ) : (
          <p className="border border-dashed border-slate-300 bg-white py-8 text-center text-muted-500 dark:border-slate-700 dark:bg-slate-900">No complaints filed yet.</p>
        )}
      </section>
    </div>
  );
};

export default AdminDashboard;
