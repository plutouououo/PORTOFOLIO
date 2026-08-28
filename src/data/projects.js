/**
 * ============================================================
 * PROJECTS
 * Add a project by appending an object to the `projects` array.
 * Nothing else needs to change — the grid and filters read from here.
 *
 * Fields
 * ------
 * title       string   — card heading
 * description string   — 1–3 short sentences (EDIT ME placeholders below)
 * type        'Personal' | 'School'
 * categories  array    — any of: 'web', 'blockchain', 'mobile', 'other'
 *                        (drives the filter tabs; a project can have several)
 * tech        string[] — tags shown at the bottom of the card
 * repo        string   — GitHub URL (set to null to hide the button)
 * demo        string   — live demo URL, or null to hide the demo button
 * image       string   — screenshot path, or null for the generated placeholder
 *
 * ADDING A SCREENSHOT
 * 1. Save the image into  public/projects/  (e.g. public/projects/yield.png)
 * 2. Set  image: '/projects/yield.png'
 * Recommended size: 1200×675 (16:9).
 * ============================================================
 */

export const projects = [
  {
    title: 'bus-density-routing',
    description:
      'A bus route recommendation system that detects passenger density from camera footage using YOLO object detection, then applies Dijkstra\'s algorithm to suggest optimal routes based on real-time crowding.',
    type: 'School',
    categories: ['web'],
    tech: ['Python', 'YOLO', 'FastAPI', 'JavaScript'],
    repo: 'https://github.com/plutouououo/bus-density-routing',
    demo: null,
    image: '/projects/busroute.jpeg',
  },
  {
    title: 'Tint Vogue',
    description:
      'A team-built web app that recommends outfit colors based on a user\'s skin tone and undertone, using a machine learning model to generate personalized style matches. Built as a 3-person university group project.',
    type: 'School',
    categories: ['web'],
    tech: ['Next.js', 'TypeScript', 'Python', 'Jupyter'],
    repo: 'https://github.com/2223-team/tint-vogue',
    demo: 'https://tint-vogue.vercel.app',
    image: '/projects/tintvogue.jpg',
  },
  {
    title: 'flock-stock-track',
    description:
      'A sales and inventory management app for tracking products, transactions, and stock levels, with a database-backed dashboard for reporting.',
    type: 'Personal',
    categories: ['web'],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase'],
    repo: 'https://github.com/plutouououo/flock-stock-track',
    demo: 'https://sales-management-delta-nine.vercel.app',
    image: '/projects/flockstock.jpeg',
  },
  {
    title: 'monitoring-scoring-tracker',
    description:
      'A large-scale group project built by multiple teams, each responsible for a separate microservice — identity/SSO, project bidding, team matching, and notifications — later integrated into one system.',
    type: 'School',
    categories: ['web'],
    tech: ['Node.js', 'Microservices', 'REST APIs'],
    repo: 'https://github.com/scientivan/monitoring-scoring-tracker',
    demo: null,
    image: '/projects/monitoringscoring.png',
  },
  {
    title: 'TPSProject',
    description:
      'A coursework project simulating café operations in Python, modeling customer flow, service processes, and system behavior over time.',
    type: 'School',
    categories: ['other'],
    tech: ['Python'],
    repo: 'https://github.com/plutouououo/TPSProject',
    demo: null,
    image: '/projects/tps.jpeg',
  },
  {
    title: 'emailranamese',
    description:
      'An outreach toolkit built for a community service (KKN) program — includes a simple HTML landing page plus templates and research docs for matching villages with CSR sponsors.',
    type: 'Personal',
    categories: ['web'],
    tech: ['HTML', 'CSS'],
    repo: 'https://github.com/plutouououo/emailranamese',
    demo: null,
    image: '/projects/emailranamese.png',
  },
]

/**
 * FILTER TABS
 * `match` receives a project and returns true if it belongs under that tab.
 * Add or remove tabs here — the UI follows automatically.
 */
export const projectFilters = [
  { label: 'All', match: () => true },
  { label: 'Web', match: (p) => p.categories.includes('web') },
  // { label: 'Blockchain', match: (p) => p.categories.includes('blockchain') },
  // { label: 'Mobile', match: (p) => p.categories.includes('mobile') },
  { label: 'Personal', match: (p) => p.type === 'Personal', group: 'type' },
  { label: 'School', match: (p) => p.type === 'School', group: 'type' },
]
