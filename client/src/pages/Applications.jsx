import { useState } from 'react';
import { Link } from 'react-router-dom';

function Applications({ applications, onWithdraw }) {
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredApplications = applications.filter((app) => {
    if (statusFilter === 'All') {
      return true;
    }
    return app.status === statusFilter;
  });

  function renderStatusBadge(status) {
    if (status === 'Shortlisted') {
      return (
        <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2.5 py-0.5 rounded-full">
          Shortlisted
        </span>
      );
    }

    if (status === 'Rejected') {
      return (
        <span className="text-xs font-medium bg-red-50 text-red-700 border border-red-200 px-2.5 py-0.5 rounded-full">
          Rejected
        </span>
      );
    }

    return (
      <span className="text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full">
        {status}
      </span>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Applications</h2>
          <p className="text-gray-600 mt-1">
            Track the placement drives you have applied for.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">
            Total: <strong className="text-gray-900">{applications.length}</strong>
          </span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm bg-white"
          >
            <option value="All">All Status</option>
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600">
            You have not applied to any placement drives yet.
          </p>
          <Link
            to="/jobs"
            className="inline-block mt-4 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Browse Jobs
          </Link>
        </div>
      ) : filteredApplications.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600">
            No applications with status &quot;{statusFilter}&quot;.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredApplications.map((app) => (
            <div
              key={app.id}
              className="bg-white border border-gray-200 rounded-lg p-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-3">
                  <p className="text-sm font-medium text-blue-600">
                    {app.company}
                  </p>
                  {renderStatusBadge(app.status)}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mt-1">
                  {app.role}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Package: {app.salary} | Location: {app.location}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Applied on: {app.appliedAt}
                </p>
              </div>

              <button
                onClick={() => onWithdraw(app.id)}
                className="text-sm text-red-600 border border-red-200 px-3 py-1.5 rounded-md hover:bg-red-50 cursor-pointer"
              >
                Withdraw
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Applications;
