import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  MapPin,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { checkEligibility } from '../utils/checkEligibility';
import {
  getCompanyInitials,
  getCompanyTint,
  getDeadlineInfo,
  getReadinessChecklist,
} from '../utils/companyStyle';

function Home({
  jobs = [],
  profile,
  applications = [],
  savedJobIds = [],
  onToggleSaveJob,
}) {
  const [deckIndex, setDeckIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 2, ry: -4 });

  const isProfileComplete = Boolean(
    profile && profile.name && profile.name.trim() && profile.cgpa !== ''
  );

  const eligibleJobs = jobs.filter(
    (job) => checkEligibility(profile, job).isEligible
  );

  const checklist = getReadinessChecklist(profile, applications);
  const completedSteps = checklist.filter((item) => item.done).length;
  const readinessPercent = Math.round(
    (completedSteps / checklist.length) * 100
  );

  const safeIndex = jobs.length > 0 ? deckIndex % jobs.length : 0;
  const activeDrive = jobs[safeIndex] || null;
  const activeEligibility = activeDrive
    ? checkEligibility(profile, activeDrive)
    : null;
  const activeDeadline = activeDrive
    ? getDeadlineInfo(activeDrive.deadline)
    : null;

  const upcomingDrives = [...jobs]
    .sort(
      (a, b) =>
        getDeadlineInfo(a.deadline).sortValue -
        getDeadlineInfo(b.deadline).sortValue
    )
    .slice(0, 3);

  function handleDeckMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 8).toFixed(2)),
      ry: Number((x * 10).toFixed(2)),
    });
  }

  function handleDeckMouseLeave() {
    setTilt({ rx: 2, ry: -4 });
  }

  function handlePrevDrive() {
    if (jobs.length === 0) return;
    setDeckIndex((prev) => (prev - 1 + jobs.length) % jobs.length);
  }

  function handleNextDrive() {
    if (jobs.length === 0) return;
    setDeckIndex((prev) => (prev + 1) % jobs.length);
  }

  return (
    <div className="space-y-10 animate-fade-in-up">
      {/* Editorial Top Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-hairline">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-accent">
            Placement Season 2025–26
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-ink leading-[1.08]">
            {profile?.name?.trim()
              ? `Welcome back, ${profile.name.trim().split(' ')[0]}.`
              : 'Student Placement Desk.'}
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Review open campus drives, verify your CGPA and branch eligibility,
            and keep every application organized in one workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/jobs"
            className="h-11 px-6 inline-flex items-center gap-2 btn-primary text-sm font-semibold rounded-lg"
          >
            Explore Drives
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/profile"
            className="h-11 px-5 inline-flex items-center gap-2 btn-secondary text-sm font-semibold rounded-lg"
          >
            Edit Profile
          </Link>
        </div>
      </section>

      {/* Compact Live Metrics Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="glass-card rounded-2xl p-4">
          <span className="text-xs font-medium text-muted">Open Drives</span>
          <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-ink mt-1.5">
            {jobs.length}
          </p>
          <span className="text-[11px] text-muted">Active listings</span>
        </div>

        <div className="glass-card rounded-2xl p-4">
          <span className="text-xs font-medium text-muted">
            Eligible for You
          </span>
          <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-accent mt-1.5">
            {isProfileComplete ? eligibleJobs.length : '--'}
          </p>
          <span className="text-[11px] text-muted">
            {isProfileComplete ? 'Verified criteria' : 'Add CGPA to check'}
          </span>
        </div>

        <div className="glass-card rounded-2xl p-4">
          <span className="text-xs font-medium text-muted">Bookmarked</span>
          <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-amber-700 dark:text-amber-300 mt-1.5">
            {savedJobIds.length}
          </p>
          <span className="text-[11px] text-muted">Saved for later</span>
        </div>

        <div className="glass-card rounded-2xl p-4">
          <span className="text-xs font-medium text-muted">Applications</span>
          <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-ink mt-1.5">
            {applications.length}
          </p>
          <span className="text-[11px] text-muted">Submitted drives</span>
        </div>
      </section>

      {/* Main 2-Column Workspace: 3D Interactive Drive Deck + Readiness Checklist */}
      <section className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: 3D Stacked Interactive Drive Card */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-ink">
              Drive Spotlight
            </h2>
            {jobs.length > 1 && (
              <div className="flex items-center gap-1.5">
                <span className="font-mono-num text-xs text-muted mr-1">
                  {safeIndex + 1} / {jobs.length}
                </span>
                <button
                  type="button"
                  onClick={handlePrevDrive}
                  aria-label="Previous drive"
                  className="w-8 h-8 rounded-lg btn-secondary flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextDrive}
                  aria-label="Next drive"
                  className="w-8 h-8 rounded-lg btn-secondary flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {activeDrive && (
            <div
              className="perspective-stage py-2 pr-4 pb-5"
              onMouseMove={handleDeckMouseMove}
              onMouseLeave={handleDeckMouseLeave}
            >
              <div
                className="tilt-deck stacked-sheet glass-card rounded-2xl p-6"
                style={{
                  '--rx': `${tilt.rx}deg`,
                  '--ry': `${tilt.ry}deg`,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center font-heading font-bold text-base ${getCompanyTint(
                        activeDrive.company
                      )}`}
                    >
                      {getCompanyInitials(activeDrive.company)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-accent">
                          {activeDrive.company}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded surface-soft text-muted">
                          {activeDrive.jobType}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-ink mt-0.5">
                        {activeDrive.role}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {onToggleSaveJob && (
                      <button
                        type="button"
                        onClick={() => onToggleSaveJob(activeDrive.id)}
                        aria-label="Bookmark drive"
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                          savedJobIds.includes(activeDrive.id)
                            ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-400/30'
                            : 'surface-control text-muted'
                        }`}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={
                            savedJobIds.includes(activeDrive.id)
                              ? 'currentColor'
                              : 'none'
                          }
                        />
                      </button>
                    )}
                    {activeEligibility?.status === 'eligible' ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full badge-eligible">
                        <span className="w-1.5 h-1.5 rounded-full eligible-dot" />
                        Eligible
                      </span>
                    ) : activeEligibility?.status === 'not_eligible' ? (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25">
                        Not Eligible
                      </span>
                    ) : (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25">
                        Complete Profile
                      </span>
                    )}
                  </div>
                </div>

                {activeDrive.description && (
                  <p className="text-sm text-muted mt-4 leading-relaxed">
                    {activeDrive.description}
                  </p>
                )}

                <div className="mt-5 grid grid-cols-3 gap-3 pt-4 border-t border-hairline text-xs">
                  <div>
                    <span className="text-muted block">Compensation</span>
                    <span className="font-mono-num font-semibold text-sm text-ink mt-0.5 block">
                      {activeDrive.salary}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted block">Min CGPA</span>
                    <span className="font-mono-num font-semibold text-sm text-ink mt-0.5 block">
                      {activeDrive.minCgpa} • Max {activeDrive.maxBacklogs} BL
                    </span>
                  </div>
                  <div>
                    <span className="text-muted block">Deadline</span>
                    <span
                      className={`font-mono-num font-semibold text-sm mt-0.5 block ${
                        activeDeadline?.urgent
                          ? 'text-amber-700 dark:text-amber-300'
                          : 'text-ink'
                      }`}
                    >
                      {activeDeadline?.label}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {activeDrive.allowedBranches.map((b) => (
                      <span
                        key={b}
                        className="font-mono-num text-[11px] px-2 py-0.5 rounded surface-soft text-muted"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/jobs"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                  >
                    Open in Drives
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Actionable Readiness Checklist */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-ink">
              Readiness Checklist
            </h2>
            <span className="font-mono-num text-xs font-semibold text-accent">
              {completedSteps}/{checklist.length} ready
            </span>
          </div>

          <div className="glass-card rounded-2xl p-5 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-muted">Placement Readiness</span>
                <span className="font-mono-num font-semibold text-ink">
                  {readinessPercent}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full surface-soft overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent-bar transition-all duration-500"
                  style={{ width: `${readinessPercent}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              {checklist.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-sm transition-colors ${
                    item.done ? 'badge-eligible' : 'surface-control'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    {item.done ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-muted shrink-0" />
                    )}
                    <span
                      className={
                        item.done ? 'line-through opacity-80' : 'font-medium'
                      }
                    >
                      {item.label}
                    </span>
                  </span>
                  {!item.done && (
                    <ArrowRight className="w-3.5 h-3.5 text-muted shrink-0" />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Deadlines Strip */}
      {upcomingDrives.length > 0 && (
        <section>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-heading text-lg font-bold text-ink">
                Nearest Deadlines
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Drives closing soonest across active listings.
              </p>
            </div>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
            >
              All {jobs.length} drives
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {upcomingDrives.map((job) => {
              const deadlineInfo = getDeadlineInfo(job.deadline);
              const eligibility = checkEligibility(profile, job);
              const isSaved = savedJobIds.includes(job.id);

              return (
                <div
                  key={job.id}
                  className="glass-card glass-card-3d rounded-2xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center font-heading font-bold text-xs shrink-0 ${getCompanyTint(
                            job.company
                          )}`}
                        >
                          {getCompanyInitials(job.company)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-accent truncate">
                            {job.company}
                          </p>
                          <h3 className="font-heading font-bold text-sm text-ink truncate">
                            {job.role}
                          </h3>
                        </div>
                      </div>

                      {onToggleSaveJob && (
                        <button
                          type="button"
                          onClick={() => onToggleSaveJob(job.id)}
                          aria-label="Bookmark job"
                          className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                            isSaved
                              ? 'text-amber-600 dark:text-amber-300'
                              : 'text-muted hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <Bookmark
                            className="w-4 h-4"
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="font-mono-num font-semibold text-ink">
                        {job.salary}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-hairline flex items-center justify-between text-xs">
                    <span
                      className={`font-mono-num inline-flex items-center gap-1 font-medium ${
                        deadlineInfo.urgent
                          ? 'text-amber-700 dark:text-amber-300'
                          : 'text-muted'
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      {deadlineInfo.label}
                    </span>

                    <Link
                      to="/jobs"
                      className="font-semibold text-accent hover:underline"
                    >
                      {eligibility.isEligible ? 'Eligible →' : 'View Drive →'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
