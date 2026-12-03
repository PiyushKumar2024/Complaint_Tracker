import { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { dark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `border-b border-slate-100 py-3 font-medium no-underline md:border-0 md:py-0 dark:border-slate-800 ${
      isActive ? 'text-brand-600 font-semibold dark:text-sky-400' : 'text-ink-700 hover:text-brand-600 dark:hover:text-sky-400'
    }`;

  return (
    <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-slate-200 bg-white px-4 py-3 md:px-8 dark:border-slate-800 dark:bg-slate-900">
      <Link className="text-xl font-bold text-ink-900 no-underline sm:text-2xl" to="/">
        Complaint Tracker
      </Link>

      <div className="flex items-center gap-2 md:order-last">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
        >
          {dark ? '☀ Light' : '☾ Dark'}
        </button>
        <button
          type="button"
          className="grid size-10 place-content-center gap-1 rounded-lg border border-slate-200 bg-white md:hidden dark:border-slate-700 dark:bg-slate-800"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="h-0.5 w-5 rounded bg-ink-700" />
          <span className="h-0.5 w-5 rounded bg-ink-700" />
          <span className="h-0.5 w-5 rounded bg-ink-700" />
        </button>
      </div>

      <div
        className={`${menuOpen ? 'flex' : 'hidden'} order-3 w-full flex-col items-stretch gap-0 md:order-none md:flex md:w-auto md:flex-row md:items-center md:gap-6`}
        id="primary-navigation"
      >
        {user ? (
          <>
            <span className="border-b border-slate-100 py-3 text-sm font-semibold text-muted-500 md:border-0 md:py-0 dark:border-slate-800">
              {user.name}
            </span>
            {user.role === 'admin' && <NavLink className={navLinkClass} to="/admin">Dashboard</NavLink>}
            {user.role === 'admin' && <NavLink className={navLinkClass} to="/admin/complaints">Complaints</NavLink>}
            {user.role === 'admin' && <NavLink className={navLinkClass} to="/admin/users">Users</NavLink>}
            {user.role === 'staff' && <NavLink className={navLinkClass} to="/staff">Assigned Tasks</NavLink>}
            {(user.role === 'student' || user.role === 'faculty') && <NavLink className={navLinkClass} to="/dashboard">My Complaints</NavLink>}
            <NavLink className={navLinkClass} to="/file-complaint">File Complaint</NavLink>
            <NavLink className={navLinkClass} to="/settings">Settings</NavLink>
            <button onClick={handleLogout} className="mt-2 self-start rounded-lg bg-red-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-red-700 md:mt-0 md:self-auto">
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink className={navLinkClass} to="/login">Login</NavLink>
            <NavLink className={navLinkClass} to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
