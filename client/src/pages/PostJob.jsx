import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  PlusCircle,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCompanyInitials, getCompanyTint } from '../utils/companyStyle';

const allBranches = ['CSE', 'CSE-DS', 'IT', 'ECE', 'EEE', 'ME', 'CE', 'AI-ML'];

const initialForm = {
  company: '',
  role: '',
  jobType: 'Full-Time',
  salary: '',
  location: '',
  minCgpa: '7.0',
  maxBacklogs: '0',
  allowedBranches: ['CSE', 'IT'],
  deadline: '',
  description: '',
};

function PostJob({ user, jobs, onCreateJob, onDeleteJob }) {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  if (!user || user.role !== 'admin') {
    return (
      <div className="glass-card rounded-2xl p-8 max-w-lg mx-auto text-center animate-fade-in-up">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-400/25 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto mb-3">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h1 className="font-heading text-xl font-bold text-ink">
          Placement Coordinator Access Only
        </h1>
        <p className="text-sm text-muted mt-2">
          Please register or sign in with a Placement Coordinator (Admin) account
          to post and manage campus drives.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/login"
            className="h-10 px-5 inline-flex items-center btn-primary text-sm font-semibold rounded-lg"
          >
            Go to Sign In
          </Link>
          <Link
            to="/jobs"
            className="h-10 px-5 inline-flex items-center btn-secondary text-sm font-semibold rounded-lg"
          >
            Browse Drives
          </Link>
        </div>
      </div>
    );
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  }

  function handleBranchToggle(branch) {
    setFormData((prev) => {
      const exists = prev.allowedBranches.includes(branch);
      const updatedBranches = exists
        ? prev.allowedBranches.filter((item) => item !== branch)
        : [...prev.allowedBranches, branch];
      return { ...prev, allowedBranches: updatedBranches };
    });
    setError('');
    setSuccess('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (
      !formData.company.trim() ||
      !formData.role.trim() ||
      !formData.salary.trim() ||
      !formData.location.trim()
    ) {
      setError('Company, role, salary, and location are required.');
      return;
    }

    if (formData.allowedBranches.length === 0) {
      setError('Select at least one allowed branch.');
      return;
    }

    setLoading(true);
    try {
      await onCreateJob({
        company: formData.company,
        role: formData.role,
        jobType: formData.jobType,
        salary: formData.salary,
        location: formData.location,
        minCgpa: Number(formData.minCgpa || 0),
        maxBacklogs: Number(formData.maxBacklogs || 0),
        allowedBranches: formData.allowedBranches,
        deadline: formData.deadline,
        description: formData.description,
      });

      setFormData(initialForm);
      setSuccess('New placement drive posted successfully.');
    } catch (err) {
      setError(err.message || 'Failed to post job.');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(jobId) {
    try {
      await onDeleteJob(jobId);
      setConfirmDeleteId(null);
    } catch (err) {
      setError(err.message || 'Failed to delete job.');
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 animate-fade-in-up">
      {/* Post Job Form */}
      <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-hairline">
          <div>
            <h1 className="font-heading text-2xl font-bold text-ink">
              Post a New Drive
            </h1>
            <p className="text-sm text-muted mt-1">
              Publish a new campus placement opening with eligibility rules.
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl icon-box-accent flex items-center justify-center shrink-0">
            <PlusCircle className="w-5 h-5" />
          </div>
        </div>

        {error && (
          <div className="mt-5 flex items-center gap-2.5 text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/25 rounded-xl px-4 py-3">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mt-5 flex items-center gap-2.5 text-sm badge-eligible rounded-xl px-4 py-3">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Role Details */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-ink">Role Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Company name
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Microsoft"
                  className="w-full h-11 glass-input rounded-lg px-3.5 text-[15px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Job role
                </label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="e.g. SDE Intern"
                  className="w-full h-11 glass-input rounded-lg px-3.5 text-[15px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Job type
                </label>
                <div className="relative">
                  <select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                    className="w-full h-11 glass-input appearance-none rounded-lg pl-3.5 pr-10 text-[15px] cursor-pointer"
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Internship">Internship</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Package / Stipend
                </label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="e.g. 12 LPA"
                  className="w-full h-11 glass-input font-mono-num rounded-lg px-3.5 text-[15px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Hyderabad"
                  className="w-full h-11 glass-input rounded-lg px-3.5 text-[15px]"
                />
              </div>
            </div>
          </div>

          {/* Eligibility Criteria */}
          <div className="space-y-4 pt-5 border-t border-hairline">
            <h2 className="text-sm font-semibold text-ink">
              Eligibility Criteria
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Minimum CGPA
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="minCgpa"
                  value={formData.minCgpa}
                  onChange={handleChange}
                  className="w-full h-11 glass-input font-mono-num rounded-lg px-3.5 text-[15px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Max backlogs
                </label>
                <input
                  type="number"
                  name="maxBacklogs"
                  value={formData.maxBacklogs}
                  onChange={handleChange}
                  className="w-full h-11 glass-input font-mono-num rounded-lg px-3.5 text-[15px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Application deadline
                </label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className="w-full h-11 glass-input font-mono-num rounded-lg px-3.5 text-[15px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Allowed branches
              </label>
              <div className="flex flex-wrap gap-2">
                {allBranches.map((branch) => {
                  const selected = formData.allowedBranches.includes(branch);
                  return (
                    <button
                      key={branch}
                      type="button"
                      onClick={() => handleBranchToggle(branch)}
                      className={`h-9 font-mono-num text-xs font-semibold px-3.5 rounded-lg border transition-all cursor-pointer ${
                        selected
                          ? 'bg-accent border-transparent shadow-xs'
                          : 'surface-control text-muted'
                      }`}
                    >
                      {branch}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="pt-5 border-t border-hairline">
            <label className="block text-sm font-medium text-ink mb-1.5">
              Role description
            </label>
            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Summarize responsibilities, tech stack, and selection rounds..."
              className="w-full glass-input rounded-lg px-3.5 py-2.5 text-[15px]"
            />
          </div>

          <div className="pt-5 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-muted">
              Drive will be visible to students immediately after publishing.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="h-11 px-6 btn-primary text-sm font-semibold rounded-lg cursor-pointer disabled:opacity-60 shrink-0"
            >
              {loading ? 'Publishing...' : 'Publish Drive'}
            </button>
          </div>
        </form>
      </div>

      {/* Active Posted Drives */}
      <div className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-7 h-fit">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-hairline">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              Posted Drives
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Manage active listings on PlacementHub.
            </p>
          </div>
          <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded-lg badge-accent">
            {jobs.length}
          </span>
        </div>

        <div className="mt-4 space-y-3">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="rounded-xl surface-control p-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center font-heading font-bold text-xs shrink-0 ${getCompanyTint(
                    job.company
                  )}`}
                >
                  {getCompanyInitials(job.company)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">
                    {job.company} — {job.role}
                  </p>
                  <p className="font-mono-num text-[11px] text-muted truncate">
                    {job.salary} • {job.location} • Min {job.minCgpa}
                  </p>
                </div>
              </div>

              {confirmDeleteId === job.id ? (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleDelete(job.id)}
                    className="h-8 px-3 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg cursor-pointer"
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="h-8 px-2.5 text-xs font-medium btn-secondary rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(job.id)}
                  aria-label={`Delete ${job.company} ${job.role}`}
                  className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-400/25 bg-rose-50/70 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 rounded-lg shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PostJob;
