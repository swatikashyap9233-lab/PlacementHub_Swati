import { Link, NavLink } from 'react-router-dom';

function Navbar({ title, applicationCount, user, onLogout }) {
  function getLinkStyle({ isActive }) {
    if (isActive) {
      return 'text-blue-600 font-semibold';
    }
    return 'text-gray-700 hover:text-blue-600';
  }

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="text-xl font-bold text-blue-600">
          {title}
        </Link>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
          <NavLink to="/" end className={getLinkStyle}>
            Home
          </NavLink>
          <NavLink to="/jobs" className={getLinkStyle}>
            Jobs
          </NavLink>
          <NavLink to="/profile" className={getLinkStyle}>
            Profile
          </NavLink>
          <NavLink to="/applications" className={getLinkStyle}>
            Applications{applicationCount > 0 ? ` (${applicationCount})` : ''}
          </NavLink>
          {user && user.role === 'admin' && (
            <NavLink to="/post-job" className={getLinkStyle}>
              Post Job
            </NavLink>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">
                {user.name} ({user.role})
              </span>
              <button
                onClick={onLogout}
                className="bg-gray-900 text-white px-3 py-1.5 rounded-md hover:bg-gray-800 cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
