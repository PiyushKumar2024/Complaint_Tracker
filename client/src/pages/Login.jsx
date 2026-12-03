import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const DEMO_ACCOUNTS = [
  ['Student', 'citizen@tracker.com', 'user123'],
  ['Staff', 'pwd.staff@tracker.com', 'staff123'],
  ['Admin', 'admin@tracker.com', 'admin123'],
];

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email.trim(), password);
      const dashboard = data.user.role === 'admin'
        ? '/admin'
        : data.user.role === 'staff'
          ? '/staff'
          : '/dashboard';
      showToast('You are now signed in.');
      navigate(dashboard, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[1fr_420px] lg:items-center lg:py-20">
      <div className="hidden space-y-4 border-l-2 border-brand-500 pl-6 lg:block">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Complaint Tracker</span>
        <h2 className="text-3xl font-bold leading-snug text-ink-900">Transparent grievance resolution across departments.</h2>
        <p className="text-muted-500">Sign in to file issues, review official responses, and track every status transition in real time.</p>
      </div>

      <div className="w-full border-t-2 border-ink-900 bg-white p-6 sm:p-8 dark:border-brand-500 dark:bg-slate-900">
        <h2 className="text-2xl font-bold text-ink-900">Welcome Back</h2>
        <p className="mt-1 text-muted-500">Login to your account to continue</p>

        {error && <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300" role="alert">{error}</div>}

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-ink-700" htmlFor="login-email">Email Address</label>
            <input
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-ink-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800"
              id="login-email"
              type="email"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-ink-700" htmlFor="login-password">Password</label>
            <input
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-ink-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800"
              id="login-password"
              type="password"
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-brand-500 px-5 py-3 font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="block text-xs font-medium text-muted-500">Quick fill demo account:</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {DEMO_ACCOUNTS.map(([label, demoEmail, demoPass]) => (
              <button
                key={label}
                type="button"
                onClick={() => { setEmail(demoEmail); setPassword(demoPass); setError(''); }}
                className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-ink-700 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-5 border-t border-slate-100 pt-4 text-sm text-muted-500 dark:border-slate-800">
          Don&apos;t have an account? <Link className="font-semibold text-brand-600 no-underline hover:underline dark:text-sky-400" to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
