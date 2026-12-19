import { useState } from 'react';
import { Link } from 'react-router-dom';
import { checkEligibility } from '../utils/checkEligibility';

function Jobs({ jobs, profile, applications, onApplyJob }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [onlyEligible, setOnlyEligible] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applyMessage, setApplyMessage] = useState('');

  const isProfileComplete = Boolean(
    profile && profile.name.trim() && profile.cgpa !== ''
  );

  const locations = ['All', ...new Set(jobs.map((job) => job.location))];

  const filteredJobs = jobs.filter((job) => {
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

    return (
      matchesSearch && matchesType && matchesLocation && matchesEligibility
    );
  });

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
  }

  function renderEligibilityBadge(status) {
    if (status === 'eligible') {
      return (
        <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded">
          Eligible
        </span>
      );
    }

    if (status === 'not_eligible') {
      return (
        <span className="text-xs font-medium bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded">
          Not Eligible
        </span>
      );
    }

    return (
      <span className="text-xs font-medium bg-yellow-50 text-yellow-800 border border-yellow-200 px-2 py-0.5 rounded">
        Complete Profile
      </span>
    );
  }

  const selectedJobEligibility = selectedJob
    ? checkEligibility(profile, selectedJob)
    : null;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Available Jobs</h2>
        <p className="text-gray-600 mt-1">
          Search, filter, check eligibility, and apply for campus placement drives.
        </p>
      </div>

      {applyMessage && (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 mb-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <p>{applyMessage}</p>
          <Link
            to="/applications"
            className="font-medium text-green-900 underline"
          >
            View My Applications
          </Link>
        </div>
      )}

      {!isProfileComplete && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <p className="text-yellow-900">
            Complete your student profile (name and CGPA) to automatically check
            eligibility and apply for drives.
          </p>
          <Link
            to="/profile"
            className="font-medium text-blue-600 hover:underline"
          >
            Go to Profile
          </Link>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 space-y-3">
        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search company, role, location..."
            className="md:col-span-2 border border-gray-300 rounded-md px-3 py-2 text-sm"
          />

          <select
            value={jobTypeFilter}
            onChange={(e) => setJobTypeFilter(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
          >
            <option value="All">All Job Types</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Internship">Internship</option>
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc === 'All' ? 'All Locations' : loc}
              </option>
            ))}
          </select>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyEligible}
            onChange={(e) => setOnlyEligible(e.target.checked)}
            disabled={!isProfileComplete}
            className="rounded border-gray-300"
          />
          <span>Show only jobs I am eligible for</span>
        </label>
      </div>

      <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
        <p>
          Showing{' '}
          <span className="font-medium text-gray-900">
            {filteredJobs.length}
          </span>{' '}
          of {jobs.length} jobs
        </p>
        {(searchTerm ||
          jobTypeFilter !== 'All' ||
          locationFilter !== 'All' ||
          onlyEligible) && (
          <button
            onClick={handleResetFilters}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>

      {filteredJobs.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600">No jobs match your search criteria.</p>
          <button
            onClick={handleResetFilters}
            className="mt-3 text-sm text-blue-600 font-medium hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {filteredJobs.map((job) => {
            const eligibility = checkEligibility(profile, job);
            const applied = hasApplied(job.id);

            return (
              <div
                key={job.id}
                className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-blue-600">
                      {job.company}
                    </p>
                    {renderEligibilityBadge(eligibility.status)}
                  </div>

                  <h3 className="text-lg font-semibold mt-1 text-gray-900">
                    {job.role}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">{job.jobType}</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Package: {job.salary}
                  </p>
                  <p className="text-sm text-gray-500">
                    Location: {job.location}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Min CGPA: {job.minCgpa} | Max Backlogs: {job.maxBacklogs}
                  </p>
                  <p className="text-xs text-gray-500">
                    Branches: {job.allowedBranches.join(', ')}
                  </p>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => setSelectedJob(job)}
                    className="flex-1 bg-gray-100 text-gray-800 text-sm py-2 rounded-md hover:bg-gray-200 cursor-pointer"
                  >
                    Details
                  </button>

                  {applied ? (
                    <button
                      disabled
                      className="flex-1 bg-green-100 text-green-800 text-sm font-medium py-2 rounded-md cursor-default"
                    >
                      Applied
                    </button>
                  ) : (
                    <button
                      onClick={() => handleApply(job)}
                      disabled={!eligibility.isEligible}
                      className={`flex-1 text-sm font-medium py-2 rounded-md ${
                        eligibility.isEligible
                          ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                          : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      Apply
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedJob && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full p-6 shadow-lg">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-blue-600">
                  {selectedJob.company}
                </p>
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedJob.role}
                </h3>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-gray-500 hover:text-gray-800 text-sm cursor-pointer"
              >
                Close
              </button>
            </div>

            <p className="text-sm text-gray-700 mt-4">
              {selectedJob.description}
            </p>

            <div className="mt-4 space-y-1.5 text-sm text-gray-600 border-t border-gray-200 pt-4">
              <p>
                <span className="font-medium text-gray-800">Type:</span>{' '}
                {selectedJob.jobType}
              </p>
              <p>
                <span className="font-medium text-gray-800">Package:</span>{' '}
                {selectedJob.salary}
              </p>
              <p>
                <span className="font-medium text-gray-800">Location:</span>{' '}
                {selectedJob.location}
              </p>
              <p>
                <span className="font-medium text-gray-800">Minimum CGPA:</span>{' '}
                {selectedJob.minCgpa}
              </p>
              <p>
                <span className="font-medium text-gray-800">
                  Allowed Branches:
                </span>{' '}
                {selectedJob.allowedBranches.join(', ')}
              </p>
              <p>
                <span className="font-medium text-gray-800">Max Backlogs:</span>{' '}
                {selectedJob.maxBacklogs}
              </p>
              <p>
                <span className="font-medium text-gray-800">Apply Before:</span>{' '}
                {selectedJob.deadline}
              </p>
            </div>

            {selectedJobEligibility && (
              <div className="mt-4 border-t border-gray-200 pt-4">
                <p className="text-sm font-medium text-gray-800 mb-2">
                  Eligibility Check
                </p>

                {selectedJobEligibility.status === 'eligible' && (
                  <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-3 py-2">
                    You meet all eligibility criteria for this drive.
                  </p>
                )}

                {selectedJobEligibility.status === 'not_eligible' && (
                  <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                    <p className="font-medium mb-1">You are not eligible:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      {selectedJobEligibility.reasons.map((reason, index) => (
                        <li key={index}>{reason}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedJobEligibility.status === 'incomplete' && (
                  <div className="text-sm text-yellow-900 bg-yellow-50 border border-yellow-200 rounded-md px-3 py-2">
                    {selectedJobEligibility.reasons[0]}{' '}
                    <Link
                      to="/profile"
                      onClick={() => setSelectedJob(null)}
                      className="text-blue-600 font-medium hover:underline"
                    >
                      Update Profile
                    </Link>
                  </div>
                )}
              </div>
            )}

            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setSelectedJob(null)}
                className="bg-gray-100 text-gray-800 text-sm px-4 py-2 rounded-md hover:bg-gray-200 cursor-pointer"
              >
                Close
              </button>

              {hasApplied(selectedJob.id) ? (
                <button
                  disabled
                  className="bg-green-100 text-green-800 text-sm font-medium px-4 py-2 rounded-md"
                >
                  Already Applied
                </button>
              ) : (
                <button
                  onClick={() => {
                    handleApply(selectedJob);
                    setSelectedJob(null);
                  }}
                  disabled={!selectedJobEligibility?.isEligible}
                  className={`text-sm font-medium px-4 py-2 rounded-md ${
                    selectedJobEligibility?.isEligible
                      ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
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
