import { useEffect, useState } from 'react';
import { LogIn, LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { getCompanyInitials } from '../utils/companyStyle';
import BrandMark from './BrandMark';

function Navbar({
  title,
  applicationCount,
  user,
  onLogout,
  theme,
  onToggleTheme,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function getDesktopLinkStyle({ isActive }) {
    if (isActive) {
      return 'px-3.5 py-1.5 rounded-lg nav-pill-active font-semibold transition-all';
    }
    return 'px-3.5 py-1.5 rounded-lg text-muted hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 font-medium transition-all';
  }

  function getMobileLinkStyle({ isActive }) {
    if (isActive) {
      return 'px-3 py-2 rounded-xl badge-accent font-semibold';
    }
    return 'px-3 py-2 rounded-xl text-ink hover:bg-black/5 dark:hover:bg-white/5 font-medium transition-colors';
  }

  const userInitials = user ? getCompanyInitials(user.name) : '';

  return (
    <header className="sticky top-0 z-40 pt-3">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className={`glass-nav rounded-2xl px-4 py-2.5 ${
            scrolled ? 'shadow-lg' : 'shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Left: Brand */}
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 shrink-0"
            >
              <BrandMark size={32} />
              <div className="leading-tight">
                <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-ink block">
                  {title}
                </span>
                <span className="hidden sm:block text-[11px] font-medium text-muted">
                  Student Placement Desk
                </span>
              </div>
            </Link>

            {/* Center: Recessed Pill Navigation */}
            <div className="hidden md:flex items-center gap-1 p-1 rounded-xl surface-track text-sm">
              <NavLink to="/" end className={getDesktopLinkStyle}>
                Overview
              </NavLink>
              <NavLink to="/jobs" className={getDesktopLinkStyle}>
                Drives
              </NavLink>
              <NavLink to="/profile" className={getDesktopLinkStyle}>
                Profile
              </NavLink>
              <NavLink to="/applications" className={getDesktopLinkStyle}>
                <span className="inline-flex items-center gap-1.5">
                  Applications
                  {applicationCount > 0 && (
                    <span className="font-mono-num text-[11px] px-1.5 py-0.5 rounded-full bg-accent font-semibold leading-none">
                      {applicationCount}
                    </span>
                  )}
                </span>
              </NavLink>
              {user && user.role === 'admin' && (
                <NavLink to="/post-job" className={getDesktopLinkStyle}>
                  Post Drive
                </NavLink>
              )}
            </div>

            {/* Right: Theme Toggle + User / Auth */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
                }
                title={
                  theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
                }
                className="w-9 h-9 rounded-xl surface-control flex items-center justify-center cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-[#E8DEC8]" />
                ) : (
                  <Moon className="w-4 h-4 text-[#4E6E58]" />
                )}
              </button>

              {user ? (
                <div className="hidden md:flex items-center gap-2">
                  <div className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl surface-control">
                    <span className="w-6 h-6 rounded-lg bg-accent text-[11px] font-semibold flex items-center justify-center">
                      {userInitials}
                    </span>
                    <span className="text-xs font-medium text-ink max-w-28 truncate">
                      {user.name}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded badge-accent">
                      {user.role}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-semibold rounded-lg btn-secondary cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden md:inline-flex items-center gap-1.5 h-9 px-4 text-sm font-semibold btn-primary rounded-lg"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Sign In
                </Link>
              )}

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                className="md:hidden w-9 h-9 rounded-xl surface-control flex items-center justify-center cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Drawer */}
          {mobileOpen && (
            <div className="md:hidden mt-3 pt-3 border-t border-hairline animate-modal-pop flex flex-col gap-1.5 text-sm">
              <NavLink
                to="/"
                end
                className={getMobileLinkStyle}
                onClick={() => setMobileOpen(false)}
              >
                Overview
              </NavLink>
              <NavLink
                to="/jobs"
                className={getMobileLinkStyle}
                onClick={() => setMobileOpen(false)}
              >
                Drives
              </NavLink>
              <NavLink
                to="/profile"
                className={getMobileLinkStyle}
                onClick={() => setMobileOpen(false)}
              >
                Profile
              </NavLink>
              <NavLink
                to="/applications"
                className={getMobileLinkStyle}
                onClick={() => setMobileOpen(false)}
              >
                <span className="inline-flex items-center justify-between w-full">
                  <span>Applications</span>
                  {applicationCount > 0 && (
                    <span className="font-mono-num text-[11px] px-2 py-0.5 rounded-full bg-accent font-semibold">
                      {applicationCount}
                    </span>
                  )}
                </span>
              </NavLink>
              {user && user.role === 'admin' && (
                <NavLink
                  to="/post-job"
                  className={getMobileLinkStyle}
                  onClick={() => setMobileOpen(false)}
                >
                  Post Drive
                </NavLink>
              )}

              <div className="pt-2.5 mt-1 border-t border-hairline flex items-center justify-between gap-3">
                {user ? (
                  <>
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-accent text-xs font-semibold flex items-center justify-center shrink-0">
                        {userInitials}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-ink truncate">
                          {user.name}
                        </p>
                        <p className="text-[11px] uppercase text-muted">
                          {user.role}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onLogout();
                        setMobileOpen(false);
                      }}
                      className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold rounded-lg btn-secondary cursor-pointer shrink-0"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="w-full h-10 inline-flex items-center justify-center gap-1.5 text-sm font-semibold btn-primary rounded-lg"
                  >
                    <LogIn className="w-4 h-4" />
                    Sign In / Register
                  </Link>
                )}
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
