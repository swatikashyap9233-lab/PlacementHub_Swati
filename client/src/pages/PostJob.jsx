import { useState } from 'react';
import { Link } from 'react-router-dom';

const allBranches = ['CSE', 'IT', 'ECE', 'EEE', 'ME', 'CE'];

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

  if (!user || user.role !== 'admin') {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-lg mx-auto text-center">
        <h2 className="text-xl font-bold text-gray-900">
          Placement Coordinator Access Only
        </h2>
        <p className="text-sm text-gray-600 mt-2">
          Please register or login with a Placement Coordinator (Admin) account
          to post and manage campus drives.
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <Link
            to="/login"
            className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Go to Login
          </Link>
          <Link
            to="/jobs"
            className="bg-gray-100 text-gray-800 text-sm font-medium px-4 py-2 rounded-md hover:bg-gray-200"
          >
            Browse Jobs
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
    } catch (err) {
      setError(err.message || 'Failed to delete job.');
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900">Post a New Job</h2>
        <p className="text-sm text-gray-600 mt-1">
          Add a new campus placement drive for students.
        </p>

        {error && (
          <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        {success && (
          <p className="mt-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-3 py-2">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Microsoft"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Role
              </label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g. SDE Intern"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Type
              </label>
              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Package / Stipend
              </label>
              <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="e.g. 12 LPA"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Hyderabad"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Min CGPA
              </label>
              <input
                type="number"
                step="0.1"
                name="minCgpa"
                value={formData.minCgpa}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Backlogs
              </label>
              <input
                type="number"
                name="maxBacklogs"
                value={formData.maxBacklogs}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Deadline
              </label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Allowed Branches
            </label>
            <div className="flex flex-wrap gap-3">
              {allBranches.map((branch) => (
                <label
                  key={branch}
                  className="inline-flex items-center gap-1.5 text-sm text-gray-700 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={formData.allowedBranches.includes(branch)}
                    onChange={() => handleBranchToggle(branch)}
                  />
                  <span>{branch}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="Short description about the role and requirements..."
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white text-sm font-medium py-2 rounded-md hover:bg-blue-700 cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Posting...' : 'Post Job'}
          </button>
        </form>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 h-fit">
        <h2 className="text-xl font-bold text-gray-900">
          Posted Drives ({jobs.length})
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage existing job listings on PlacementHub.
        </p>

        <div className="mt-4 space-y-3">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="border border-gray-200 rounded-md p-3 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {job.company} — {job.role}
                </p>
                <p className="text-xs text-gray-500">
                  {job.salary} | {job.location} | Min CGPA: {job.minCgpa}
                </p>
              </div>

              <button
                onClick={() => handleDelete(job.id)}
                className="text-xs text-red-600 border border-red-200 px-2.5 py-1 rounded hover:bg-red-50 cursor-pointer"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PostJob;
