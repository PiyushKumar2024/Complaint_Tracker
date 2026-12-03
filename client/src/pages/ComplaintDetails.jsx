import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';
import AssignStaff from '../components/AssignStaff';
import LoadingState from '../components/LoadingState';
import StatusUpdater from '../components/StatusUpdater';
import TimelineView from '../components/TimelineView';

const ComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { showToast } = useToast();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [responding, setResponding] = useState(false);
  const [responseError, setResponseError] = useState(null);
  const serverOrigin = new URL(api.defaults.baseURL).origin;

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchComplaint();
  }, [id]);

  const fetchComplaint = async () => {
    try {
      const res = await api.get(`/complaints/${id}`);
      setComplaint(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load complaint');
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Open': return 'bg-amber-100 text-amber-800';
      case 'In Progress': return 'bg-sky-100 text-sky-800';
      case 'Resolved': return 'bg-green-100 text-green-800';
      case 'Closed': return 'bg-slate-100 text-slate-700';
      default: return '';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'Urgent': return 'bg-red-100 text-red-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-slate-100 text-slate-700';
      default: return '';
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this complaint? This action cannot be undone.')) return;

    setDeleting(true);
    setError(null);
    try {
      await api.delete(`/complaints/${id}`);
      navigate('/admin/complaints', { replace: true });
    } catch (deleteError) {
      setError(deleteError.response?.data?.message || 'Failed to delete complaint');
      setDeleting(false);
    }
  };

  const handleAddResponse = async (e) => {
    e.preventDefault();
    if (responseText.trim().length < 2) return;

    setResponding(true);
    setResponseError(null);
    try {
      const res = await api.post(`/complaints/${id}/response`, { comment: responseText.trim() });
      setComplaint(res.data.data);
      setResponseText('');
      showToast('Response posted.');
    } catch (err) {
      setResponseError(err.response?.data?.message || 'Failed to post response');
    } finally {
      setResponding(false);
    }
  };

  if (loading) return <LoadingState label="Loading complaint details..." count={2} />;
  if (error) return (
    <div className="mx-auto max-w-5xl p-5">
      <div className="mb-4 rounded-lg bg-red-50 p-4 text-red-700" role="alert">{error}</div>
      <button onClick={() => navigate(-1)} className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-ink-700 hover:bg-slate-50">← Go Back</button>
    </div>
  );
  if (!complaint) return null;

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-8">
      {/* Back Button */}
      <button onClick={() => navigate(-1)} className="mb-4 text-sm font-semibold text-muted-500 hover:text-ink-900">← Back</button>

      {/* Open Header */}
      <header className="mb-6 border-b border-slate-200 pb-5 dark:border-slate-800">
        <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">{complaint.title}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(complaint.status)}`}>
            {complaint.status}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityClass(complaint.priority)}`}>
            {complaint.priority} Priority
          </span>
          <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800 dark:bg-violet-950/60 dark:text-violet-300">{complaint.category}</span>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
        {/* Main Thread */}
        <div className="min-w-0 divide-y divide-slate-200 border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {/* Description */}
          <section className="p-5 sm:p-6">
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-500">Description</h3>
            <p className="whitespace-pre-wrap leading-relaxed text-ink-700">{complaint.description}</p>
          </section>

          {/* Attachments */}
          {complaint.attachments && complaint.attachments.length > 0 && (
            <section className="p-5 sm:p-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-500">Attachments</h3>
              <div className="flex flex-wrap gap-2">
                {complaint.attachments.map((file, index) => (
                  <a
                    key={index}
                    href={`${serverOrigin}${file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-slate-200 px-3.5 py-2 text-sm font-medium text-brand-700 no-underline hover:bg-brand-50"
                  >
                    📎 Attachment {index + 1}
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Location */}
          {complaint.location && (complaint.location.address || complaint.location.city) && (
            <section className="p-5 sm:p-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-500">Location</h3>
              <p className="text-ink-700">
                {[complaint.location.address, complaint.location.city, complaint.location.pincode]
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </section>
          )}

          {/* Timeline */}
          <section className="p-5 sm:p-6">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-500">Timeline</h3>
            <TimelineView timeline={complaint.timeline} />
          </section>

          {(user?.role === 'staff' || user?.role === 'admin') && (
            <section className="p-5 sm:p-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-500">Update status</h3>
              <StatusUpdater
                complaintId={complaint._id}
                currentStatus={complaint.status}
                onUpdate={setComplaint}
              />
              <form onSubmit={handleAddResponse} className="mt-6 space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                <label className="block text-sm font-semibold text-ink-900" htmlFor="official-response">
                  Post official response (without changing status)
                </label>
                <textarea
                  id="official-response"
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white p-3 text-sm text-ink-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800"
                  placeholder="Write an update or remark for the complainant..."
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  minLength={2}
                  maxLength={500}
                  rows={2}
                  required
                />
                {responseError && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300" role="alert">{responseError}</p>}
                <button
                  type="submit"
                  disabled={responding || responseText.trim().length < 2}
                  className="rounded-lg border border-brand-500 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-sky-400"
                >
                  {responding ? 'Posting...' : 'Post Response'}
                </button>
              </form>
            </section>
          )}

          {user?.role === 'admin' && (
            <section className="p-5 sm:p-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-500">Assign staff</h3>
              <AssignStaff
                complaintId={complaint._id}
                currentAssignee={complaint.assignedTo}
                onAssign={setComplaint}
              />
              <button
                type="button"
                className="mt-5 rounded-lg border border-red-300 px-4 py-2 font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/40"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete complaint'}
              </button>
            </section>
          )}
        </div>

        {/* Metadata Sidebar */}
        <aside className="min-w-0 border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-500">Details</h4>
          <dl className="divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <div className="py-2.5">
              <dt className="text-xs font-medium text-muted-500">Filed By</dt>
              <dd className="mt-0.5 break-words font-medium text-ink-900">{complaint.filedBy?.name || 'Unknown'}</dd>
            </div>
            <div className="py-2.5">
              <dt className="text-xs font-medium text-muted-500">Email</dt>
              <dd className="mt-0.5 break-all font-medium text-ink-700">{complaint.filedBy?.email || 'N/A'}</dd>
            </div>
            <div className="py-2.5">
              <dt className="text-xs font-medium text-muted-500">Department</dt>
              <dd className="mt-0.5 font-medium text-ink-700">{complaint.department?.name || 'N/A'}</dd>
            </div>
            <div className="py-2.5">
              <dt className="text-xs font-medium text-muted-500">Assigned To</dt>
              <dd className="mt-0.5 font-medium text-ink-700">{complaint.assignedTo?.name || 'Unassigned'}</dd>
            </div>
            <div className="py-2.5">
              <dt className="text-xs font-medium text-muted-500">Filed On</dt>
              <dd className="mt-0.5 font-medium text-ink-700">
                {new Date(complaint.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric', month: 'short', year: 'numeric'
                })}
              </dd>
            </div>
            <div className="pt-2.5">
              <dt className="text-xs font-medium text-muted-500">Last Updated</dt>
              <dd className="mt-0.5 font-medium text-ink-700">
                {new Date(complaint.updatedAt).toLocaleDateString('en-IN', {
                  day: 'numeric', month: 'short', year: 'numeric'
                })}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
};

export default ComplaintDetails;
