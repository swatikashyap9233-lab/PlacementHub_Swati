export function checkEligibility(profile, job) {
  if (!profile || !profile.name.trim() || profile.cgpa === '') {
    return {
      status: 'incomplete',
      isEligible: false,
      reasons: ['Complete your profile (name and CGPA) to check eligibility.'],
    };
  }

  const reasons = [];
  const studentCgpa = Number(profile.cgpa);
  const studentBacklogs = Number(profile.backlogs || 0);

  if (studentCgpa < job.minCgpa) {
    reasons.push(
      `Minimum CGPA required is ${job.minCgpa} (your CGPA: ${studentCgpa}).`
    );
  }

  if (!job.allowedBranches.includes(profile.branch)) {
    reasons.push(
      `Allowed branches: ${job.allowedBranches.join(', ')} (your branch: ${profile.branch}).`
    );
  }

  if (studentBacklogs > job.maxBacklogs) {
    reasons.push(
      `Maximum ${job.maxBacklogs} active backlog(s) allowed (yours: ${studentBacklogs}).`
    );
  }

  return {
    status: reasons.length === 0 ? 'eligible' : 'not_eligible',
    isEligible: reasons.length === 0,
    reasons,
  };
}
