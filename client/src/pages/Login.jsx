import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { graphqlRequest } from '../utils/graphqlClient';

const LOGIN_MUTATION = `
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        email
        role
        rollNumber
        branch
        cgpa
        backlogs
        skills
        resumeLink
      }
    }
  }
`;

const REGISTER_MUTATION = `
  mutation Register($name: String!, $email: String!, $password: String!, $role: String) {
    register(name: $name, email: $email, password: $password, role: $role) {
      token
      user {
        id
        name
        email
        role
        rollNumber
        branch
        cgpa
        backlogs
        skills
        resumeLink
      }
    }
  }
`;

function Login({ onAuthSuccess }) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }

    if (isRegisterMode && !name.trim()) {
      setError('Full name is required to register.');
      return;
    }

    setLoading(true);
    try {
      if (isRegisterMode) {
        const data = await graphqlRequest(REGISTER_MUTATION, {
          name,
          email,
          password,
          role,
        });
        onAuthSuccess(data.register.token, data.register.user);
      } else {
        const data = await graphqlRequest(LOGIN_MUTATION, {
          email,
          password,
        });
        onAuthSuccess(data.login.token, data.login.user);
      }

      navigate('/jobs');
    } catch (err) {
      setError(err.message || 'Something went wrong. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-900">
        {isRegisterMode ? 'Create Account' : 'Login'}
      </h2>
      <p className="text-sm text-gray-600 mt-1">
        {isRegisterMode
          ? 'Register for PlacementHub to manage your profile and apply for jobs.'
          : 'Sign in to your PlacementHub account.'}
      </p>

      {error && (
        <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {isRegisterMode && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Swati"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@college.edu"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
          />
        </div>

        {isRegisterMode && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
            >
              <option value="student">Student</option>
              <option value="admin">Placement Coordinator (Admin)</option>
            </select>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white text-sm font-medium py-2 rounded-md hover:bg-blue-700 cursor-pointer disabled:opacity-60"
        >
          {loading
            ? 'Please wait...'
            : isRegisterMode
              ? 'Register'
              : 'Login'}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-gray-600">
        {isRegisterMode ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button
          type="button"
          onClick={() => {
            setIsRegisterMode(!isRegisterMode);
            setError('');
          }}
          className="text-blue-600 font-medium hover:underline cursor-pointer"
        >
          {isRegisterMode ? 'Login' : 'Register'}
        </button>
      </p>
    </div>
  );
}

export default Login;
