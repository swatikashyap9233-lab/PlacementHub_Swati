const avatarPalettes = [
  'badge-accent',
  'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25',
  'badge-eligible',
  'bg-stone-100 text-stone-800 border-stone-300 dark:bg-[#2a2620] dark:text-[#ece3d2] dark:border-[#e8dec8]/20',
  'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-400/25',
  'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25',
];

export function getCompanyInitials(company = '') {
  const cleaned = company.trim();
  if (!cleaned) {
    return 'CO';
  }
  const words = cleaned.split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

export function getCompanyTint(company = '') {
  let hash = 0;
  for (let i = 0; i < company.length; i += 1) {
    hash = company.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % avatarPalettes.length;
  return avatarPalettes[index];
}

export function calculateProfileCompleteness(profile) {
  if (!profile) {
    return 0;
  }
  const fields = [
    Boolean(profile.name && profile.name.trim()),
    Boolean(profile.email && profile.email.trim()),
    Boolean(profile.rollNumber && profile.rollNumber.trim()),
    Boolean(profile.branch && profile.branch.trim()),
    profile.cgpa !== '' && profile.cgpa !== undefined && profile.cgpa !== null,
    Boolean(profile.skills && profile.skills.trim()),
    Boolean(profile.resumeLink && profile.resumeLink.trim()),
  ];
  const filled = fields.filter(Boolean).length;
  return Math.round((filled / fields.length) * 100);
}

export function getDeadlineInfo(deadline) {
  if (!deadline) {
    return { label: 'Open', urgent: false, closed: false, sortValue: 99999 };
  }

  const target = new Date(deadline);
  if (Number.isNaN(target.getTime())) {
    return { label: deadline, urgent: false, closed: false, sortValue: 99999 };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);

  const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { label: 'Closed', urgent: false, closed: true, sortValue: diffDays };
  }
  if (diffDays === 0) {
    return { label: 'Closes today', urgent: true, closed: false, sortValue: 0 };
  }
  if (diffDays <= 7) {
    return {
      label: `${diffDays}d left`,
      urgent: true,
      closed: false,
      sortValue: diffDays,
    };
  }
  return {
    label: `${diffDays}d left`,
    urgent: false,
    closed: false,
    sortValue: diffDays,
  };
}

export function getReadinessChecklist(profile, applications = []) {
  return [
    {
      id: 'identity',
      label: 'Add full name & roll number',
      done: Boolean(profile?.name?.trim() && profile?.rollNumber?.trim()),
      to: '/profile',
    },
    {
      id: 'academics',
      label: 'Save current CGPA & branch',
      done: Boolean(profile?.cgpa !== '' && profile?.cgpa !== undefined && profile?.branch),
      to: '/profile',
    },
    {
      id: 'skills',
      label: 'List technical skills',
      done: Boolean(profile?.skills?.trim()),
      to: '/profile',
    },
    {
      id: 'resume',
      label: 'Attach resume link',
      done: Boolean(profile?.resumeLink?.trim()),
      to: '/profile',
    },
    {
      id: 'apply',
      label: 'Submit first drive application',
      done: applications.length > 0,
      to: '/jobs',
    },
  ];
}
