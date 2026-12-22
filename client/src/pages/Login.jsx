import { useState } from 'react';
import {
  AlertCircle,
  ChevronDown,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';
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
    <div className="max-w-md mx-auto py-4 animate-fade-in-up">
      <div className="glass-card rounded-2xl p-6 sm:p-8">
        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl surface-track mb-6">
          <button
            type="button"
            onClick={() => {
              setIsRegisterMode(false);
              setError('');
            }}
            className={`h-10 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              !isRegisterMode
                ? 'nav-pill-active'
                : 'text-muted hover:text-[var(--text-primary)]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setIsRegisterMode(true);
              setError('');
            }}
            className={`h-10 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              isRegisterMode
                ? 'nav-pill-active'
                : 'text-muted hover:text-[var(--text-primary)]'
            }`}
          >
            Register
          </button>
        </div>

        <h1 className="font-heading text-2xl font-bold text-ink">
          {isRegisterMode ? 'Create your account' : 'Sign in to PlacementHub'}
        </h1>
        <p className="text-sm text-muted mt-1">
          {isRegisterMode
            ? 'Register to manage your student profile and apply for drives.'
            : 'Enter your credentials to access your profile and applications.'}
        </p>

        {error && (
          <div className="mt-5 flex items-center gap-2.5 text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/25 rounded-xl px-4 py-3">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isRegisterMode && (
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Full name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Swati"
                  className="w-full h-11 glass-input rounded-lg pl-10 pr-3.5 text-[15px]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@college.edu"
                className="w-full h-11 glass-input rounded-lg pl-10 pr-3.5 text-[15px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full h-11 glass-input rounded-lg pl-10 pr-3.5 text-[15px]"
              />
            </div>
          </div>

          {isRegisterMode && (
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Account role
              </label>
              <div className="relative">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full h-11 glass-input appearance-none rounded-lg pl-3.5 pr-10 text-[15px] cursor-pointer"
                >
                  <option value="student">Student</option>
                  <option value="admin">Placement Coordinator (Admin)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 btn-primary text-sm font-semibold rounded-lg cursor-pointer disabled:opacity-60 mt-2"
          >
            {loading
              ? 'Please wait...'
              : isRegisterMode
                ? 'Create Account'
                : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-center gap-2 text-xs text-muted">
          <ShieldCheck className="w-4 h-4 text-accent" />
          <span>Campus Portal • Secured with JWT authentication</span>
        </div>
      </div>
    </div>
  );
}

export default Login;
