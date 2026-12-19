import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import sampleJobs from './data/sampleJobs';
import Applications from './pages/Applications';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Login from './pages/Login';
import PostJob from './pages/PostJob';
import Profile from './pages/Profile';
import { graphqlRequest } from './utils/graphqlClient';

const defaultProfile = {
  name: '',
  email: '',
  rollNumber: '',
  branch: 'CSE',
  cgpa: '',
  backlogs: '0',
  skills: '',
  resumeLink: '',
};

const JOBS_QUERY = `
  query GetJobs {
    jobs {
      id
      company
      role
      jobType
      salary
      location
      minCgpa
      allowedBranches
      maxBacklogs
      deadline
      description
    }
  }
`;

const ME_AND_APPS_QUERY = `
  query GetMeAndApps {
    me {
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
    myApplications {
      id
      status
      appliedAt
      job {
        id
        company
        role
        salary
        location
      }
    }
  }
`;

const UPDATE_PROFILE_MUTATION = `
  mutation UpdateProfile(
    $name: String!
    $rollNumber: String
    $branch: String
    $cgpa: Float
    $backlogs: Int
    $skills: [String!]
    $resumeLink: String
  ) {
    updateProfile(
      name: $name
      rollNumber: $rollNumber
      branch: $branch
      cgpa: $cgpa
      backlogs: $backlogs
      skills: $skills
      resumeLink: $resumeLink
    ) {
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
`;

const APPLY_JOB_MUTATION = `
  mutation ApplyToJob($jobId: ID!) {
    applyToJob(jobId: $jobId) {
      id
      status
      appliedAt
      job {
        id
        company
        role
        salary
        location
      }
    }
  }
`;

const WITHDRAW_APP_MUTATION = `
  mutation WithdrawApplication($applicationId: ID!) {
    withdrawApplication(applicationId: $applicationId)
  }
`;

const CREATE_JOB_MUTATION = `
  mutation CreateJob(
    $company: String!
    $role: String!
    $jobType: String!
    $salary: String!
    $location: String!
    $minCgpa: Float!
    $allowedBranches: [String!]!
    $maxBacklogs: Int!
    $deadline: String
    $description: String
  ) {
    createJob(
      company: $company
      role: $role
      jobType: $jobType
      salary: $salary
      location: $location
      minCgpa: $minCgpa
      allowedBranches: $allowedBranches
      maxBacklogs: $maxBacklogs
      deadline: $deadline
      description: $description
    ) {
      id
      company
      role
      jobType
      salary
      location
      minCgpa
      allowedBranches
      maxBacklogs
      deadline
      description
    }
  }
`;

const DELETE_JOB_MUTATION = `
  mutation DeleteJob($jobId: ID!) {
    deleteJob(jobId: $jobId)
  }
`;

function userToProfile(user) {
  return {
    name: user.name || '',
    email: user.email || '',
    rollNumber: user.rollNumber || '',
    branch: user.branch || 'CSE',
    cgpa: user.cgpa ? String(user.cgpa) : '',
    backlogs: String(user.backlogs ?? 0),
    skills: Array.isArray(user.skills) ? user.skills.join(', ') : '',
    resumeLink: user.resumeLink || '',
  };
}

function formatBackendApplications(apps) {
  return apps.map((app) => ({
    id: app.id,
    jobId: app.job.id,
    company: app.job.company,
    role: app.job.role,
    salary: app.job.salary,
    location: app.job.location,
    appliedAt: app.appliedAt,
    status: app.status,
  }));
}

function loadSavedProfile() {
  try {
    const saved = localStorage.getItem('placementhub_profile');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    return defaultProfile;
  }
  return defaultProfile;
}

function loadSavedApplications() {
  try {
    const saved = localStorage.getItem('placementhub_applications');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    return [];
  }
  return [];
}

