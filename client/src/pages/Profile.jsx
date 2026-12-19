import { useState } from 'react';

const branches = ['CSE', 'IT', 'ECE', 'EEE', 'ME', 'CE'];

function Profile({ profile, onSaveProfile }) {
  const [formData, setFormData] = useState(profile);
  const [error, setError] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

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
    if (formData.cgpa === '' || Number.isNaN(cgpaValue) || cgpaValue < 0 || cgpaValue > 10) {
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
    <div className="grid gap-6 md:grid-cols-2">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900">Edit Student Profile</h2>
        <p className="text-sm text-gray-600 mt-1">
          Update your academic details for campus placement drives.
        </p>

        {error && (
          <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        {savedMessage && (
          <p className="mt-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-3 py-2">
            {savedMessage}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Swati"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@college.edu"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Roll Number
              </label>
              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                placeholder="e.g. 22CS101"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Branch
              </label>
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
              >
                {branches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CGPA
              </label>
              <input
                type="number"
                step="0.01"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                placeholder="e.g. 8.25"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Active Backlogs
              </label>
              <input
                type="number"
                name="backlogs"
                value={formData.backlogs}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Skills (comma separated)
            </label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. JavaScript, React, Node.js, MongoDB"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Resume Link
            </label>
            <input
              type="url"
              name="resumeLink"
              value={formData.resumeLink}
              onChange={handleChange}
              placeholder="https://drive.google.com/..."
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white text-sm font-medium py-2 rounded-md hover:bg-blue-700 cursor-pointer"
          >
            Save Profile
          </button>
        </form>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 h-fit">
        <h2 className="text-xl font-bold text-gray-900">Saved Profile</h2>
        <p className="text-sm text-gray-500 mt-1">
          This information will be used to check your job eligibility.
        </p>

        <div className="mt-5 space-y-3 text-sm">
          <p>
            <span className="font-medium text-gray-700">Name:</span>{' '}
            {profile.name || 'Not set'}
          </p>
          <p>
            <span className="font-medium text-gray-700">Email:</span>{' '}
            {profile.email || 'Not set'}
          </p>
          <p>
            <span className="font-medium text-gray-700">Roll Number:</span>{' '}
            {profile.rollNumber || 'Not set'}
          </p>
          <p>
            <span className="font-medium text-gray-700">Branch:</span>{' '}
            {profile.branch || 'Not set'}
          </p>
          <p>
            <span className="font-medium text-gray-700">CGPA:</span>{' '}
            {profile.cgpa || 'Not set'}
          </p>
          <p>
            <span className="font-medium text-gray-700">Active Backlogs:</span>{' '}
            {profile.backlogs || '0'}
          </p>
          <p>
            <span className="font-medium text-gray-700">Resume:</span>{' '}
            {profile.resumeLink ? (
              <a
                href={profile.resumeLink}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline"
              >
                Open Resume
              </a>
            ) : (
              'Not added'
            )}
          </p>

          <div>
            <span className="font-medium text-gray-700">Skills:</span>
            {skillList.length > 0 ? (
              <div className="flex flex-wrap gap-2 mt-2">
                {skillList.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <span className="text-gray-500 ml-1">None added</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
