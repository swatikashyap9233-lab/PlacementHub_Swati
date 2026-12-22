import { useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  MapPin,
  RotateCcw,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { checkEligibility } from '../utils/checkEligibility';
import {
  getCompanyInitials,
  getCompanyTint,
  getDeadlineInfo,
} from '../utils/companyStyle';

const jobTypes = ['All', 'Full-Time', 'Internship'];

function Jobs({
  jobs,
  profile,
  applications,
  savedJobIds = [],
  onToggleSaveJob,
  onApplyJob,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [sortBy, setSortBy] = useState('deadline');
  const [onlyEligible, setOnlyEligible] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applyMessage, setApplyMessage] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const isProfileComplete = Boolean(
    profile && profile.name.trim() && profile.cgpa !== ''
  );

  const locations = ['All', ...new Set(jobs.map((job) => job.location))];

  const filteredJobs = jobs
    .filter((job) => {
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        job.company.toLowerCase().includes(query) ||
        job.role.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query);

      const matchesType =
        jobTypeFilter === 'All' || job.jobType === jobTypeFilter;

      const matchesLocation =
        locationFilter === 'All' || job.location === locationFilter;

      const eligibility = checkEligibility(profile, job);
      const matchesEligibility = !onlyEligible || eligibility.isEligible;
      const matchesSaved = !onlySaved || savedJobIds.includes(job.id);

      return (
        matchesSearch &&
        matchesType &&
        matchesLocation &&
        matchesEligibility &&
        matchesSaved
      );
    })
    .sort((a, b) => {
      if (sortBy === 'cgpa-asc') {
        return a.minCgpa - b.minCgpa;
      }
      if (sortBy === 'cgpa-desc') {
        return b.minCgpa - a.minCgpa;
      }
      return (
        getDeadlineInfo(a.deadline).sortValue -
        getDeadlineInfo(b.deadline).sortValue
      );
    });

  const hasActiveFilters =
    Boolean(searchTerm) ||
    jobTypeFilter !== 'All' ||
    locationFilter !== 'All' ||
    onlyEligible ||
    onlySaved;

  function hasApplied(jobId) {
    return applications.some((app) => app.jobId === jobId);
  }

  function handleApply(job) {
    onApplyJob(job);
    setApplyMessage(`Application submitted for ${job.company} — ${job.role}.`);
  }

  function handleResetFilters() {
    setSearchTerm('');
    setJobTypeFilter('All');
    setLocationFilter('All');
    setOnlyEligible(false);
    setOnlySaved(false);
  }

  async function handleCopySummary(job) {
    const summary = `${job.company} — ${job.role} (${job.jobType})\nPackage: ${job.salary} | Location: ${job.location}\nMin CGPA: ${job.minCgpa} | Branches: ${job.allowedBranches.join(', ')}\nDeadline: ${job.deadline || 'Open'}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedId(job.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  }

  function renderEligibilityBadge(status) {
    if (status === 'eligible') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold badge-eligible px-2.5 py-0.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full eligible-dot" />
          Eligible
        </span>
      );
    }

    if (status === 'not_eligible') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25 px-2.5 py-0.5 rounded-full">
          <XCircle className="w-3 h-3" />
          Not Eligible
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25 px-2.5 py-0.5 rounded-full">
        <AlertCircle className="w-3 h-3" />
        Complete Profile
      </span>
    );
  }

  const selectedJobEligibility = selectedJob
    ? checkEligibility(profile, selectedJob)
    : null;

  return (
    <div className="animate-fade-in-up">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">
            Campus Drives
          </h1>
          <p className="text-sm text-muted mt-1">
            Search, filter, bookmark, check eligibility, and apply to openings.
          </p>
        </div>

        <span className="font-mono-num text-xs font-medium px-3 py-1.5 rounded-xl glass-card text-muted">
          Showing {filteredJobs.length} of {jobs.length} drives
        </span>
      </div>

      {applyMessage && (
        <div className="glass-card badge-eligible rounded-2xl p-4 mb-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <p>{applyMessage}</p>
          </div>
          <Link to="/applications" className="font-semibold underline">
            View My Applications
          </Link>
        </div>
      )}

      {!isProfileComplete && (
        <div className="glass-card border-amber-500/30 bg-amber-50/90 dark:bg-amber-500/12 rounded-2xl p-4 mb-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2.5 text-amber-900 dark:text-amber-200">
            <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0" />
            <p>
              Complete your student profile (name and CGPA) to automatically check
              eligibility and apply for drives.
            </p>
          </div>
          <Link
            to="/profile"
            className="font-semibold text-accent hover:underline shrink-0"
          >
            Go to Profile →
          </Link>
        </div>
      )}

      {/* Filter & Sort Bar */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 mb-6 space-y-3.5">
        <div className="grid gap-3 md:grid-cols-12 items-center">
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search company, role, location..."
              className="w-full h-11 glass-input rounded-lg pl-10 pr-3.5 text-[15px]"
            />
          </div>

          <div className="md:col-span-4 h-11 flex items-center gap-1 p-1 rounded-lg surface-track">
            {jobTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setJobTypeFilter(type)}
                className={`flex-1 h-full text-xs font-semibold px-2 rounded-md transition-all cursor-pointer ${
                  jobTypeFilter === type
                    ? 'nav-pill-active'
                    : 'text-muted hover:text-[var(--text-primary)]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="md:col-span-2 relative">
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full h-11 glass-input appearance-none rounded-lg pl-3.5 pr-9 text-sm cursor-pointer"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === 'All' ? 'All Locations' : loc}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="md:col-span-2 relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort drives"
              className="w-full h-11 glass-input appearance-none rounded-lg pl-3.5 pr-9 text-sm cursor-pointer"
            >
              <option value="deadline">Nearest Deadline</option>
              <option value="cgpa-asc">Lowest Min CGPA</option>
              <option value="cgpa-desc">Highest Min CGPA</option>
            </select>
            <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyEligible}
                onChange={(e) => setOnlyEligible(e.target.checked)}
                disabled={!isProfileComplete}
                className="rounded accent-checkbox disabled:opacity-50"
              />
              <span>Eligible only</span>
            </label>

            <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlySaved}
                onChange={(e) => setOnlySaved(e.target.checked)}
                className="rounded accent-amber-600"
              />
              <span>Saved ({savedJobIds.length})</span>
            </label>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center max-w-lg mx-auto">
          <div className="w-11 h-11 rounded-2xl icon-box-accent flex items-center justify-center mx-auto mb-3">
            <Briefcase className="w-5 h-5" />
          </div>
          <h3 className="font-heading font-bold text-base text-ink">
            No matching drives found
          </h3>
          <p className="text-sm text-muted mt-1">
            Try clearing your search or widening your filter selections.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 h-10 px-5 inline-flex items-center gap-1.5 text-sm font-semibold btn-primary rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 perspective-stage">
          {filteredJobs.map((job) => {
            const eligibility = checkEligibility(profile, job);
            const applied = hasApplied(job.id);
            const isSaved = savedJobIds.includes(job.id);
            const deadlineInfo = getDeadlineInfo(job.deadline);

            return (
              <div
                key={job.id}
                className="glass-card glass-card-3d rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center font-heading font-bold text-sm shrink-0 ${getCompanyTint(
                          job.company
                        )}`}
                      >
                        {getCompanyInitials(job.company)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-accent truncate">
                          {job.company}
                        </p>
                        <p className="text-[11px] text-muted">{job.jobType}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {onToggleSaveJob && (
                        <button
                          type="button"
                          onClick={() => onToggleSaveJob(job.id)}
                          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark job'}
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                            isSaved
                              ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-400/30'
                              : 'surface-control text-muted'
                          }`}
                        >
                          <Bookmark
                            className="w-3.5 h-3.5"
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      )}
                      {renderEligibilityBadge(eligibility.status)}
                    </div>
                  </div>

                  <h3 className="font-heading text-lg font-bold mt-3 text-ink">
                    {job.role}
                  </h3>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
                    <span className="font-mono-num font-semibold text-sm text-ink">
                      {job.salary}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                    <span
                      className={`font-mono-num inline-flex items-center gap-1 ${
                        deadlineInfo.urgent
                          ? 'text-amber-700 dark:text-amber-300 font-semibold'
                          : 'text-muted'
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      {deadlineInfo.label}
                    </span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-hairline space-y-1.5 text-xs text-muted">
                    <p className="font-mono-num">
                      Min CGPA: <strong className="text-ink">{job.minCgpa}</strong>{' '}
                      • Max Backlogs:{' '}
                      <strong className="text-ink">{job.maxBacklogs}</strong>
                    </p>
                    <p className="truncate">
                      Branches: {job.allowedBranches.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(job)}
                    className="flex-1 h-10 btn-secondary text-sm font-medium rounded-lg cursor-pointer"
                  >
                    Details
                  </button>

                  {applied ? (
                    <button
                      type="button"
                      disabled
                      className="flex-1 h-10 inline-flex items-center justify-center gap-1.5 badge-eligible text-sm font-semibold rounded-lg cursor-default"
                    >
                      <Check className="w-4 h-4" />
                      Applied
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleApply(job)}
                      disabled={!eligibility.isEligible}
                      className={`flex-1 h-10 text-sm font-semibold rounded-lg transition-all ${
                        eligibility.isEligible
                          ? 'btn-primary cursor-pointer'
                          : 'btn-disabled'
                      }`}
                    >
                      Apply Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Details Modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="glass-card surface-modal animate-modal-pop rounded-2xl max-w-lg w-full p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center font-heading font-bold text-base ${getCompanyTint(
                    selectedJob.company
                  )}`}
                >
                  {getCompanyInitials(selectedJob.company)}
                </div>
                <div>
                  <p className="text-xs font-semibold text-accent">
                    {selectedJob.company} • {selectedJob.jobType}
                  </p>
                  <h3 className="font-heading text-xl font-bold text-ink">
                    {selectedJob.role}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCopySummary(selectedJob)}
                  className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg btn-secondary cursor-pointer"
                >
                  {copiedId === selectedJob.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Share
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-lg btn-secondary flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {selectedJob.description && (
              <p className="text-sm text-muted mt-4 leading-relaxed">
                {selectedJob.description}
              </p>
            )}

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs border-t border-hairline pt-4">
              <div className="p-2.5 rounded-xl surface-soft">
                <span className="text-muted block">Package / Stipend</span>
                <span className="font-mono-num font-semibold text-sm text-ink mt-0.5 block">
                  {selectedJob.salary}
                </span>
              </div>

              <div className="p-2.5 rounded-xl surface-soft">
                <span className="text-muted block">Location</span>
                <span className="font-semibold text-sm text-ink mt-0.5 block">
                  {selectedJob.location}
                </span>
              </div>

              <div className="p-2.5 rounded-xl surface-soft">
                <span className="text-muted block">Min CGPA &amp; Backlogs</span>
                <span className="font-mono-num font-semibold text-sm text-ink mt-0.5 block">
                  {selectedJob.minCgpa} CGPA • Max {selectedJob.maxBacklogs}
                </span>
              </div>

              <div className="p-2.5 rounded-xl surface-soft">
                <span className="text-muted block">Apply Before</span>
                <span className="font-mono-num font-semibold text-sm text-ink mt-0.5 inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-muted" />
                  {selectedJob.deadline || 'Open'}
                </span>
              </div>
            </div>

            <div className="mt-3">
              <span className="text-xs font-medium text-muted">
                Allowed Branches
              </span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {selectedJob.allowedBranches.map((branch) => (
                  <span
                    key={branch}
                    className="font-mono-num text-xs font-medium px-2.5 py-0.5 rounded-md badge-accent"
                  >
                    {branch}
                  </span>
                ))}
              </div>
            </div>

            {selectedJobEligibility && (
              <div className="mt-4 border-t border-hairline pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Eligibility Check
                </p>

                {selectedJobEligibility.status === 'eligible' && (
                  <div className="text-sm badge-eligible rounded-xl px-3.5 py-2.5 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>You meet all eligibility criteria for this drive.</span>
                  </div>
                )}

                {selectedJobEligibility.status === 'not_eligible' && (
                  <div className="text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/25 rounded-xl px-3.5 py-2.5">
                    <p className="font-semibold mb-1">You are not eligible:</p>
                    <ul className="list-disc pl-5 space-y-1 text-xs">
                      {selectedJobEligibility.reasons.map((reason, index) => (
                        <li key={index}>{reason}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedJobEligibility.status === 'incomplete' && (
                  <div className="text-sm text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-400/25 rounded-xl px-3.5 py-2.5">
                    {selectedJobEligibility.reasons[0]}{' '}
                    <Link
                      to="/profile"
                      onClick={() => setSelectedJob(null)}
                      className="text-accent font-semibold hover:underline"
                    >
                      Update Profile →
                    </Link>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="h-10 px-5 btn-secondary text-sm font-medium rounded-lg cursor-pointer"
              >
                Close
              </button>

              {hasApplied(selectedJob.id) ? (
                <button
                  type="button"
                  disabled
                  className="h-10 px-5 inline-flex items-center gap-1.5 badge-eligible text-sm font-semibold rounded-lg"
                >
                  <Check className="w-4 h-4" />
                  Already Applied
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    handleApply(selectedJob);
                    setSelectedJob(null);
                  }}
                  disabled={!selectedJobEligibility?.isEligible}
                  className={`h-10 px-5 text-sm font-semibold rounded-lg ${
                    selectedJobEligibility?.isEligible
                      ? 'btn-primary cursor-pointer'
                      : 'btn-disabled'
                  }`}
                >
                  Apply Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Jobs;