function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem('placementhub_token') || ''
  );
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(loadSavedProfile);
  const [jobs, setJobs] = useState(sampleJobs);
  const [applications, setApplications] = useState(loadSavedApplications);

  useEffect(() => {
    async function loadJobs() {
      try {
        const data = await graphqlRequest(JOBS_QUERY);
        if (data.jobs && data.jobs.length > 0) {
          setJobs(data.jobs);
        }
      } catch {
        // Keep sampleJobs if backend server is offline
      }
    }
    loadJobs();
  }, []);

  useEffect(() => {
    async function loadUserSession() {
      if (!token) {
        return;
      }

      try {
        const data = await graphqlRequest(ME_AND_APPS_QUERY, {}, token);
        if (data.me) {
          setUser(data.me);
          setProfile(userToProfile(data.me));
        }
        if (data.myApplications) {
          setApplications(formatBackendApplications(data.myApplications));
        }
      } catch {
        localStorage.removeItem('placementhub_token');
        setToken('');
        setUser(null);
      }
    }

    loadUserSession();
  }, [token]);

  function handleAuthSuccess(newToken, loggedInUser) {
    localStorage.setItem('placementhub_token', newToken);
    setToken(newToken);
    setUser(loggedInUser);
    setProfile(userToProfile(loggedInUser));
  }

  function handleLogout() {
    localStorage.removeItem('placementhub_token');
    setToken('');
    setUser(null);
    setProfile(loadSavedProfile());
    setApplications(loadSavedApplications());
  }

  async function handleSaveProfile(updatedProfile) {
    setProfile(updatedProfile);
    localStorage.setItem('placementhub_profile', JSON.stringify(updatedProfile));

    if (!token) {
      return;
    }

    const skillsArray = updatedProfile.skills
      ? updatedProfile.skills
          .split(',')
          .map((item) => item.trim())
          .filter((item) => item !== '')
      : [];

    try {
      const data = await graphqlRequest(
        UPDATE_PROFILE_MUTATION,
        {
          name: updatedProfile.name,
          rollNumber: updatedProfile.rollNumber,
          branch: updatedProfile.branch,
          cgpa: Number(updatedProfile.cgpa),
          backlogs: Number(updatedProfile.backlogs || 0),
          skills: skillsArray,
          resumeLink: updatedProfile.resumeLink,
        },
        token
      );
      setUser(data.updateProfile);
      setProfile(userToProfile(data.updateProfile));
    } catch (error) {
      console.error('Failed to sync profile to server:', error.message);
    }
  }

  async function handleApplyJob(job) {
    const alreadyApplied = applications.some((app) => app.jobId === job.id);
    if (alreadyApplied) {
      return;
    }

    if (token) {
      try {
        const data = await graphqlRequest(
          APPLY_JOB_MUTATION,
          { jobId: job.id },
          token
        );
        const created = formatBackendApplications([data.applyToJob])[0];
        setApplications((prev) => [created, ...prev]);
        return;
      } catch (error) {
        console.error('Failed to apply via server:', error.message);
        return;
      }
    }

    const newApplication = {
      id: Date.now().toString(),
      jobId: job.id,
      company: job.company,
      role: job.role,
      salary: job.salary,
      location: job.location,
      appliedAt: new Date().toLocaleDateString(),
      status: 'Applied',
    };

    const updated = [newApplication, ...applications];
    setApplications(updated);
    localStorage.setItem('placementhub_applications', JSON.stringify(updated));
  }

  async function handleWithdrawApplication(applicationId) {
    if (token) {
      try {
        await graphqlRequest(
          WITHDRAW_APP_MUTATION,
          { applicationId },
          token
        );
        setApplications((prev) =>
          prev.filter((app) => app.id !== applicationId)
        );
        return;
      } catch (error) {
        console.error('Failed to withdraw via server:', error.message);
        return;
      }
    }

    const updated = applications.filter((app) => app.id !== applicationId);
    setApplications(updated);
    localStorage.setItem('placementhub_applications', JSON.stringify(updated));
  }

  async function handleCreateJob(jobInput) {
    const data = await graphqlRequest(CREATE_JOB_MUTATION, jobInput, token);
    setJobs((prev) => [data.createJob, ...prev]);
  }

  async function handleDeleteJob(jobId) {
    await graphqlRequest(DELETE_JOB_MUTATION, { jobId }, token);
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
    setApplications((prev) => prev.filter((app) => app.jobId !== jobId));
  }

  const profileKey = `${user ? user.id : 'guest'}-${profile.name}-${profile.cgpa}`;

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
        <Navbar
          title="PlacementHub"
          applicationCount={applications.length}
          user={user}
          onLogout={handleLogout}
        />

        <main className="max-w-5xl w-full mx-auto px-4 py-8 flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/jobs"
              element={
                <Jobs
                  jobs={jobs}
                  profile={profile}
                  applications={applications}
                  onApplyJob={handleApplyJob}
                />
              }
            />
            <Route
              path="/profile"
              element={
                <Profile
                  key={profileKey}
                  profile={profile}
                  onSaveProfile={handleSaveProfile}
                />
              }
            />
            <Route
              path="/applications"
              element={
                <Applications
                  applications={applications}
                  onWithdraw={handleWithdrawApplication}
                />
              }
            />
            <Route
              path="/login"
              element={<Login onAuthSuccess={handleAuthSuccess} />}
            />
            <Route
              path="/post-job"
              element={
                <PostJob
                  user={user}
                  jobs={jobs}
                  onCreateJob={handleCreateJob}
                  onDeleteJob={handleDeleteJob}
                />
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
