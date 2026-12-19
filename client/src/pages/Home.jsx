import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="space-y-8">
      <section className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Welcome to PlacementHub
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl">
          A simple college placement portal where students can manage their
          academic profile, check job eligibility, and apply for campus drives.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/jobs"
            className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Browse Jobs
          </Link>
          <Link
            to="/profile"
            className="bg-gray-100 text-gray-800 text-sm font-medium px-4 py-2 rounded-md hover:bg-gray-200"
          >
            Student Profile
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <h3 className="font-semibold text-gray-900">1. Student Profile</h3>
          <p className="text-sm text-gray-600 mt-1">
            Keep your CGPA, branch, and skills updated in one place.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <h3 className="font-semibold text-gray-900">2. Job Eligibility</h3>
          <p className="text-sm text-gray-600 mt-1">
            See which upcoming company drives match your academic criteria.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <h3 className="font-semibold text-gray-900">3. Track Applications</h3>
          <p className="text-sm text-gray-600 mt-1">
            View all the drives you applied to and check their status.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
