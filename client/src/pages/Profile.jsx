import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Save,
} from 'lucide-react';
import {
  calculateProfileCompleteness,
  getCompanyInitials,
} from '../utils/companyStyle';

const branches = ['CSE', 'CSE-DS', 'IT', 'ECE', 'EEE', 'ME', 'CE', 'AI-ML'];

function Profile({ profile, user, onSaveProfile }) {
  const [formData, setFormData] = useState(profile);
  const [error, setError] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  const completeness = calculateProfileCompleteness(profile);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
    setSavedMessage('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    const cgpaValue = Number(formData.cgpa);
    if (
      formData.cgpa === '' ||
      Number.isNaN(cgpaValue) ||
      cgpaValue < 0 ||
      cgpaValue > 10
    ) {
      setError('CGPA must be a number between 0 and 10.');
      return;
    }

    const backlogsValue = Number(formData.backlogs);
    if (Number.isNaN(backlogsValue) || backlogsValue < 0) {
      setError('Active backlogs cannot be negative.');
      return;
    }

    onSaveProfile(formData);
    setSavedMessage('Profile saved successfully.');
  }

  const skillList = profile.skills
    ? profile.skills
        .split(',')
        .map((skill) => skill.trim())
        .filter((skill) => skill !== '')
    : [];

  return (
    <div className="grid gap-6 lg:grid-cols-12 animate-fade-in-up">
      {/* Edit Profile Form */}
      <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-hairline">
          <div>
            <h1 className="text-2xl font-bold text-ink">Student Profile</h1>
            <p className="text-sm text-muted mt-1">
              Keep your academic record accurate so campus drive eligibility is calculated properly.
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl icon-box-accent flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
        </div>

        {error && (
          <div className="mt-5 flex items-center gap-2.5 text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/25 rounded-xl px-4 py-3">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {savedMessage && (
          <div className="mt-5 flex items-center gap-2.5 text-sm badge-eligible rounded-xl px-4 py-3">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{savedMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Section 1: Personal Details */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-ink">
              Personal &amp; Contact
            </h2>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Full name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Swati"
                className="w-full h-11 glass-input rounded-lg px-3.5 text-[15px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  College email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  readOnly={Boolean(user)}
                  placeholder="student@college.edu"
                  className={`w-full h-11 glass-input rounded-lg px-3.5 text-[15px] ${
                    user ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                />
                {user && (
                  <p className="text-xs text-muted mt-1.5">
                    Linked to your signed-in account.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Roll number
                </label>
                <input
                  type="text"
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  placeholder="e.g. 25003215400202"
                  className="w-full h-11 glass-input font-mono-num rounded-lg px-3.5 text-[15px]"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Academic Standing */}
          <div className="space-y-4 pt-5 border-t border-hairline">
            <h2 className="text-sm font-semibold text-ink">Academic Standing</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Department / Branch
                </label>
                <div className="relative">
                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    className="w-full h-11 glass-input appearance-none rounded-lg pl-3.5 pr-10 text-[15px] cursor-pointer"
                  >
                    {branches.map((branch) => (
                      <option key={branch} value={branch}>
                        {branch}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Current CGPA
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="cgpa"
                  value={formData.cgpa}
                  onChange={handleChange}
                  placeholder="e.g. 8.50"
                  className="w-full h-11 glass-input font-mono-num rounded-lg px-3.5 text-[15px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Active backlogs
                </label>
                <input
                  type="number"
                  name="backlogs"
                  value={formData.backlogs}
                  onChange={handleChange}
                  className="w-full h-11 glass-input font-mono-num rounded-lg px-3.5 text-[15px]"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Skills & Resume */}
          <div className="space-y-4 pt-5 border-t border-hairline">
            <h2 className="text-sm font-semibold text-ink">
              Skills &amp; Resume
            </h2>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Technical skills
              </label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="e.g. JavaScript, React, Node.js, MongoDB"
                className="w-full h-11 glass-input rounded-lg px-3.5 text-[15px]"
              />
              <p className="text-xs text-muted mt-1.5">
                Separate multiple skills with commas.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Resume link
              </label>
              <input
                type="url"
                name="resumeLink"
                value={formData.resumeLink}
                onChange={handleChange}
                placeholder="https://drive.google.com/file/..."
                className="w-full h-11 glass-input rounded-lg px-3.5 text-[15px]"
              />
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-5 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-muted">
              {user
                ? 'Updates are saved to your account database.'
                : 'Saved locally in this browser until you sign in.'}
            </p>
            <button
              type="submit"
              className="h-11 px-6 inline-flex items-center justify-center gap-2 btn-primary text-sm font-semibold rounded-lg cursor-pointer shrink-0"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Candidate ID Card Preview */}
      <div className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-7 h-fit space-y-5">
        {/* Completeness Bar */}
        <div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-muted">
              Profile Completeness
            </span>
            <span className="font-mono-num font-bold text-accent">
              {completeness}%
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full surface-soft overflow-hidden">
            <div
              className="h-full rounded-full bg-accent-bar transition-all duration-500"
              style={{ width: `${completeness}%` }}
            />
          </div>
        </div>

        {/* Candidate Header */}
        <div className="flex items-center gap-3.5 pt-4 border-t border-hairline">
          <div className="w-12 h-12 rounded-2xl bg-accent font-heading font-bold text-base flex items-center justify-center shrink-0">
            {getCompanyInitials(profile.name || 'ST')}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-heading text-lg font-bold text-ink truncate">
                {profile.name || 'Unnamed Student'}
              </h2>
              <span className="font-mono-num text-[11px] font-semibold px-2 py-0.5 rounded-md badge-accent">
                {profile.branch || 'CSE'}
              </span>
            </div>
            <p className="text-xs text-muted truncate mt-0.5">
              {profile.email || 'No email saved'}
            </p>
          </div>
        </div>

        {/* Monospace Academic Metrics */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl surface-soft">
            <span className="text-[11px] text-muted block">Roll No</span>
            <span className="font-mono-num text-xs sm:text-sm font-bold text-ink mt-0.5 block truncate">
              {profile.rollNumber || '--'}
            </span>
          </div>
          <div className="p-3 rounded-xl surface-soft">
            <span className="text-[11px] text-muted block">CGPA</span>
            <span className="font-mono-num text-xs sm:text-sm font-bold text-ink mt-0.5 block">
              {profile.cgpa || '--'}
            </span>
          </div>
          <div className="p-3 rounded-xl surface-soft">
            <span className="text-[11px] text-muted block">Backlogs</span>
            <span className="font-mono-num text-xs sm:text-sm font-bold text-ink mt-0.5 block">
              {profile.backlogs || '0'}
            </span>
          </div>
        </div>

        {/* Skills */}
        <div>
          <span className="text-xs font-semibold text-muted">
            Technical Skills
          </span>
          {skillList.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {skillList.map((skill, index) => (
                <span
                  key={index}
                  className="badge-accent text-xs font-medium px-2.5 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted mt-1.5">No skills added yet.</p>
          )}
        </div>

        {/* Resume Link */}
        <div className="pt-4 border-t border-hairline flex items-center justify-between">
          <span className="text-xs font-medium text-muted">
            Resume Document
          </span>
          {profile.resumeLink ? (
            <a
              href={profile.resumeLink}
              target="_blank"
              rel="noreferrer"
              className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-semibold btn-secondary rounded-lg"
            >
              Open Resume
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="text-xs text-muted">Not added</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
