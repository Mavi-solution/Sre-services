// MaVi products. Used by the home-page teaser and the full Products page (#products).
// TODO before launch: confirm Travel & Tally and Timora details and add live links (url).

export interface Product {
  id: string;
  name: string;
  sub: string;
  icon: string;
  accent: string; // Tailwind gradient classes
  tagline: string;
  features: string[];
  description: string;
  audiences: string[];
  details: { icon: string; title: string; desc: string }[];
  steps: string[];
  url: string;
}

export const products: Product[] = [
  {
    id: 'kanvo',
    name: 'Kanvo',
    sub: 'Task board · Notes · Sticky wall',
    icon: 'fa-solid fa-table-columns',
    accent: 'from-[#42E695] to-[#3BB2B8]',
    tagline: 'A Jira-style board, notepad and sticky-note wall for every team.',
    features: [
      'Drag-and-drop task board with priorities, assignees and due dates',
      'Shared notepad and sticky-note walls for each team',
      'Branded sign-in per organisation, secured with email codes',
      'Works for companies, schools, startups and travel groups',
    ],
    description:
      'Kanvo brings your team\'s tasks, notes and ideas into one simple workspace. Every organisation gets its own branded sign-in page, and the words adapt to how you work: sprints for startups, classes for schools, trips for travel groups.',
    audiences: ['Companies', 'Schools & colleges', 'Startups', 'Travel groups'],
    details: [
      {
        icon: 'fa-solid fa-columns',
        title: 'Task Board',
        desc: 'Five-column board with drag and drop, quick-add, item keys, priorities, assignees, due dates, labels, comments and an activity log.',
      },
      {
        icon: 'fa-solid fa-note-sticky',
        title: 'Notepad & Sticky Wall',
        desc: 'Private or team notes with checklists and Markdown, plus a colourful sticky-note wall that saves as you go.',
      },
      {
        icon: 'fa-solid fa-palette',
        title: 'Your Brand',
        desc: 'Your name, colours, tagline and website on your own sign-in page, with a shareable link for your people.',
      },
      {
        icon: 'fa-solid fa-user-lock',
        title: 'Secure Access',
        desc: 'Sign in with a password or a one-time email code. Owners, managers and members each see what they should.',
      },
      {
        icon: 'fa-solid fa-people-group',
        title: 'Teams & Roles',
        desc: 'Create teams, classes, squads or trips, choose a lead and set dates for a sprint, semester or journey.',
      },
      {
        icon: 'fa-solid fa-filter',
        title: 'Focus Filters',
        desc: 'Filter by person, type and priority, or show only your own items to see what needs you today.',
      },
    ],
    steps: ['Create your workspace and brand it', 'Invite your people by email', 'Set up teams and start planning'],
    url: '',
  },
  {
    id: 'timora',
    name: 'Timora',
    sub: 'Timesheet & time tracking',
    icon: 'fa-solid fa-clock',
    accent: 'from-[#2E7CF6] to-[#6366F1]',
    tagline: 'Log hours, track projects and approve timesheets.',
    features: [
      'Quick daily and weekly time entry',
      'Track hours by project and task',
      'Simple manager review and approval',
    ],
    description:
      'Timora makes timesheets painless. Your team logs hours in seconds, managers review and approve them in one place, and you always know where time is going across projects and clients.',
    audiences: ['Agencies', 'IT services teams', 'Offshore & remote teams', 'Consultants'],
    details: [
      {
        icon: 'fa-solid fa-stopwatch',
        title: 'Fast Time Entry',
        desc: 'Log hours by day or week in a few clicks, from any device.',
      },
      {
        icon: 'fa-solid fa-diagram-project',
        title: 'Projects & Tasks',
        desc: 'Track time against projects, tasks and clients so nothing goes unbilled.',
      },
      {
        icon: 'fa-solid fa-check-double',
        title: 'Approvals',
        desc: 'Managers review, approve or send back timesheets with comments.',
      },
      {
        icon: 'fa-solid fa-chart-column',
        title: 'Reports',
        desc: 'See hours by person, project and period, and export them for billing or payroll.',
      },
    ],
    steps: ['Add your projects and people', 'Your team logs their hours', 'Review, approve and report'],
    url: '',
  },
  {
    id: 'romtally',
    name: 'Travel & Tally',
    sub: 'RomTally App',
    icon: 'fa-solid fa-plane-departure',
    accent: 'from-[#FACC15] to-[#F97316]',
    tagline: 'Plan trips and keep every shared expense tallied.',
    features: [
      'Plan trips with your group in one place',
      'Track shared expenses as you go',
      'See who owes what and settle up easily',
    ],
    description:
      'Travel & Tally keeps group trips stress-free. Plan the journey together, add expenses as they happen, and let the app work out who owes whom, so nobody has to do the maths at the end.',
    audiences: ['Friends & families', 'Travel groups', 'Trip organisers', 'Corporate outings'],
    details: [
      {
        icon: 'fa-solid fa-map-location-dot',
        title: 'Trip Planning',
        desc: 'Keep plans, bookings and ideas for the trip in one shared place.',
      },
      {
        icon: 'fa-solid fa-receipt',
        title: 'Expense Tracking',
        desc: 'Add shared costs as you go and split them equally or your own way.',
      },
      {
        icon: 'fa-solid fa-scale-balanced',
        title: 'Easy Settle-Up',
        desc: 'See balances at a glance and settle up with the fewest payments.',
      },
    ],
    steps: ['Create a trip and invite your group', 'Add expenses as you travel', 'Settle up at the end'],
    url: '',
  },
];
