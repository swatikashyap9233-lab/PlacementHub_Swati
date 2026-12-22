import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';

function Footer({ user }) {
  function handleScrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="mt-auto surface-footer backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top 3-Column Section */}
        <div className="grid gap-8 md:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark size={30} />
              <span className="font-heading text-lg font-bold tracking-tight text-ink">
                PlacementHub
              </span>
            </Link>
            <p className="text-sm text-muted max-w-sm leading-relaxed">
              A clean college placement portal for managing profiles, checking
              drive eligibility, and tracking applications.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-ink">
              <li>
                <Link to="/" className="hover-text-accent transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="hover-text-accent transition-colors">
                  Drives
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="hover-text-accent transition-colors"
                >
                  Profile
                </Link>
              </li>
              <li>
                <Link
                  to="/applications"
                  className="hover-text-accent transition-colors"
                >
                  Applications
                </Link>
              </li>
              {user && user.role === 'admin' && (
                <li>
                  <Link
                    to="/post-job"
                    className="hover-text-accent transition-colors"
                  >
                    Post Drive
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Portal Info */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Portal Info
            </h3>
            <div className="text-sm text-muted space-y-1.5">
              <p className="font-mono-num text-xs text-ink">
                Academic Session 2025–26
              </p>
              {user ? (
                <p className="text-xs">
                  Signed in as{' '}
                  <span className="font-semibold text-ink">{user.name}</span> (
                  {user.role})
                </p>
              ) : (
                <p className="text-xs">
                  Account access:{' '}
                  <Link
                    to="/login"
                    className="font-semibold text-accent hover:underline"
                  >
                    Sign In / Register
                  </Link>
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleScrollTop}
              className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-semibold rounded-lg btn-secondary cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Back to top
            </button>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-5 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted text-center sm:text-left">
          <p>© 2026 PlacementHub. All rights reserved.</p>
          <p>Designed &amp; built by Swati</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
