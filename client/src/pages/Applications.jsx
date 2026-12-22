import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ClipboardList,
  MapPin,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCompanyInitials, getCompanyTint } from '../utils/companyStyle';

function Applications({ applications, onWithdraw }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [confirmId, setConfirmId] = useState(null);

  const shortlistedCount = applications.filter(
    (app) => app.status === 'Shortlisted'
  ).length;
  const rejectedCount = applications.filter(
    (app) => app.status === 'Rejected'
  ).length;

  const filteredApplications = applications.filter((app) => {
    if (statusFilter === 'All') {
      return true;
    }
    return app.status === statusFilter;
  });

  function renderStatusBadge(status) {
    if (status === 'Shortlisted') {
      return (
        <span className="text-[11px] font-semibold badge-eligible px-2.5 py-0.5 rounded-full">
          Shortlisted
        </span>
      );
    }

    if (status === 'Rejected') {
      return (
        <span className="text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25 px-2.5 py-0.5 rounded-full">
          Rejected
        </span>
      );
    }

    return (
      <span className="text-[11px] font-semibold badge-accent px-2.5 py-0.5 rounded-full">
        {status}
      </span>
    );
  }

  return (
    <div className="animate-fade-in-up">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">
            My Applications
          </h1>
          <p className="text-sm text-muted mt-1">
            Track the placement drives you have applied for.
          </p>
        </div>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 glass-input appearance-none rounded-lg pl-3.5 pr-9 text-sm cursor-pointer"
          >
            <option value="All">All Status</option>
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Rejected">Rejected</option>
          </select>
          <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Compact Summary Bar */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-6">
        <div className="glass-card rounded-2xl p-3 sm:p-4 min-w-0">
          <span className="text-[11px] sm:text-xs text-muted block truncate">
            Total Applied
          </span>
          <span className="font-mono-num text-xl sm:text-2xl font-bold text-ink mt-1 block">
            {applications.length}
          </span>
        </div>

        <div className="glass-card rounded-2xl p-3 sm:p-4 min-w-0">
          <span className="text-[11px] sm:text-xs text-muted block truncate">
            Shortlisted
          </span>
          <span className="font-mono-num text-xl sm:text-2xl font-bold text-accent mt-1 block">
            {shortlistedCount}
          </span>
        </div>

        <div className="glass-card rounded-2xl p-3 sm:p-4 min-w-0">
          <span className="text-[11px] sm:text-xs text-muted block truncate">
            Rejected
          </span>
          <span className="font-mono-num text-xl sm:text-2xl font-bold text-rose-700 dark:text-rose-400 mt-1 block">
            {rejectedCount}
          </span>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-2xl icon-box-accent flex items-center justify-center mx-auto mb-3">
            <ClipboardList className="w-6 h-6" />
          </div>
          <h2 className="font-heading text-lg font-bold text-ink">
            No applications yet
          </h2>
          <p className="text-sm text-muted mt-1">
            Browse available placement drives and apply to roles you are eligible for.
          </p>
          <Link
            to="/jobs"
            className="h-11 px-6 inline-flex items-center gap-2 mt-5 btn-primary text-sm font-semibold rounded-lg"
          >
            Browse Drives
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : filteredApplications.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center">
          <p className="text-sm text-muted">
            No applications with status &quot;{statusFilter}&quot;.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredApplications.map((app) => (
            <div
              key={app.id}
              className="glass-card glass-card-3d rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center font-heading font-bold text-sm shrink-0 ${getCompanyTint(
                    app.company
                  )}`}
                >
                  {getCompanyInitials(app.company)}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <p className="text-xs font-semibold text-accent">
                      {app.company}
                    </p>
                    {renderStatusBadge(app.status)}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-ink mt-0.5">
                    {app.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted mt-1">
                    <span className="font-mono-num font-semibold text-ink">
                      {app.salary}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {app.location}
                    </span>
                    <span className="font-mono-num inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {app.appliedAt}
                    </span>
                  </div>
                </div>
              </div>

              {confirmId === app.id ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onWithdraw(app.id);
                      setConfirmId(null);
                    }}
                    className="h-9 px-3.5 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg cursor-pointer"
                  >
                    Confirm Withdraw
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmId(null)}
                    className="h-9 px-3 text-xs font-medium btn-secondary rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmId(app.id)}
                  className="h-10 px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-400/25 bg-rose-50/70 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Withdraw
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Applications;
