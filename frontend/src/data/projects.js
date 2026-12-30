// Single source of truth for every project: Home, Work and the project pages
// all read from here, in this order.
//
// color: a paint class from css/index.css. Green is never used here, because
//        green means the free spot.
// image: { src, alt, width, height } or null. With an image, the bay and the
//        project page show it.
// photos: optional [{ src, alt, width, height, caption }], shown at the end
//        of the project page only.

export const projects = [
  {
    slug: 'nordlot',
    name: 'NordLot',
    color: 'cobalt',
    image: null,
    line: 'Live parking, co-founder',
    summary: 'Shows drivers which parking spots are free right now.',
    role: 'Co-founder',
    date: null,
    tech: ['JavaScript', 'HTML', 'CSS', 'Mapbox', 'Capacitor', 'Node.js', 'Express', 'MySQL'],
    url: 'https://nordlot.ca',
    body: [
      'Cameras read the parking lot every few seconds. The driver app then shows what is open, gives directions to the spot and takes payment.',
      'Lot operators get a dashboard with live occupancy, violations, permits and payments. It is made for campuses, hospitals, airports, city garages and shops.',
    ],
    partsTitle: 'What I work on',
    parts: [
      ['Front end', 'The public site at nordlot.ca, and the dashboard where operators manage their lot.'],
      ['Driver app', 'Where drivers find a spot, reserve it and pay.'],
      ['Backend', 'Some of the code behind them.'],
      ['Business side', 'Helping run the company.'],
    ],
  },
  {
    slug: 'commonground',
    name: 'CommonGround',
    color: 'orange',
    image: null,
    line: '1st place, Hack4Change 2026',
    summary: 'Shows donors what local shelters need right now.',
    role: 'API, database and sign-in',
    date: 'March 2026',
    tech: ['Node.js', 'Express', 'MySQL', 'JWT'],
    url: null,
    body: [
      'Shelters and outreach teams in Moncton post what they need right now, like warm socks, baby formula or hot meals for ten. Local donors see those needs straight away and commit to bringing them in.',
      'We built it in 72 hours at Hack4Change in March 2026, and it took 1st place. It is now being built for real use in Greater Moncton.',
    ],
    partsTitle: 'What I worked on',
    parts: [
      ['API', 'Node.js and Express, connecting the volunteer side to the shelter dashboard.'],
      ['Database', 'The MySQL schema the app runs on.'],
      ['Sign-in', 'The JWT sign-in flow for volunteers and shelters.'],
    ],
    photos: [
      {
        src: '/hack4change-team.jpg',
        alt: 'Five people holding a large $2,000 cheque made out to Sudo rm-rf, dated 15 March 2026',
        width: 1280,
        height: 853,
        caption: 'My team, Sudo rm-rf, being handed the $2,000 cheque.',
      },
      {
        src: '/hack4change-group.jpg',
        alt: 'A large group of people with certificates, and the winning team kneeling in front with the cheque',
        width: 1280,
        height: 853,
        caption: 'Everyone at the end of Hack4Change, with us in front.',
      },
    ],
  },
  {
    slug: 'tinytera',
    name: 'TinyTera',
    color: 'yellow',
    image: null,
    line: 'Software developer intern, 2025',
    summary: 'Client web apps and internal APIs, inside a team.',
    role: 'Software developer intern',
    date: '2025',
    tech: ['React', 'Tailwind', 'ASP.NET Core', 'SQL Server', 'Git'],
    url: null,
    body: [
      'I worked across client-facing web apps and internal CRUD APIs. The front end was React and Tailwind inside an existing design system. The back end was ASP.NET Core with SQL Server.',
      'Most of what I took away was about shipping inside a team: reading existing code before writing new code, keeping changes small and matching the house style.',
      'On a team, your best work is usually the code that blends in cleanly with what was already there.',
    ],
  },
  {
    slug: 'atlantic-lottery',
    name: 'Atlantic Lottery',
    color: 'sky',
    image: null,
    line: 'Support analyst co-op, 2024',
    summary: 'Hardware, software and network support for staff.',
    role: 'Support analyst, co-op',
    date: '2024',
    tech: ['Jira', 'Confluence', 'ServiceNow'],
    url: null,
    body: [
      'I sorted hardware, software and network issues for internal users, wrote up fixes in Confluence, and moved tickets through Jira and ServiceNow in an Agile support team.',
      'Support work taught me what happens to code after you ship it, and why clear log messages and readable error text matter so much.',
      'It also made me much more careful about the error messages in my own projects.',
    ],
  },
  {
    slug: 'portfolio-site',
    name: 'This website',
    color: 'pink',
    image: null,
    line: 'Personal project, 2026',
    summary: 'The site you are looking at.',
    role: 'Personal project',
    date: '2026',
    tech: ['React 19', 'Vite 7', 'React Router 7', 'CSS'],
    url: 'https://github.com/UdayShishodia/Portfolio',
    body: [
      'My portfolio, built from scratch. Every project has its own colour, and green always means free.',
      'There is no Tailwind, UI kit or animation library. The drawings are SVG and everything that moves is plain CSS.',
    ],
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
