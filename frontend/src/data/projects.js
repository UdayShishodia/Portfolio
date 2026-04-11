// Single source of truth for Work page cards + project detail pages.
// Order here == order shown in the ScrollStack and drives
// prev / next navigation on the detail page.

export const projects = [
  {
    slug: 'commonground',
    eyebrow: 'Hackathon · 1st Place',
    title: 'CommonGround — Hack4Change 2026',
    shortDescription:
      "Won 1st place building a real-time donation coordination platform for Moncton's homeless-serving organizations. Helps shelters post needs and donors respond in minutes instead of days.",
    tech: ['Node.js', 'Express', 'MySQL', 'JWT'],
    tags: ['Hackathon', '1st Place', 'Full-Stack'],
    date: 'April 2026',
    url: null,
    longDescription: [
      "CommonGround is a real-time donation coordination platform built for Moncton's homeless-serving organizations. The premise is simple: shelters and outreach teams post what they need right now — warm socks, baby formula, hot meals for ten — and local donors see those needs instantly and commit to bringing them in within minutes instead of days.",
      'Built in 36 hours at Hack4Change 2026, where it took 1st place. My focus was the Node/Express API, MySQL schema, and JWT auth flow that connects the volunteer-facing UI to the org dashboard.',
      "The win validated something I care about: shipping small, technically honest pieces of software that solve very specific local problems.",
    ],
  },
  {
    slug: 'portfolio-site',
    eyebrow: 'Personal · Full-Stack',
    title: 'udayshishodia.org — Portfolio Website',
    shortDescription:
      'A multi-page personal portfolio showcasing my experience, projects, and contact info. Built as a React Router app with four dedicated pages, a warm off-white editorial theme, and custom animated UI pieces.',
    tech: ['React 19', 'Vite 7', 'React Router 7', 'GSAP', 'Motion', 'Lenis'],
    tags: ['Personal', 'Front-End', 'Animation'],
    date: '2026',
    url: 'https://udayshishodia.org',
    longDescription: [
      'A multi-page personal portfolio built as a React Router app with four dedicated pages (Home, Work, About, Contact), a warm off-white editorial theme, and custom animated UI pieces: a macOS-style Dock nav, a cursor-reactive TextPressure hero headline, a tilt-on-hover profile card, and a Lenis-powered scroll-stacking Work page.',
      "The site is deliberately hand-rolled — no Tailwind, no UI kit, no CSS-in-JS. Every component is small enough to read top to bottom, and the design tokens live in a single CSS custom-property block so retheming means editing six variables.",
      'It also doubles as a sandbox for experimenting with scroll-driven animation, routing patterns, and GSAP / Motion / Lenis without carrying any of that complexity into work projects.',
    ],
  },
  {
    slug: 'tinytera',
    eyebrow: 'Internship',
    title: 'Software Developer Intern — TinyTera',
    shortDescription:
      'Built client-facing web apps and internal CRUD APIs within an existing design system. Focused on reusable components, clear data models, and maintainable endpoints.',
    tech: ['React', 'Tailwind', 'ASP.NET Core', 'SQL Server', 'Git'],
    tags: ['Internship', 'Full-Stack'],
    date: '2025',
    url: null,
    longDescription: [
      'As a Software Developer Intern at TinyTera I worked across client-facing web apps and internal CRUD APIs. The front-end work was React + Tailwind inside an existing design system; the back-end work was ASP.NET Core with SQL Server.',
      'Most of what I took away was about shipping inside a team — reading existing code before writing new code, keeping diffs small, matching the house style, and treating the design system as a contract rather than a suggestion.',
      'Useful counterweight to school projects where you own every file. On a team, your best work is usually the code that blends in cleanly with what was already there.',
    ],
  },
  {
    slug: 'atlantic-lottery',
    eyebrow: 'Co-op',
    title: 'Support Analyst — Atlantic Lottery Corporation',
    shortDescription:
      'Provided technical support for internal users across hardware, software, and network issues. Triaged tickets, documented fixes, and collaborated with Agile teams.',
    tech: ['Jira', 'Confluence', 'ServiceNow', 'Agile'],
    tags: ['Co-op', 'Support', 'SDLC'],
    date: '2024',
    url: null,
    longDescription: [
      'Co-op placement as a Support Analyst at Atlantic Lottery. I triaged hardware, software, and network issues for internal users, documented fixes in Confluence, and moved tickets through Jira and ServiceNow inside an Agile support team.',
      "Support work isn't development, but it taught me the other half of the software lifecycle — what happens to your code after you ship it, and why boring things like clear log messages and readable error text are actually critical features.",
      'It also made me a lot more deliberate about how I write diagnostic output in my own projects.',
    ],
  },
  {
    slug: 'routing-blog',
    eyebrow: 'Course Project',
    title: 'Routing Blog Web Application',
    shortDescription:
      'Built a routed blog app with server-side rendering, database-backed posts, and a small admin flow as part of coursework at NBCC.',
    tech: ['ASP.NET Core MVC', 'EF Core', 'SQL Server', 'Razor', 'Bootstrap'],
    tags: ['School Project', 'Full-Stack'],
    date: '2024',
    url: null,
    longDescription: [
      'A routed blog web application built for coursework at NBCC. Server-side rendering via Razor, database-backed posts in SQL Server via EF Core, and a small admin flow for creating, editing, and removing entries.',
      'The project was my first proper exposure to MVC routing, model binding, and writing EF Core queries — everything I learned here fed directly into later, more ambitious projects.',
    ],
  },
];

export function getProjectIndexBySlug(slug) {
  return projects.findIndex((p) => p.slug === slug);
}
