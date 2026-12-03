import { Link } from 'react-router-dom';

const FEATURES = [
  {
    tag: '01 / Intake',
    title: 'File in minutes',
    description: 'Send your concern to the right department with a clear description, location, and supporting files.',
  },
  {
    tag: '02 / Visibility',
    title: 'Follow every update',
    description: 'See the current status and a timestamped history of actions taken on your complaint.',
  },
  {
    tag: '03 / Accountability',
    title: 'Accountable resolution',
    description: 'Complaints are routed to the responsible team and tracked through a clear resolution workflow.',
  },
];

const STEPS = [
  ['01', 'Create an account', 'Register securely to keep your complaint history together.'],
  ['02', 'Tell us what happened', 'Choose a department and category, add the location, and attach evidence.'],
  ['03', 'Track progress', 'Return to your dashboard to follow status changes through resolution.'],
];

const LandingPage = () => (
  <div>
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16">
      <div>
        <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand-600">A clearer path to resolution</span>
        <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
          Your concerns deserve to be <span className="text-brand-600">heard and resolved.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-500">
          Submit community complaints to the right department and follow progress
          with transparent status updates from filing to resolution.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/register" className="rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white no-underline transition hover:bg-brand-600">
            File a complaint
          </Link>
          <Link to="/login" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-ink-700 no-underline transition hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-900 dark:hover:text-sky-400">
            Sign in
          </Link>
        </div>
        <div className="mt-7 flex items-center gap-2 text-sm text-muted-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Every submission includes a trackable status and timeline.
        </div>
      </div>

      <div className="border-l-2 border-brand-500 bg-white/80 p-6 sm:p-8 dark:bg-slate-900" aria-label="Complaint progress example">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <span className="text-xs font-bold tracking-wider text-muted-500">SAMPLE TICKET · #CT-1042</span>
          <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">In Progress</span>
        </div>
        <h2 className="mt-5 text-xl font-bold text-ink-900">Streetlight repair request</h2>
        <p className="mt-1 text-sm text-muted-500">Public Works · Street Lights</p>
        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <span className="block h-full w-2/3 rounded-full bg-brand-500" />
        </div>
        <div className="mt-3 flex justify-between text-xs font-medium text-muted-500">
          <span className="text-emerald-700 dark:text-emerald-400">Submitted</span>
          <span className="text-brand-700 dark:text-sky-400">In Progress</span>
          <span>Resolved</span>
        </div>
        <ul className="mt-6 space-y-2 border-t border-slate-200 pt-4 text-sm text-muted-500 dark:border-slate-800">
          <li className="flex justify-between gap-2">
            <span className="text-ink-700">Field team assigned</span>
            <span>Today, 10:42 AM</span>
          </li>
          <li className="flex justify-between gap-2">
            <span className="text-ink-700">Complaint registered</span>
            <span>Yesterday, 4:15 PM</span>
          </li>
        </ul>
      </div>
    </section>

    <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" aria-label="Platform highlights">
      <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-slate-800">
        <div className="px-6 py-7 text-center">
          <strong className="block text-2xl font-bold text-ink-900">6</strong>
          <span className="text-sm text-muted-500">Service departments</span>
        </div>
        <div className="px-6 py-7 text-center">
          <strong className="block text-2xl font-bold text-ink-900">4 steps</strong>
          <span className="text-sm text-muted-500">Clear resolution workflow</span>
        </div>
        <div className="px-6 py-7 text-center">
          <strong className="block text-2xl font-bold text-ink-900">Anytime</strong>
          <span className="text-sm text-muted-500">Check your complaint status</span>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-12 max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Built for transparency</span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">A better way to get things moving</h2>
        <p className="mt-3 leading-relaxed text-muted-500">One place to file an issue, understand where it belongs, and see what happens next.</p>
      </div>
      <div className="grid gap-10 border-t border-slate-200 pt-10 md:grid-cols-3 dark:border-slate-800">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600">{feature.tag}</span>
            <h3 className="text-lg font-bold text-ink-900">{feature.title}</h3>
            <p className="leading-relaxed text-muted-500">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="border-y border-slate-200 bg-white px-5 py-16 sm:px-8 sm:py-20 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Simple by design</span>
          <h2 className="mt-3 text-3xl font-bold text-ink-900 sm:text-4xl">From concern to action</h2>
        </div>
        <ol className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {STEPS.map(([number, title, description]) => (
            <li className="grid gap-3 py-6 md:grid-cols-[100px_240px_1fr] md:items-baseline" key={number}>
              <span className="text-sm font-bold tracking-widest text-brand-600">STEP {number}</span>
              <h3 className="text-lg font-bold text-ink-900">{title}</h3>
              <p className="leading-relaxed text-muted-500">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Make your voice count</span>
        <h2 className="mt-2 text-2xl font-bold text-ink-900 sm:text-3xl">Start tracking what matters to you.</h2>
        <p className="mt-2 text-muted-500">Register to file a complaint and stay informed as it moves forward.</p>
      </div>
      <Link to="/register" className="shrink-0 rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white no-underline hover:bg-brand-600">
        Get started <span aria-hidden="true">→</span>
      </Link>
    </section>
  </div>
);

export default LandingPage;
