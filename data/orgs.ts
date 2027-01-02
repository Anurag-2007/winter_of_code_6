type Mentor = {
  name?: string;
  desc: string;
  discord?: string;
  email?: string;
  linkedin?: string;
};

type Project = {
  title: string;
  description: string;
  tech: string[];
  problemStatement?: string;
  focusArea?: string;
  contributionGuide?: string;
  githubLink?: string;
};

type Contact = {
  label: string;
  value: string;
  href?: string;
};

export type Org = {
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  website: string;
  chat: string;
  repo: string;
  email: string;
  focusAreas: string[];
  stats: { label: string; value: string }[];
  contacts: Contact[];
  mentors: Mentor[];
  projects: Project[];
};

export const orgs: Record<string, Org> = {
 
qcdevs: {
  name: "QC-Devs",
  tagline: "Open-source software for computational sciences.",
  description:
    "QC-Devs develops free, open-source, and cross-platform libraries for the computational sciences, focusing on theoretical and computational chemistry. Our goal is to make programming accessible to students and researchers, catalyze scientific collaborations, and promote sustainable software development. We also develop free and open-source educational materials through qc-edu.org, modernizing scientific education with hands-on computation and programming.",

  heroImage: "/orgs/QC Devs.png",

  website: "https://qcdevs.org",
  chat: "",
  repo: "https://github.com/theochem",
  email: "ayers@mcmaster.ca",

  focusAreas: [
    "Python",
    "Object-oriented Programming",
    "Numerical Algorithms",
    "Scientific Computing",
    "Quantum Chemistry",
  ],

  // No statistics were provided in the organisation proposal.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "qcdevs.org",
      href: "https://qcdevs.org",
    },
    {
      label: "GitHub",
      value: "github.com/theochem",
      href: "https://github.com/theochem",
    },
    {
      label: "Email",
      value: "ayers@mcmaster.ca",
      href: "mailto:ayers@mcmaster.ca",
    },
    {
      label: "Point of Contact",
      value: "Paul W. Ayers",
    },
    {
      label: "LinkedIn",
      value: "Paul W. Ayers",
      href: "https://www.linkedin.com/in/paul-ayers-800b8976/",
    },
  ],

  mentors: [
    {
      name: "Paul W. Ayers",
      desc:
        "Professor and Canada Research Chair in Theoretical Chemistry at McMaster University. Co-founder and steering committee member of QC-Devs. He has over 20 years of experience developing open-source software and approximately 400 scientific publications. His research focuses on the quantum many-body problem and numerical algorithms in computational sciences.",
      discord: "ayersp",
      email: "ayers@mcmaster.ca",
      linkedin: "https://www.linkedin.com/in/paul-ayers-800b8976/",
    },
    {
      name: "Farnaz Heidar-Zadeh",
      desc:
        "Assistant Professor and Bruce Mitchell Ignite Chair at Queen's University. Co-founder and steering committee member of QC-Devs. Her research focuses on machine-learning methods in quantum chemistry, molecular featurization, and applications in nanotechnology.",
      discord: "FarnazH",
      email: "farnaz.heidarzadeh@queensu.ca",
      linkedin:
        "https://www.linkedin.com/in/farnaz-heidar-zadeh-248bb1126/",
    },
    {
      name: "Toon Verstraelen",
      desc:
        "Professor at the Department of Physics and Astronomy and Center for Molecular Modelling, Ghent University. Co-founder and steering committee member of QC-Devs. His research includes molecular mechanics force field development, population analysis methods, and molecular dynamics.",
      email: "toon.verstraelen@ugent.be",
      linkedin: "https://www.linkedin.com/in/toonverstraelen/",
    },
    {
      name: "Esteban Vöringer-Martinez",
      desc:
        "Professor at the Department of Chemistry, Universidad de Concepción, Chile, and leader of the Max Planck International Laboratory for Computational Biophysical Chemistry. Co-founder and steering committee member of QC-Devs. His research focuses on enzymatic modelling, molecular dynamics, free-energy sampling, and multiscale modelling.",
      email: "estebanvohringer@qcmmlab.com",
      linkedin:
        "https://www.linkedin.com/in/esteban-v%C3%B6hringer-martinez-59607818/",
    },
    {
      name: "Marco Martínez-González",
      desc:
        "Postdoctoral Fellow at the Department of Chemistry, McMaster University. Senior developer at QC-Devs, maintainer of the GBasis package, and DevOps lead. His research interests include scientific software development, quantum chemistry, and data science.",
      discord: "marco-2023",
      email: "martm27@mcmaster.ca",
      linkedin:
        "https://www.linkedin.com/in/marco-mart%C3%ADnez-gonz%C3%A1lez-95576758/",
    },
    {
      name: "Michelle Richer",
      desc:
        "Postdoctoral Fellow at the Department of Mathematics, University of Ottawa. Senior developer at QC-Devs with four years of Google Summer of Code mentorship experience. She is an experienced multi-language developer working with C++, Python, Julia, Rust, and Fortran. Her research interests include mathematical chemistry, optimal transport, numerical algorithms, and efficient software libraries.",
      email: "michellericher93@gmail.com",
    },
    {
      name: "Carlos Castillo Orelana",
      desc:
        "Postdoctoral Fellow at the Department of Chemistry, Queen's University. Senior developer at QC-Devs with one year of Google Summer of Code mentorship experience. His research interests include quantum chemistry, molecular mechanics, and machine learning.",
      email: "carlos.c@queensu.ca",
    },
  ],

  projects: [
    {
      title: "Nested Molecular Integration Grids",

      description:
        "Add functionality to the Grid library for nested angular grids. The project uses grids with icosahedral symmetry as the foundation for creating semi-optimal nested grids for integration over a sphere. A stretch goal is to combine these angular grids with nested radial grids to create sparse, Smolyak-like quadrature.",

      tech: [
        "Python",
        "GitHub Actions",
        "Object-oriented Programming",
      ],

      problemStatement:
        "Add functionality to the Grid library for nested angular grids using icosahedral symmetry as the base. The second stage is to combine these angular grids with nested radial grids to create sparse quadrature grids. The main goal is to provide a more efficient way to perform numerical integration of molecular properties. The new functionality should remain compatible with existing numerical integration, differentiation, and interpolation methods in Grid.",

      focusArea:
        "Implementation and testing of numerical algorithms. Development of API (porcelain) to support the use of the new functionality. Writing documentation and tutorial notebooks.",

      contributionGuide:
        "Expected Outcomes:\n\n1. Implement nested icosahedral grids with various weights, including quadrature weights and area weights.\n2. Ensure differentiation, interpolation, and integration work with the new grids.\n3. Prototype their performance.\n4. Combine the grids with nested radial grids, such as midpoint or Clenshaw-Curtis grids, to create sparse grids for integration over a ball and over all real space.\n5. Write documentation and tutorial notebooks for the new functionality.\n\nStretch Goals:\n- Implement, test, and prototype sparse and/or pruned grids.\n- Develop nested grids into an adaptive protocol.\n\nNotes: An old pull request already exists and needs to be developed into a solid implementation. Some creativity is required when selecting grid degrees and weights.",

      githubLink: "https://github.com/theochem/grid/issues/362",
    },
  ],
},

  // Vacanza
 
vacanza: {
  name: "Open World Holidays Framework",
  tagline:
    "Making accurate, localized holiday data accessible to developers worldwide.",

  description:
    "Our mission is to create an open, standardized framework that empowers developers and organizations to seamlessly integrate culturally accurate holiday information into their applications. We aim to provide developers and businesses with accurate, localized, and multi-language holiday frameworks that celebrate the diversity of financial markets, countries, and regions.",

  heroImage: "/past-orgs/HolidaysFramework.webp",

  website: "https://github.com/vacanza/holidays/",
  chat: "",
  repo: "https://github.com/vacanza/holidays",
  email: "arkadii.yakovets@gmail.com",

  focusAreas: [
    "Python",
    "pytest",
    "Holiday Data Accuracy",
    "Localization",
    "Technical Writing",
    "Performance Optimization",
  ],

  // No organisation statistics were supplied.
  stats: [],

  contacts: [
    {
      label: "GitHub",
      value: "github.com/vacanza/holidays",
      href: "https://github.com/vacanza/holidays/",
    },
    {
      label: "Email",
      value: "arkadii.yakovets@gmail.com",
      href: "mailto:arkadii.yakovets@gmail.com",
    },
    {
      label: "Point of Contact",
      value: "Arkadii Yakovets",
    },
    {
      label: "LinkedIn",
      value: "Arkadii Yakovets",
      href: "https://www.linkedin.com/in/arkid15r/",
    },
  ],

  mentors: [
    {
      name: "Arkadii Yakovets",
      desc: "Project leader at Open World Holidays Framework. Point of Contact for the organisation.",
      email: "arkadii.yakovets@gmail.com",
      linkedin: "https://www.linkedin.com/in/arkid15r/",
    },
    {
      name: "Panpakorn Siripanich",
      desc: "Project leader at Open World Holidays Framework.",
      linkedin:
        "https://th.linkedin.com/in/panpakorn-siripanich-073650193",
    },
    {
      name: "Serhii Murza",
      desc: "Project leader at Open World Holidays Framework.",
      linkedin: "https://www.linkedin.com/in/jhellico",
    },
  ],

  projects: [
    {
      title: "Open World Holidays Framework",

      description:
        "A fast, efficient Python library for generating country- and subdivision-specific sets of government-designated holidays on the fly. It aims to determine whether a specific date is a holiday as quickly and flexibly as possible.",

      tech: ["Python", "pytest"],

      problemStatement:
        "Our mission is to create an open, standardized framework that empowers developers and organizations to seamlessly integrate culturally accurate holiday information into their applications. We aim to provide developers and businesses with accurate, localized, and multi-language holiday frameworks that celebrate the diversity of financial markets, countries, and regions.",

      focusArea:
        "Multiple focus areas:\n\n• Entity holidays accuracy improvement\n• Holiday names localization\n• Documentation and technical writing\n• Performance optimization",

      contributionGuide:
        "Students can contribute to any open and available-for-work issues in the repository:\n\nhttps://github.com/vacanza/holidays/issues\n\nNew issues are also welcome, subject to approval. Accepted issues will receive a WoC 6.0 label for easy identification. The organisation will also help students develop meaningful and realistic projects and milestones.",

      githubLink: "https://github.com/vacanza/holidays/issues",
    },
  ],
},

//kalamio

kalamio: {
  name: "Kalamio",
  tagline: "An open-source publishing platform for every voice.",

  description:
    "Kalamio is the open-source publishing platform for every voice, live at kalamio.com. Writers get a distraction-free editor, publications, followers, comments and analytics, and readers get a clean, fast reading experience. Kalamio already covers the core of publishing: writing, publications, a feed, comments, messages and reading stats. To grow, it needs larger systems that a small team cannot build alone: real search, better recommendations, writing together, tools that keep the community safe, email that reaches readers, offline use and more than one language. Each idea below builds one of these systems end to end and ships in a Kalamio release.",

  heroImage: "/orgs/Kalamio.png",

  website: "https://kalamio.com",
  chat: "https://kalamio.com/discord",
  repo: "https://github.com/kalamiohq/kalamio",
  email: "harish@kalamio.com",

  focusAreas: [
    "Full-stack engineering",
    "Search and recommendations",
    "Real-time collaboration",
    "Trust and safety",
    "Email",
    "Offline-first web apps",
    "Internationalisation",
  ],

  // No verified organisation statistics provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "kalamio.com",
      href: "https://kalamio.com",
    },
    {
      label: "GitHub",
      value: "github.com/kalamiohq",
      href: "https://github.com/kalamiohq/kalamio",
    },
    {
      label: "Discord",
      value: "Join Community",
      href: "https://kalamio.com/discord",
    },
    {
      label: "LinkedIn",
      value: "Kalamio",
      href: "https://linkedin.com/company/kalamio",
    },
    {
      label: "Email",
      value: "harish@kalamio.com",
      href: "mailto:harish@kalamio.com",
    },
  ],

  mentors: [
    {
      name: "Harish Sehlangia",
      desc:
        "Founder and maintainer of Kalamio. Mentors the whole Kalamio project: all seven ideas, and proposals for your own idea.",
      discord: "harishsehlangia",
      email: "harish@kalamio.com",
      linkedin: "https://linkedin.com/in/harishsehlangia",
    },
    {
      name: "Himanshu Sehlangia",
      desc:
        "Co-founder and maintainer of Kalamio. Mentors the whole Kalamio project: all seven ideas, and proposals for your own idea.",
      discord: "himanshu82817",
      email: "himanshu82817@gmail.com",
      linkedin: "https://linkedin.com/in/himanshu82817",
    },
  ],

  projects: [
    {
      title: "Kalamio Search",

      description:
        "A real search engine for articles, writers, publications and topics: fast, typo-tolerant and filterable.",

      tech: [
        "Node.js",
        "Express",
        "MongoDB",
        "Meilisearch",
        "Typesense",
        "React",
        "Docker",
      ],

      problemStatement:
        "Search today only matches article titles with a case-insensitive regular expression. It misses words in the article body, fails on small typos and cannot rank results. This idea adds a dedicated, self-hostable search engine. Articles (title, subtitle, body text and tags), writers and publications are indexed, and the index stays in sync when content is published, edited, unpublished or deleted, with a backfill script for existing content. Results are ranked by relevance and freshness, with search-as-you-type, filters by topic, writer, publication and date, and highlighted snippets. If the search engine is unavailable, Kalamio falls back to its current MongoDB search.",

      focusArea:
        "Search systems, indexing pipelines, API design, the frontend search experience and DevOps.",

      contributionGuide:
        "Expected outcomes:\n1. A search service in Docker Compose, with an indexing module and a backfill script.\n2. Real-time index updates that respect drafts, private profiles and blocked users.\n3. A new search API and results page with filters, highlighted matches and instant results.\n4. Relevance tests on a fixed set of queries, and setup documentation for self-hosters.\n\nStretch goals:\n• Search analytics, such as queries that return no results.\n• Synonyms and Hindi-language search.\n\nWhere to start:\nSearch lives in server/controllers/post.controller.js (searchPosts and searchPostsCount). The Docker setup in the repository runs the full stack locally, so a search engine can be added as one more service.",

      githubLink: "https://github.com/kalamiohq/kalamio",
    },

    {
      title: "Kalamio Discover",

      description:
        "A recommendation engine that ranks the For You feed by what each reader actually reads.",

      tech: [
        "Node.js",
        "MongoDB aggregation",
        "Redis",
        "React",
        "data analysis",
      ],

      problemStatement:
        "The feed is currently sorted by publish date. Kalamio already records the signals a recommender needs: individual read events, daily read stats, likes, follows, bookmarks and article tags. This idea builds a two-stage recommender. Candidate generation gathers articles from followed writers and publications, the reader's favourite topics, what is popular among the people they follow, and fresh articles. A ranking step scores them by engagement, how far people read, topic match, freshness and variety. New readers pick topics during onboarding, each feed item can show a reason such as \"Because you follow ...\", and readers can mark an article as not interesting. Feeds are precomputed and cached in Redis so they stay fast.",

      focusArea:
        "Recommender systems, data pipelines, performance engineering, evaluation and reader privacy.",

      contributionGuide:
        "Expected outcomes:\n1. Candidate generation and ranking behind a feature flag, alongside the current feed.\n2. Offline evaluation that replays past read events and compares the new ranking with the date-sorted feed.\n3. Topic onboarding for new readers, feed reasons, and \"Not interested\" feedback.\n4. Cached feeds with a clear latency target, tests, and documentation of which signals are used.\n\nStretch goals:\n• Learn ranking weights from reader feedback.\n• Use the same engine to recommend articles in email digests.\n\nWhere to start:\nRead events and stats are in server/Schema/ReadEvent.js and DailyReadStats.js, likes and follows in Like.js and Follow.js, and the feed in server/controllers/feed.controller.js.",

      githubLink: "https://github.com/kalamiohq/kalamio",
    },

    {
      title: "Real-time Co-Authoring",

      description:
        "Let several writers edit the same draft at the same time, with live cursors, roles and version history.",

      tech: [
        "React",
        "TipTap",
        "Yjs",
        "Socket.IO",
        "Redis",
        "MongoDB",
      ],

      problemStatement:
        "Every draft has a single author, and each publication has a single owner. This idea adds co-authoring. Writers can invite co-authors to a draft, and publications gain editor and writer roles. Collaborative editing uses Yjs with TipTap's collaboration extensions, carried over Kalamio's existing Socket.IO server and Redis adapter. Writers see who else is in the draft, with live cursors. The shared document is saved alongside the HTML that Kalamio renders, a version history lets writers restore earlier versions, and published articles credit every author.",

      focusArea:
        "Real-time systems, CRDTs, rich-text editor engineering and permissions.",

      contributionGuide:
        "Expected outcomes:\n1. Roles and invitations for drafts and publications (owner, editor, writer).\n2. Live collaborative editing with presence and cursors that survives reconnects and short offline periods.\n3. Saved collaborative state with regular snapshots, and a version history panel with restore.\n4. Bylines with several authors on published articles, and tests for concurrent edits.\n\nStretch goals:\n• Suggestions and comments inside drafts.\n• An editorial workflow: submit a draft to a publication, then review and approve it.\n\nWhere to start:\nThe editor is built on TipTap (frontend/src/components/editor), drafts already autosave, and Socket.IO runs with the Redis adapter for notifications and messages. Publications are defined in server/Schema/Publication.js.",

      githubLink: "https://github.com/kalamiohq/kalamio",
    },

    {
      title: "Trust and Safety",

      description:
        "Reporting, a moderation dashboard and spam defences, so Kalamio stays safe as it grows.",

      tech: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Redis",
        "AI moderation",
      ],

      problemStatement:
        "Kalamio has blocking and privacy controls, but readers cannot report an article, comment, message or account, and there are no tools for moderators. This idea adds a report option wherever content appears, with categories and an optional note. Moderators get a queue and dashboard to filter, assign and act on reports: hide content, warn, suspend or dismiss, with every action written to Kalamio's audit log. Affected users get a notice and can appeal. New accounts get spam defences such as rate limits and checks for links and duplicate content, and AI-assisted triage reuses the moderation check in Kalamio's AI guardrails to bring severe reports to the top.",

      focusArea:
        "Full-stack product engineering, security, admin tooling and policy enforcement.",

      contributionGuide:
        "Expected outcomes:\n1. A report model, API and report buttons on articles, short posts, comments, messages and profiles.\n2. A role-based moderator dashboard with the queue, actions and an audit trail.\n3. Notices, appeals and enforcement (hidden content, suspensions) that apply across the feed, search and notifications.\n4. Spam checks with tests, and a moderation guide for maintainers.\n\nStretch goals:\n• Trust levels for new accounts that unlock features over time.\n• A public transparency report.\n\nWhere to start:\nBlocking lives in server/Schema/BlockedUser.js, security events go through server/middleware/auditLogger.js, the AI moderation check is in server/services/ai/guardrails.js, and the API already uses express-rate-limit.",

      githubLink: "https://github.com/kalamiohq/kalamio",
    },

    {
      title: "Kalamio Newsletters",

      description:
        "Deliver Kalamio to readers' inboxes: newsletters from writers and publications, reading digests, and email notifications.",

      tech: [
        "Node.js",
        "Express",
        "MongoDB",
        "Redis",
        "HTML email",
        "Resend",
      ],

      problemStatement:
        "Readers can follow writers and subscribe to publications, but nothing reaches them outside Kalamio: there are no emails for new articles, and none for comments, replies or mentions (issue #74). This idea adds an email layer. Writers and publications can send new articles to their subscribers as newsletters, readers can choose a daily or weekly digest of what they follow, and comments, replies and mentions trigger notification emails. Every email respects the reader's settings and has a one-click unsubscribe link, and sending runs through a background job queue with batching, retries and rate limits.",

      focusArea:
        "Backend systems, background jobs, email rendering and deliverability, and user preferences.",

      contributionGuide:
        "Expected outcomes:\n1. A Redis-backed job queue for email, with batching, retries and rate limits.\n2. Newsletters for writers and publications, with articles rendered well in email clients.\n3. Daily and weekly digests, plus notification emails for comments, replies and mentions (#74), each with settings and one-click unsubscribe.\n4. Tests and documentation, including email setup for self-hosters.\n\nStretch goals:\n• Scheduled sending for newsletters.\n• Privacy-friendly open and click counts for writers.\n\nWhere to start:\nEmail sending lives in server/services/email.service.js, which already has branded HTML and plain-text templates. Publication subscriptions are in server/Schema/Subscription.js, and notification settings are handled by server/routes/settings.routes.js.",

      githubLink: "https://github.com/kalamiohq/kalamio/issues/74",
    },

    {
      title: "Kalamio Offline",

      description:
        "Make Kalamio an installable app that works offline: read saved articles and write drafts without a connection, then sync when back online.",

      tech: [
        "React",
        "Vite",
        "Service Workers",
        "IndexedDB",
        "Workbox",
        "Web Push",
      ],

      problemStatement:
        "Kalamio needs a live connection for everything. Readers on patchy mobile networks lose articles mid-read, and writers lose their flow when the connection drops. This idea turns Kalamio into a progressive web app: a web app manifest so it can be installed, a service worker that caches the app shell and recently read articles, offline reading for bookmarks and collections, and offline drafting, where edits are stored locally and synced when the connection returns, with clear handling when the same draft changed elsewhere.",

      focusArea:
        "Frontend architecture, service workers, caching strategies, offline data sync and performance.",

      contributionGuide:
        "Expected outcomes:\n1. An installable app with a web app manifest, icons and an app-shell service worker.\n2. Offline reading of recently read, bookmarked and collected articles, within sensible storage limits.\n3. Offline drafting with background sync and conflict handling.\n4. Lighthouse checks for installability and performance in CI, and documentation.\n\nStretch goals:\n• Web Push notifications, so readers hear about replies without an open tab.\n• \"Save for offline\" for whole collections.\n\nWhere to start:\nThe frontend is a Vite and React app (frontend/src) that already includes the idb package for IndexedDB. App icons are in frontend/public, but there is no web app manifest or service worker yet.",

      githubLink: "https://github.com/kalamiohq/kalamio",
    },

    {
      title: "Kalamio in Every Language",

      description:
        "Make all of Kalamio available in several languages, including right-to-left scripts, with a community translation workflow.",

      tech: [
        "React",
        "i18next",
        "Node.js",
        "CSS logical properties",
        "Weblate",
      ],

      problemStatement:
        "Kalamio's interface is English-only, with text hard-coded across the frontend and in server emails (issue #75). This idea sets up internationalisation end to end: all interface text moves into translation files, readers get a language switcher and automatic language detection, and dates, numbers and plurals follow the reader's locale. Server emails are translated too. The layout moves to CSS logical properties so right-to-left languages such as Arabic and Urdu work properly. A community translation workflow, for example with Weblate, lets volunteers keep translations up to date, starting with a complete Hindi translation.",

      focusArea:
        "Frontend architecture, internationalisation and localisation, right-to-left layout, and contributor tooling.",

      contributionGuide:
        "Expected outcomes:\n1. An i18n library with all interface text extracted, plus a check that flags new hard-coded strings.\n2. A language switcher, language detection, and locale-aware dates, numbers and plurals.\n3. Right-to-left layout support and translated emails.\n4. A complete Hindi translation, and a guide for adding languages through the translation platform.\n\nStretch goals:\n• Language tags on articles, so readers can filter their feed by language.\n• Localised link previews and search pages.\n\nWhere to start:\nIssue #75 describes the first steps. Interface text lives in the React components under frontend/src, and emails are built in server/services/email.service.js.",

      githubLink: "https://github.com/kalamiohq/kalamio/issues/75",
    },

    {
      title: "Propose your own idea",

      description:
        "Have a different idea for Kalamio? We welcome proposals for your own idea too.",

      tech: [
        "React",
        "Vite",
        "Tailwind CSS",
        "TipTap",
        "Node.js",
        "Express",
        "MongoDB",
        "Redis",
        "Socket.IO",
        "Docker",
      ],

      problemStatement:
        "Have a different idea for Kalamio? We welcome proposals for your own idea too. Before writing one, open a GitHub issue or start a thread on our Discord to describe the idea, so a mentor can help you shape its scope and milestones. A strong idea solves a real problem for Kalamio's readers or writers, fits the Winter of Code timeline, and can ship in a Kalamio release. Areas we would love to see include a public API with webhooks, scheduled publishing and article series, and accessibility improvements across the app. An accepted idea of your own is part of the Kalamio project, with the same timeline and mentors.",

      focusArea:
        "Full-stack engineering, search and recommendations, real-time collaboration, trust and safety, email, offline-first web apps and internationalisation.",

      contributionGuide:
        "How proposals work:\n• Pick one idea from the list below, or propose your own, and write one proposal for it. Each idea is for one student, and there are no group proposals. We can accept several students in the Kalamio project, each owning a different idea.\n• If more than one student proposes the same idea, we select one proposal for it, so read every idea before you choose.\n• We select the strongest proposals, as many as our mentors can guide well.\n• A strong proposal shows that you have run Kalamio locally, explains your design, and splits the work into weekly milestones that fit the timeline at the end of this document.\n\nTimeline (Winter of Code 6.0):\n• Ideation (10-31 Jan 2027): Run Kalamio locally, merge one good first issue, and write a design proposal for their idea, agreed with a mentor.\n• Coding, part 1 (1-21 Feb 2027): The data model and core backend, merged behind a feature flag.\n• Coding, part 2 (22 Feb - 15 Mar 2027): The full feature with its interface, tests and documentation, with weekly updates on Discord.\n• Evaluation (16 Mar - 7 Apr 2027): Final review, the feature shipped in a Kalamio release, and mentor evaluation.",

      githubLink: "https://github.com/kalamiohq/kalamio",
    },
  ],
},


//tavotto

tavotto: {
  name: "Tavotto",
  tagline: "Making AI-drawn and script-drawn scientific figures publication-ready.",

  description:
    "Tavotto is a free, open-source desktop tool that makes AI-drawn and script-drawn scientific figures publication-ready. It opens a matplotlib figure and lets researchers edit titles, legends, curves and layout on a canvas without touching the script, while checking the result against publication requirements before export.",

  heroImage: "/orgs/Tavotto.png",

  website: "https://www.tavotto.com",
  chat: "",
  repo: "https://github.com/Tavotto/Tavotto",
  email: "hello@tavotto.com",

  focusAreas: [
    "Python",
    "Matplotlib",
    "NumPy",
    "pandas",
    "Scientific Visualization",
    "Reproducible Scientific Plotting",
    "Open Data",
    "Data Licensing",
    "Technical Writing",
    "Git & GitHub",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "tavotto.com",
      href: "https://www.tavotto.com",
    },
    {
      label: "GitHub",
      value: "github.com/Tavotto/Tavotto",
      href: "https://github.com/Tavotto/Tavotto",
    },
    {
      label: "Figure Gallery",
      value: "github.com/Tavotto/figure-gallery",
      href: "https://github.com/Tavotto/figure-gallery",
    },
    {
      label: "Email",
      value: "hello@tavotto.com",
      href: "mailto:hello@tavotto.com",
    },
    {
      label: "Point of Contact",
      value: "Jiaqi Wan",
    },
    {
      label: "LinkedIn",
      value: "Jiaqi Wan",
      href: "https://www.linkedin.com/in/jiaqi-wan-948927356/",
    },
  ],

  mentors: [
    {
      name: "Jiaqi Wan",
      desc:
        "Founder and maintainer of Tavotto, an open-source editor that helps researchers turn script-drawn figures into publication-ready ones. He will review proposals during community bonding, guide students during the coding phase, provide weekly updates and complete the final evaluation.",
      email: "hello@tavotto.com",
      linkedin: "https://www.linkedin.com/in/jiaqi-wan-948927356/",
    },
  ],

  projects: [
    {
      title: "Tavotto Figure Gallery: Publication-ready figures from open data",

      description:
        "Build a gallery of publication-ready scientific figures using openly licensed datasets. Each figure is stored in its own folder and includes a runnable matplotlib script, the finished figure, and an English walkthrough documenting the improvements made for publication.",

      tech: [
        "Python",
        "Matplotlib",
        "NumPy",
        "pandas",
        "Markdown",
        "Git",
        "GitHub",
      ],

      problemStatement:
        "Researchers spend a lot of time turning plots into figures that meet journal requirements, including readable font sizes, sensible legend placement, consistent multi-panel layouts, correct column widths and colour-blind-safe colours. Good, reusable examples of this last mile are scattered and rarely come with open data and a runnable script. The gallery collects such examples, one figure per folder, each built from openly licensed data and documented step by step.",

      focusArea:
        "Reproducible scientific plotting, open data and data licensing, scientific visualization, Python scripting, technical writing, code review and gallery development.",

      contributionGuide:
        "Each student owns one or two scientific fields, such as climate, ecology, public health, chemistry or physics. For each figure, students are expected to:\n\n1. Find an openly licensed dataset and record its source and licence.\n2. Write a clean, self-contained matplotlib script that draws the raw figure.\n3. Finish the figure in Tavotto and export it with a publication profile.\n4. Write an English walkthrough explaining what the raw output gets wrong for publication and what was changed.\n\nStudents may also improve the gallery itself through an index page, consistent styling of walkthroughs, and a check that runs every figure.py in CI.\n\nMilestones (Winter of Code 6.0):\n\n• Proposal writing (10–20 Jan): Choose a field and list three to five candidate figures with their open data sources.\n• Community bonding (25–31 Jan): Set up Tavotto, complete the entry template with one simple figure, and agree on the final list.\n• Coding phase, first half (1–21 Feb): Complete two to three entries per student, reviewed and merged.\n• Coding phase, second half (22 Feb–15 Mar): Complete two to three more entries, along with one gallery-wide improvement such as an index page or CI check.\n• Evaluation (16–31 Mar): Final review of merged entries and walkthrough quality.\n\nExpected Outcome: 15–30 reviewed, runnable, openly licensed figure entries across several fields, each with an English walkthrough.\n\nGetting Started:\nThe repository includes a README, contributing guide, entry template and starter issues labelled good first issue.",

      githubLink: "https://github.com/Tavotto/figure-gallery",
    },
  ],
},

urBackend: {
  name: "urBackend",
  tagline: "A MongoDB-native Backend-as-a-Service built for developers.",

  description:
    "urBackend is an open-source, MongoDB-native Backend-as-a-Service (BaaS) that gives developers a unified REST API, RLS-based authorization, and a dashboard, while letting them bring their own MongoDB (BYODB), so user data never touches urBackend's servers.",

  heroImage: "/orgs/urBackend.png",

  website: "https://urbackend.in",
  chat: "https://discord.gg/CXJjvJkNWn",
  repo: "https://github.com/geturbackend/urBackend",
  email: "yash@urbackend.in",

  focusAreas: [
    "Node.js",
    "TypeScript",
    "React",
    "MongoDB",
    "Backend Development",
    "REST APIs",
    "Model Context Protocol (MCP)",
    "OpenAPI",
    "Docker",
    "DevOps",
    "Frontend SDK Development",
    "Developer Experience",
    "AI Integration",
    "Self-Hosting",
    "Accessibility",
  ],

  stats: [],

  contacts: [
    {
      label: "Website",
      value: "urbackend.in",
      href: "https://urbackend.in",
    },
    {
      label: "Documentation",
      value: "docs.urbackend.in",
      href: "https://docs.urbackend.in/introduction",
    },
    {
      label: "GitHub",
      value: "github.com/geturbackend/urBackend",
      href: "https://github.com/geturbackend/urBackend",
    },
    {
      label: "Discord",
      value: "urBackend Community",
      href: "https://discord.gg/CXJjvJkNWn",
    },
    {
      label: "Email",
      value: "yash@urbackend.in",
      href: "mailto:yash@urbackend.in",
    },
    {
      label: "Point of Contact",
      value: "Yash Pouranik",
    },
    {
      label: "LinkedIn",
      value: "Yash Pouranik",
      href: "https://www.linkedin.com/in/yash-pouranik30",
    },
  ],

  mentors: [
    {
      name: "Yash Pouranik",
      desc:
        "Founder and Maintainer of urBackend. He will mentor the MCP Server and OpenAPI Spec project, along with the React SDK v2 project, providing proposal reviews, coding guidance, weekly check-ins and final evaluation.",
      email: "yash@urbackend.in",
      linkedin: "https://www.linkedin.com/in/yash-pouranik30",
    },
    {
      name: "Nitin Kumar Yadav",
      desc:
        "Maintainer of urBackend. He will primarily mentor the Self-Hosting and Zero-Cloud Dev Mode project, with secondary mentoring responsibilities for the React SDK v2 project. He will provide proposal reviews, coding guidance, weekly check-ins and final evaluation.",
      email: "nitinyadav8675@gmail.com",
      linkedin: "https://www.linkedin.com/in/nitin-kumar-yadav-engine",
    },
  ],

  projects: [
    {
      title: "urBackend MCP Server + OpenAPI Spec",

      description:
        "Build an OpenAPI 3.1 specification for urBackend's public API and develop an official, read-only-by-default Model Context Protocol (MCP) server. The MCP server will allow AI-assisted development tools to inspect project collections, schemas and RLS modes, and run dry-run queries, with secret masking and explicit write confirmation safeguards.",

      tech: [
        "Node.js",
        "TypeScript",
        "Zod",
        "MCP SDK",
        "OpenAPI 3.1",
        "REST APIs",
        "Git",
        "GitHub",
      ],

      problemStatement:
        "urBackend's public-api has no machine-readable API contract (no OpenAPI/Swagger spec found in the repo), and no official MCP server exists yet, even though packages/common already uses Zod for most request validation and the CLI's generate command already turns schemas into typed .d.ts files. Supabase and Neon have official MCP servers for AI-native IDEs (Cursor, Claude Code, Windsurf); urBackend does not. This blocks AI-assisted development against urBackend and is also a prerequisite for a future Mobile SDK.",

      focusArea:
        "Backend API contracts, developer experience tooling and AI integration.",

      contributionGuide:
        "Students are expected to:\n\n1. Generate an OpenAPI 3.1 spec for public-api routes by reusing existing Zod schemas (@asteasolutions/zod-to-openapi) for Auth, Mail and Schema endpoints, and manually annotate dynamic /:collectionName CRUD routes and their RLS-dependent auth rules (pk_live_ vs sk_live_).\n2. Build sdks/urbackend-mcp: a read-only-by-default MCP server exposing tools to inspect project collections, schemas and RLS modes, and run dry-run (read-only) queries, reusing logic from the CLI's generate / pull commands.\n3. Add secret-masking and an explicit write-confirmation flag before any write tool is ever exposed.\n4. Add integration tests and a setup guide for Cursor, Claude Code and Antigravity.\n\nMilestones (Winter of Code 6.0):\n\n• Weeks 1–4: OpenAPI spec for Auth, Schema and Mail routes (Zod-derived), with manual annotation for Data CRUD routes.\n• Weeks 5–9: sdks/urbackend-mcp skeleton with read-only tools (list collections, get schema, get RLS mode, dry-run query) and secret masking.\n• Weeks 10–12: Tests, setup documentation and example client configuration.\n\nNot in scope: Write-capable MCP tools, webhook-delivery diagnosis tool (future work), and full per-project dynamic OpenAPI generation at runtime.\n\nQualifying task: Submit a PR adding one Zod-derived OpenAPI schema for an existing Auth route (e.g. /api/userAuth/signup).",

      githubLink: "https://github.com/geturbackend/urBackend",
    },
    {
      title: "urBackend React SDK v2",

      description:
        "Improve the existing urBackend React SDK with a consistent CSS-variable-based theming system, Next.js App Router-safe session handling, improved hook ergonomics, expanded test coverage and a v1 to v2 migration guide.",

      tech: [
        "TypeScript",
        "React 17+",
        "Vitest",
        "tsup",
        "CSS",
        "Next.js",
        "Git",
        "GitHub",
      ],

      problemStatement:
        "@urbackend/react (v0.2.7) already ships useAuth, useUser, useDb, useStorage, UrAuth, UrUserButton, ProtectedRoute and GuestRoute, but all styling is inline React.CSSProperties with no theming system in UrUserButton (hardcoded colors), no Next.js/SSR-safe session handling, and only 2 test files. The backend already supports session listing/revocation internally (session.manager.js, admin routes in dashboard-api) but has no end-user-facing endpoint, so a full session-management UI is out of reach this cycle.",

      focusArea:
        "Frontend SDK development, developer experience and accessibility.",

      contributionGuide:
        "Students are expected to:\n\n1. Add a consistent theming system (CSS variables) across UrAuth and UrUserButton. Currently only UrAuth supports theme / colors / branding.\n2. Add a Next.js App Router-safe session helper (cookie-based, no window / localStorage dependency), as the SDK currently hard-depends on browser APIs.\n3. Expand hook ergonomics with consistent loading/error states and auto token refresh, and expand test coverage beyond the current 2 files.\n4. Write a v1 → v2 migration guide.\n\nMilestones (Winter of Code 6.0):\n\n• Weeks 1–3: Theming system across both components and tests.\n• Weeks 4–7: Next.js SSR-safe session helper and example.\n• Weeks 8–10: Hook cleanup, expanded test suite and migration guide.\n\nNot in scope: MFA, end-user session list/revoke UI (blocked on a new backend endpoint), and Storybook.\n\nNote for mentors: GET/DELETE /api/userAuth/sessions is a small addition (2 backend files: userAuth.js + userAuth.controller.js), since getUserActiveSessions / revokeSessionChain already exist. If a mentor ships that endpoint before the program starts, session UI can be added as a stretch goal.\n\nQualifying task: Submit a PR adding CSS-variable theming to UrUserButton matching UrAuth's existing colors prop shape.",

      githubLink: "https://github.com/geturbackend/urBackend",
    },
    {
      title: "urBackend Self-Hosting & Zero-Cloud Dev Mode",

      description:
        "Improve urBackend's self-hosting experience by completing Docker Compose configuration, introducing environment-driven configuration, adding local storage and email adapters, validating environment variables at startup, and providing a self-hosting guide with CI smoke tests.",

      tech: [
        "Docker",
        "Docker Compose",
        "Node.js",
        "Zod",
        "MongoDB",
        "Redis",
        "DevOps",
        "Git",
        "GitHub",
      ],

      problemStatement:
        "docker-compose.yml is missing apps/consumer and apps/python-service (both optional for core auth/CRUD, but undocumented as such), frontend build args hardcode http://localhost:*, and 10 source files hardcode urbackend.in emails/URLs as fallbacks. Storage (Supabase) and Email (Resend) are called directly with no local/offline adapter, so a fresh contributor or self-hoster needs external Supabase + Resend accounts just to test signup/OTP flows locally.",

      focusArea:
        "DevOps, backend configuration and developer experience.",

      contributionGuide:
        "Students are expected to:\n\n1. Add apps/consumer and apps/python-service to docker-compose.yml as optional profiles (both are non-core: exports and AI features respectively).\n2. Replace hardcoded localhost build args with configurable values; replace hardcoded urbackend.in emails/URLs across 10 source locations with environment-driven configuration.\n3. Add a local filesystem storage adapter as a drop-in alternative to the direct Supabase calls in storage.manager.js.\n4. Add a local console/JSON mail-catcher as a drop-in alternative to the direct Resend calls in emailService.js.\n5. Add startup environment validation with clear error messages for missing feature-gated variables.\n6. Write/update the self-hosting guide and add a CI smoke test that brings the stack up and hits /api/health.\n\nMilestones (Winter of Code 6.0):\n\n• Weeks 1–4: Docker Compose completeness (consumer + python-service as optional profiles), config-driven URLs and environment validation.\n• Weeks 5–9: Local storage adapter and local mail-catcher adapter (feature-gated fallback to Supabase/Resend).\n• Weeks 10–12: Self-hosting guide, CI smoke test and cleanup of remaining hardcoded urbackend.in strings.\n\nNot in scope: Helm chart, ub dev one-command emulator, ub diff / ub migrate schema migrations (future work).\n\nQualifying task: Submit a PR adding apps/consumer as an optional profile in docker-compose.yml.",

      githubLink: "https://github.com/geturbackend/urBackend",
    },
  ],
},

c4punks: {
  name: "c4punks",
  tagline: "",
  description:
    "c4punks is an independent open-source systems programming collective building high-performance, deterministic software in plain C (C17). The organisation maintains an integrated systems ecosystem spanning modern web and protocol servers, deterministic memory and scheduling runtimes, retro terminal communication servers, minimalist text editors, and next-generation C-ABI compatible languages.",

  heroImage: "/orgs/C4PUNKS.png",
  website: "https://c4punks.github.io",
  chat: "",
  repo: "https://github.com/c4punks",
  email: "",

  focusAreas: [],

  stats: [],

  contacts: [
    {
      label: "Website",
      value: "https://c4punks.github.io",
      href: "https://c4punks.github.io",
    },
  ],

  mentors: [
    {
      name: "Lee Yunjin",
      desc: "Lead Mentor for CWIST (including homebrew-cwist), and Primary Mentor for libttak, SSH-Chatter, Namo and Margo. GitHub: @gg582, Email: gzblues61@daum.net.",
      email: "gzblues61@daum.net",
    },
    {
      name: "Bhumika Gurav",
      desc: "Co-Mentor for CWIST (including homebrew-cwist). GitHub: @Bhumika-1432006, Email: guravbhumika808@gmail.com.",
      email: "guravbhumika808@gmail.com",
    },
    {
      name: "DPS0340",
      desc: "Co-Mentor for CWIST (including homebrew-cwist). GitHub: @DPS0340, Email: optional.int@kakao.com.",
      email: "optional.int@kakao.com",
    },
  ],

  projects: [
    {
      title: "CWIST (including homebrew-cwist)",
      description: `Project 1: CWIST (including homebrew-cwist)

- Project Name: CWIST (C Web development Is Still Trustworthy)
- Tech Stack:
  - Languages: C (C17 standard), Shell (Bash), Ruby (Homebrew packaging formulas in homebrew-cwist), WebAssembly / WAT / WIT (wasm32-wasip2, Emscripten).
  - Build Systems & Tools: GNU Make, GCC, Clang, CMake, pkg-config, Wasmtime, jco, wasi-sdk, Doxygen, wrk.
  - Vendored & Linked Libraries: BoringSSL (TLS 1.3, ECH, hybrid post-quantum X25519MLKEM768), lsquic (QUIC & HTTP/3 engine), SQLite3 (embedded database engine & connection pool), libcurl (HTTP client), zlib (compression middleware), cJSON, multipart-parser-c, uriparser, usrsctp (WebRTC DataChannels), libttak (deterministic runtime integration, token-bucket rate limiter), mbedTLS & raw-lwIP (bare-metal embedded targets).
  - Platforms & Architectures: Linux (io_uring, epoll), macOS & BSD (kqueue), WASI 0.2 (wasm32-wasip2), Browser Service Worker, Bare-metal ARM Cortex-M (STM32F769I-DISCO, NUCLEO-H743ZI2).
- Detailed Project Description:
  - Problem Statement: Modern web application backends are frequently burdened by heavy garbage-collected runtimes or multi-gigabyte interpreted stacks that obscure memory ownership, induce unpredictable tail latency, and rely on external reverse proxies (e.g., NGINX, Envoy) to terminate modern protocols. In contrast, writing web services in classic C has traditionally required assembling disparate low-level socket loops, managing fragile memory allocations manually, and lacking support for modern protocols (HTTP/2, HTTP/3/QUIC, WebSocket, WebRTC) or edge/bare-metal deployment targets.
  - Focus Areas:
    - Native multi-protocol termination (HTTP/1.1, HTTP/2, HTTP/3/QUIC, WebSocket, WebRTC DataChannels, gRPC client/server, Alt-Svc negotiation) within a single binary.
    - High-throughput asynchronous I/O architectures (C1M event-driven reactor with io_uring, epoll, and kqueue multiplexing versus an opt-in classic thread-per-connection pool).
    - Edge, Browser, and Embedded execution (compiling identical handler logic to native Linux/macOS, wasm32-wasip2 under Wasmtime using wasi:sockets, browser Service Workers via Emscripten, and bare-metal STM32 microcontrollers via raw-lwIP).
    - Embedded data persistence and security (SQLite3 ORM with _Generic query macros, CSRF protection, Aho-Corasick WAF-lite, Redis/NATS durable queues).
    - Packaging and distribution (homebrew-cwist tap management, semantic versioning formulas, LTS backports, static library linking compliance).
  - Student Contribution Guide (Idea Page):
    - Starter Tasks:
      - Write end-to-end integration test cases using cwist_test_client for HTTP status edge cases and malformed header inputs.
      - Extend OpenAPI 3.0 schema generation (cwist_app_enable_swagger) for complex nested JSON request/response models.
      - Add automated verification blocks (test do ... end) in homebrew-cwist formulas.
    - Potential Features & Improvements:
      - Port and validate bare-metal embedded CWIST support on STM32F429I-DISCO boards using raw-lwIP and bounded streaming responses.
      - Expand the WebRTC DataChannel browser interop test suite against headless Firefox and Chromium.
      - Implement enhanced gRPC client channel telemetry and custom retry backoff policies based on gRFC A6.
      - Optimize WASI 0.2 streaming chunk delivery under the wasi:sockets interface.
    - Realistic Milestones (Jan–Apr 2027):
      - Month 1 (Jan 2027): Environment bootstrap, passing CI conformance gates (conformance.sh), studying tutorials/ (modules 01–30), and resolving 2 starter issues.
      - Month 2 (Feb 2027): Draft architectural RFC and test suite for the selected feature area (e.g., STM32 board adaptation or gRPC telemetry).
      - Month 3 (Mar 2027): Implement core feature logic; run AddressSanitizer, LeakSanitizer, and wrk performance sweeps to ensure zero regressions against baseline.
      - Month 4 (Apr 2027): Finalize documentation in docs/, update homebrew-cwist formulas, verify API freeze compliance against docs/api/v4.0-api-baseline.txt, and merge upstream.

- GitHub Repository Link:
  - CWIST: https://github.com/c4punks/cwist (also referenced as https://github.com/c4punks/CWIST)
  - Packaging Tap: https://github.com/c4punks/homebrew-cwist`,
      tech: [
        "C (C17 standard)",
        "Shell (Bash)",
        "Ruby",
        "WebAssembly",
        "WAT",
        "WIT",
        "GNU Make",
        "GCC",
        "Clang",
        "CMake",
        "pkg-config",
        "Wasmtime",
        "jco",
        "wasi-sdk",
        "Doxygen",
        "wrk",
        "BoringSSL",
        "lsquic",
        "SQLite3",
        "libcurl",
        "zlib",
        "cJSON",
        "multipart-parser-c",
        "uriparser",
        "usrsctp",
        "libttak",
        "mbedTLS",
        "raw-lwIP",
      ],
      problemStatement:
        "Modern web application backends are frequently burdened by heavy garbage-collected runtimes or multi-gigabyte interpreted stacks that obscure memory ownership, induce unpredictable tail latency, and rely on external reverse proxies (e.g., NGINX, Envoy) to terminate modern protocols. In contrast, writing web services in classic C has traditionally required assembling disparate low-level socket loops, managing fragile memory allocations manually, and lacking support for modern protocols (HTTP/2, HTTP/3/QUIC, WebSocket, WebRTC) or edge/bare-metal deployment targets.",
      focusArea:
        "Native multi-protocol termination (HTTP/1.1, HTTP/2, HTTP/3/QUIC, WebSocket, WebRTC DataChannels, gRPC client/server, Alt-Svc negotiation) within a single binary.\n\nHigh-throughput asynchronous I/O architectures (C1M event-driven reactor with `io_uring`, `epoll`, and `kqueue` multiplexing versus an opt-in classic thread-per-connection pool).\n\nEdge, Browser, and Embedded execution (compiling identical handler logic to native Linux/macOS, `wasm32-wasip2` under Wasmtime using `wasi:sockets`, browser Service Workers via Emscripten, and bare-metal STM32 microcontrollers via raw-lwIP).\n\nEmbedded data persistence and security (SQLite3 ORM with `_Generic` query macros, CSRF protection, Aho-Corasick WAF-lite, Redis/NATS durable queues).\n\nPackaging and distribution (`homebrew-cwist` tap management, semantic versioning formulas, LTS backports, static library linking compliance).",
      contributionGuide:
        "Starter Tasks:\n- Write end-to-end integration test cases using `cwist_test_client` for HTTP status edge cases and malformed header inputs.\n- Extend OpenAPI 3.0 schema generation (`cwist_app_enable_swagger`) for complex nested JSON request/response models.\n- Add automated verification blocks (`test do ... end`) in `homebrew-cwist` formulas.\n\nPotential Features & Improvements:\n- Port and validate bare-metal embedded CWIST support on STM32F429I-DISCO boards using raw-lwIP and bounded streaming responses.\n- Expand the WebRTC DataChannel browser interop test suite against headless Firefox and Chromium.\n- Implement enhanced gRPC client channel telemetry and custom retry backoff policies based on gRFC A6.\n- Optimize WASI 0.2 streaming chunk delivery under the `wasi:sockets` interface.\n\nRealistic Milestones (Jan–Apr 2027):\n- Month 1 (Jan 2027): Environment bootstrap, passing CI conformance gates (`conformance.sh`), studying `tutorials/` (modules 01–30), and resolving 2 starter issues.\n- Month 2 (Feb 2027): Draft architectural RFC and test suite for the selected feature area (e.g., STM32 board adaptation or gRPC telemetry).\n- Month 3 (Mar 2027): Implement core feature logic; run AddressSanitizer, LeakSanitizer, and wrk performance sweeps to ensure zero regressions against baseline.\n- Month 4 (Apr 2027): Finalize documentation in `docs/`, update `homebrew-cwist` formulas, verify API freeze compliance against `docs/api/v4.0-api-baseline.txt`, and merge upstream.",
      githubLink: "https://github.com/c4punks/cwist",
    },

    {
      title: "libttak",
      description: `Project 2: libttak

- Project Name: libttak
- Tech Stack:
  - Languages: C (C11/C17 standards, TinyCC/GCC/Clang compatibility), C++ (ROCm accelerator runtime), CUDA (.cu), OpenCL (.c).
  - Build Systems & Tools: GNU Make, GCC, Clang, TCC, Doxygen, CI benchmark harness (copilot_ci_benchmark).
  - Libraries & Frameworks: POSIX Threads (pthread), CUDA Runtime, AMD ROCm HIP, OpenCL standard headers, standard C library.
  - Algorithms & Primitives: Generational Arenas, 3-session Epoch-Based Reclamation (EBR), Orthogonal Latin Square (OLS) synchronization, Wyhash, B/B+ trees, AST representations, Montgomery modular arithmetic, Number Theoretic Transform (NTT), Bigint/BigReal/BigComplex arithmetic, Korean Cryptographic Standards (SEED, ARIA, LEA, LSH), AES-GCM, ChaCha20-Poly1305, SHA-256, SipHash.
- Detailed Project Description:
  - Problem Statement: High-throughput concurrent C programs and systems generated by AI agents frequently experience unstable tail latencies, severe heap fragmentation, allocator contention on global locks, and memory leaks arising from ambiguous pointer ownership. Standard memory allocators treat allocation, threading, and I/O as isolated subsystems, creating subtle race conditions and use-after-free bugs when objects cross thread boundaries.
  - Focus Areas:
    - Deterministic memory architectures (generational detachable arenas, 64-byte metadata-guarded allocations, 3-session epoch-based reclamation without global GC pauses, VMA-backed regions).
    - Lock-free and wait-free concurrency primitives (segmented shard tables mapped to logical thread IDs, priority task scheduler with NICEness budgets, futures/promises).
    - Zero-copy I/O streaming (TTL-guarded file descriptors, scatter/gather bitmasked 4 KiB segment tracking, spinlock token-bucket rate limiters).
    - High-performance math and cryptographic computing (arbitrary-precision BigInt/BigReal math, NTT polynomial arithmetic, heterogeneous compute dispatch across CPU, CUDA, OpenCL, and ROCm, native implementations of South Korean national ciphers ARIA, LEA, SEED, and LSH).
  - Student Contribution Guide (Idea Page):
    - Starter Tasks:
      - Implement unit tests and benchmarks for container modules (ring buffers, sets, B+ trees) in bench/.
      - Add Doxygen documentation and verify ownership transfer contracts across tutorials 01–45.
      - Validate TinyCC (-O0) fast-path zero/copy memory streaming routines under strict sanitizer builds.
    - Potential Features & Improvements:
      - SIMD vectorization (AVX2, AVX-512, ARM NEON) for Korean cryptographic ciphers (LEA and ARIA) and Montgomery reduction routines.
      - Implement OpenCL/ROCm compute kernels for NTT polynomial multiplication to match existing CUDA performance.
      - Integrate segmented shard tables directly into the background worker task scheduler to eliminate remaining pthread condvar contention.
      - Build an adaptive cleanup interval controller for the ttak_mem_tree_t background reclamation engine based on runtime allocation velocity.
    - Realistic Milestones (Jan–Apr 2027):
      - Month 1 (Jan 2027): Understand the libttak memory model (SPECS.md, RAII.md), set up multi-compiler builds (GCC, Clang, TCC), and resolve 2 open container/tutorial issues.
      - Month 2 (Feb 2027): Profile memory reclamation and math kernel execution paths; write targeted micro-benchmarks.
      - Month 3 (Mar 2027): Implement chosen SIMD vectorization or accelerator kernel dispatch; run TSan and Valgrind suites under heavy concurrency stress.
      - Month 4 (Apr 2027): Document algorithmic complexity, update SPECS.md, publish benchmark SVG visualizations, and submit final PR.

- GitHub Repository Link: https://github.com/c4punks/libttak.git (Companion book: https://github.com/c4punks/libttak-books)`,
      tech: [
        "C (C11/C17)",
        "C++",
        "CUDA",
        "OpenCL",
        "GNU Make",
        "GCC",
        "Clang",
        "TCC",
        "Doxygen",
        "POSIX Threads",
        "CUDA Runtime",
        "AMD ROCm HIP",
        "OpenCL",
        "Generational Arenas",
        "Epoch-Based Reclamation",
        "Orthogonal Latin Square synchronization",
        "Wyhash",
        "B/B+ trees",
        "Montgomery modular arithmetic",
        "Number Theoretic Transform",
        "Bigint/BigReal/BigComplex arithmetic",
        "SEED",
        "ARIA",
        "LEA",
        "LSH",
        "AES-GCM",
        "ChaCha20-Poly1305",
        "SHA-256",
        "SipHash",
      ],
      problemStatement:
        "High-throughput concurrent C programs and systems generated by AI agents frequently experience unstable tail latencies, severe heap fragmentation, allocator contention on global locks, and memory leaks arising from ambiguous pointer ownership. Standard memory allocators treat allocation, threading, and I/O as isolated subsystems, creating subtle race conditions and use-after-free bugs when objects cross thread boundaries.",
      focusArea:
        "Deterministic memory architectures (generational detachable arenas, 64-byte metadata-guarded allocations, 3-session epoch-based reclamation without global GC pauses, VMA-backed regions).\n\nLock-free and wait-free concurrency primitives (segmented shard tables mapped to logical thread IDs, priority task scheduler with NICEness budgets, futures/promises).\n\nZero-copy I/O streaming (TTL-guarded file descriptors, scatter/gather bitmasked 4 KiB segment tracking, spinlock token-bucket rate limiters).\n\nHigh-performance math and cryptographic computing (arbitrary-precision BigInt/BigReal math, NTT polynomial arithmetic, heterogeneous compute dispatch across CPU, CUDA, OpenCL, and ROCm, native implementations of South Korean national ciphers ARIA, LEA, SEED, and LSH).",
      contributionGuide:
        "Starter Tasks:\n- Implement unit tests and benchmarks for container modules (ring buffers, sets, B+ trees) in `bench/`.\n- Add Doxygen documentation and verify ownership transfer contracts across tutorials 01–45.\n- Validate TinyCC (-O0) fast-path zero/copy memory streaming routines under strict sanitizer builds.\n\nPotential Features & Improvements:\n- SIMD vectorization (AVX2, AVX-512, ARM NEON) for Korean cryptographic ciphers (LEA and ARIA) and Montgomery reduction routines.\n- Implement OpenCL/ROCm compute kernels for NTT polynomial multiplication to match existing CUDA performance.\n- Integrate segmented shard tables directly into the background worker task scheduler to eliminate remaining pthread condvar contention.\n- Build an adaptive cleanup interval controller for the `ttak_mem_tree_t` background reclamation engine based on runtime allocation velocity.\n\nRealistic Milestones (Jan–Apr 2027):\n- Month 1 (Jan 2027): Understand the libttak memory model (`SPECS.md`, `RAII.md`), set up multi-compiler builds (GCC, Clang, TCC), and resolve 2 open container/tutorial issues.\n- Month 2 (Feb 2027): Profile memory reclamation and math kernel execution paths; write targeted micro-benchmarks.\n- Month 3 (Mar 2027): Implement chosen SIMD vectorization or accelerator kernel dispatch; run TSan and Valgrind suites under heavy concurrency stress.\n- Month 4 (Apr 2027): Document algorithmic complexity, update `SPECS.md`, publish benchmark SVG visualizations, and submit final PR.",
      githubLink: "https://github.com/c4punks/libttak.git",
    },

    {
      title: "SSH-Chatter",
      description: `Project 3: SSH-Chatter

- Project Name: SSH-Chatter
- Tech Stack:
  - Languages: C (C99/C11/C17 standard), Shell (Bash).
  - Build Systems & Tools: GNU Make, GCC, Clang, pkg-config, systemd.
  - Libraries & Frameworks: libssh (SSH-2.0 protocol handling and authentication), libcurl (HTTP client for external moderation and RSS endpoints), OpenSSL / libcrypto (symmetric ciphers, hashing, session encryption), libttak (memory management, arenas, epoch-based GC), inih (configuration file parsing), POSIX pthreads, lrzsz (ZMODEM file transfer tools).
  - Protocols & Integrations: SSH-2.0, Telnet, FidoNet / BinkP (FTN mail exchange), SCP, ZMODEM, ANSI/SGR escape sequences, Google Gemini REST API & local Ollama API.
- Detailed Project Description:
  - Problem Statement: Modern text and collaborative messaging platforms are dominated by resource-intensive, web-based applications with proprietary ecosystems, telemetry, and high memory footprints. Meanwhile, retro BBS (Bulletin Board System) and terminal chat systems from earlier computing eras lack contemporary encryption, cannot run over standard SSH keys without custom client software, lack automated moderation against abusive material, and lack integration with modern network protocols.
  - Focus Areas:
    - Multi-protocol terminal gateway (concurrent SSH-2.0 and Telnet listener daemons with unified terminal session abstraction and MOTD delivery).
    - Terminal TUI BBS and art subsystems (rich ANSI/ASCII art composer with 16/256/truecolor SGR sanitization, threaded bulletin board system with nested comments, score ranking, and tag filtering).
    - Retro network federation (FidoNet node implementation, BinkP protocol engine, ArcMail/PKT packet tossing, Zone Mail Hour automated polling).
    - Multi-tier security and moderation (background watchdog threads integrating Google Gemini and local Ollama REST endpoints, IP rate-limiting, triple AES-256-GCM encrypted relay payloads, SCP and ZMODEM user filestores).
    - Concurrency lifecycle hardening (detached thread model with libttak epoch garbage collection to avoid thread-join deadlocks during shutdown).
  - Student Contribution Guide (Idea Page):
    - Starter Tasks:
      - Implement new BBS listing sort filters (e.g., activity-weighted hot ranking) in src/host/commands/bbs.c.
      - Add unit tests for INI configuration loading and state deserialization (bbs_state.dat).
      - Enhance ANSI/SGR terminal parser security by auditing and stripping exotic DCS and OSC terminal escape queries.
    - Potential Features & Improvements:
      - Expand FidoNet capabilities: add support for modern bundle decompression algorithms and live point-routing telemetry.
      - Enhance terminal ergonomics: implement full Telnet option negotiation (NAWS window sizing, terminal speed, character-at-a-time echo).
      - Implement an encrypted offline private messaging inbox (/mail) with full-text search across thread history.
      - Modernize external door game execution by wrapping child processes in sandboxed PTY containers with configurable CPU and memory quotas.
    - Realistic Milestones (Jan–Apr 2027):
      - Month 1 (Jan 2027): Deploy local SSH-Chatter instance with test SSH/Telnet keys, inspect modular host subsystems in src/host/, and complete 2 starter TUI or command fixes.
      - Month 2 (Feb 2027): Draft implementation plan for FidoNet, PTY sandboxing, or Telnet negotiation enhancements; create end-to-end simulated client tests.
      - Month 3 (Mar 2027): Implement core subsystem modifications adhering to the detached-thread and libttak epoch-GC model; run Valgrind and sanitizers to guarantee leak-free shutdown.
      - Month 4 (Apr 2027): Conduct multi-session load testing, write administrator documentation, and submit pull requests.

- GitHub Repository Link: https://github.com/c4punks/ssh-chatter`,
      tech: [
        "C (C99/C11/C17)",
        "Shell (Bash)",
        "GNU Make",
        "GCC",
        "Clang",
        "pkg-config",
        "systemd",
        "libssh",
        "libcurl",
        "OpenSSL",
        "libcrypto",
        "libttak",
        "inih",
        "POSIX pthreads",
        "lrzsz",
        "SSH-2.0",
        "Telnet",
        "FidoNet",
        "BinkP",
        "SCP",
        "ZMODEM",
        "ANSI/SGR",
        "Google Gemini REST API",
        "Ollama API",
      ],
      problemStatement:
        "Modern text and collaborative messaging platforms are dominated by resource-intensive, web-based applications with proprietary ecosystems, telemetry, and high memory footprints. Meanwhile, retro BBS (Bulletin Board System) and terminal chat systems from earlier computing eras lack contemporary encryption, cannot run over standard SSH keys without custom client software, lack automated moderation against abusive material, and lack integration with modern network protocols.",
      focusArea:
        "Multi-protocol terminal gateway (concurrent SSH-2.0 and Telnet listener daemons with unified terminal session abstraction and MOTD delivery).\n\nTerminal TUI BBS and art subsystems (rich ANSI/ASCII art composer with 16/256/truecolor SGR sanitization, threaded bulletin board system with nested comments, score ranking, and tag filtering).\n\nRetro network federation (FidoNet node implementation, BinkP protocol engine, ArcMail/PKT packet tossing, Zone Mail Hour automated polling).\n\nMulti-tier security and moderation (background watchdog threads integrating Google Gemini and local Ollama REST endpoints, IP rate-limiting, triple AES-256-GCM encrypted relay payloads, SCP and ZMODEM user filestores).\n\nConcurrency lifecycle hardening (detached thread model with libttak epoch garbage collection to avoid thread-join deadlocks during shutdown).",
      contributionGuide:
        "Starter Tasks:\n- Implement new BBS listing sort filters (e.g., activity-weighted hot ranking) in `src/host/commands/bbs.c`.\n- Add unit tests for INI configuration loading and state deserialization (`bbs_state.dat`).\n- Enhance ANSI/SGR terminal parser security by auditing and stripping exotic DCS and OSC terminal escape queries.\n\nPotential Features & Improvements:\n- Expand FidoNet capabilities: add support for modern bundle decompression algorithms and live point-routing telemetry.\n- Enhance terminal ergonomics: implement full Telnet option negotiation (NAWS window sizing, terminal speed, character-at-a-time echo).\n- Implement an encrypted offline private messaging inbox (`/mail`) with full-text search across thread history.\n- Modernize external door game execution by wrapping child processes in sandboxed PTY containers with configurable CPU and memory quotas.\n\nRealistic Milestones (Jan–Apr 2027):\n- Month 1 (Jan 2027): Deploy local SSH-Chatter instance with test SSH/Telnet keys, inspect modular host subsystems in `src/host/`, and complete 2 starter TUI or command fixes.\n- Month 2 (Feb 2027): Draft implementation plan for FidoNet, PTY sandboxing, or Telnet negotiation enhancements; create end-to-end simulated client tests.\n- Month 3 (Mar 2027): Implement core subsystem modifications adhering to the detached-thread and libttak epoch-GC model; run Valgrind and sanitizers to guarantee leak-free shutdown.\n- Month 4 (Apr 2027): Conduct multi-session load testing, write administrator documentation, and submit pull requests.",
      githubLink: "https://github.com/c4punks/ssh-chatter",
    },

    {
      title: "Namo",
      description: `Project 4: Namo

- Project Name: Namo
- Tech Stack:
  - Languages: Margo (.margo), C (C2x standard, POSIX, GNU extensions), Shell (Bash), Python (cognitive theme generation).
  - Build Systems & Tools: GNU Make, GCC, Clang, Margo compiler toolchain (deps/margo), pcre2-config, pkg-config.
  - Libraries & Frameworks: ncurses / termcap (terminal display and video management), PCRE2 (Perl-Compatible Regular Expressions), Hunspell (spell-checking library), cscope (source code cross-referencing), POSIX termios, signals, and pipes.
  - LSP Integrations: Language Server Protocol client communicating over stdio with external servers (clangd, pylsp, pyright, typescript-language-server, gopls, rust-analyzer, jdtls).
- Detailed Project Description:
  - Problem Statement: Desktop code editors and IDEs require gigabytes of RAM and impose noticeable input lag, while traditional lightweight terminal editors either exhibit steep learning curves (Vim, GNU Emacs) or lack crucial modern productivity features such as Language Server Protocol (LSP) completion, reliable double-width CJK text handling, and syntax highlighting beyond basic regex patterns (GNU nano).
  - Focus Areas:
    - Ultra-fast terminal editing core (built on a modernized MicroEmacs/PK foundation paired with intuitive nano-style function key shortcuts F1–F12).
    - Deterministic syntax highlighting (1:1 finite state-machine matching calculating highlighting at raw text processing speed without tree-sitter or AST overhead, with 32 built-in language profiles and .ini extensibility).
    - Robust internationalization & atomic UTF-8 pipeline (dedicated 8-bit masked output preventing sign-extension artifacts, mystrnlen_raw_w double-width character synchronization, atomic Gate Buffer search preventing terminal beeps on incomplete UTF-8 sequences).
    - Terminal rich rendering (live inline color preview boxes for #RGB, #RRGGBB, rgb(), hsl(); terminal Markdown and HTML formatting for bold, italic, and underlined text).
    - Integrated Language Server Protocol (LSP) client (UTF-8 safe popup candidate completion, symbol navigation, and fallback symbol extraction).
  - Student Contribution Guide (Idea Page):
    - Starter Tasks:
      - Add new language syntax definition profiles in configs/namo/langs/.
      - Create accessible and colorblind-friendly color themes in configs/namo/.
      - Fix edge-case cursor positioning on mixed CJK, emoji, and combining character sequences.
    - Potential Features & Improvements:
      - Extend LSP capabilities: add hover documentation tooltips, jump-to-definition (F12), and inline diagnostic error markers.
      - Implement a native Git gutter indicator displaying added, modified, and deleted line markers.
      - Add multi-cursor editing support and rectangular block selection modes.
      - Migrate legacy C modules in core/ and commands/ into clean, native .margo syntax.
    - Realistic Milestones (Jan–Apr 2027):
      - Month 1 (Jan 2027): Build Namo using the Margo wrapper toolchain, review buffer and window management documentation (docs/core/BUFFER_WINDOW_MANAGEMENT.md), and submit a new language syntax profile and test cases.
      - Month 2 (Feb 2027): Implement editor UI improvements (e.g., git gutter indicators or LSP hover popups) and test against multiple terminal emulators.
      - Month 3 (Mar 2027): Optimize terminal redrawing and scrolling performance; verify memory stability with AddressSanitizer.
      - Month 4 (Apr 2027): Polish documentation, verify CJK and Unicode compliance test suites, and merge pull requests.

- GitHub Repository Link: https://github.com/c4punks/namo`,
      tech: [
        "Margo",
        "C (C2x)",
        "Shell (Bash)",
        "Python",
        "GNU Make",
        "GCC",
        "Clang",
        "Margo compiler toolchain",
        "pcre2-config",
        "pkg-config",
        "ncurses",
        "termcap",
        "PCRE2",
        "Hunspell",
        "cscope",
        "POSIX termios",
        "Language Server Protocol",
        "clangd",
        "pylsp",
        "pyright",
        "typescript-language-server",
        "gopls",
        "rust-analyzer",
        "jdtls",
      ],
      problemStatement:
        "Desktop code editors and IDEs require gigabytes of RAM and impose noticeable input lag, while traditional lightweight terminal editors either exhibit steep learning curves (Vim, GNU Emacs) or lack crucial modern productivity features such as Language Server Protocol (LSP) completion, reliable double-width CJK text handling, and syntax highlighting beyond basic regex patterns (GNU nano).",
      focusArea:
        "Ultra-fast terminal editing core (built on a modernized MicroEmacs/PK foundation paired with intuitive nano-style function key shortcuts F1–F12).\n\nDeterministic syntax highlighting (1:1 finite state-machine matching calculating highlighting at raw text processing speed without tree-sitter or AST overhead, with 32 built-in language profiles and `.ini` extensibility).\n\nRobust internationalization & atomic UTF-8 pipeline (dedicated 8-bit masked output preventing sign-extension artifacts, `mystrnlen_raw_w` double-width character synchronization, atomic Gate Buffer search preventing terminal beeps on incomplete UTF-8 sequences).\n\nTerminal rich rendering (live inline color preview boxes for `#RGB`, `#RRGGBB`, `rgb()`, `hsl()`; terminal Markdown and HTML formatting for bold, italic, and underlined text).\n\nIntegrated Language Server Protocol (LSP) client (UTF-8 safe popup candidate completion, symbol navigation, and fallback symbol extraction).",
      contributionGuide:
        "Starter Tasks:\n- Add new language syntax definition profiles in `configs/namo/langs/`.\n- Create accessible and colorblind-friendly color themes in `configs/namo/`.\n- Fix edge-case cursor positioning on mixed CJK, emoji, and combining character sequences.\n\nPotential Features & Improvements:\n- Extend LSP capabilities: add hover documentation tooltips, jump-to-definition (`F12`), and inline diagnostic error markers.\n- Implement a native Git gutter indicator displaying added, modified, and deleted line markers.\n- Add multi-cursor editing support and rectangular block selection modes.\n- Migrate legacy C modules in `core/` and `commands/` into clean, native `.margo` syntax.\n\nRealistic Milestones (Jan–Apr 2027):\n- Month 1 (Jan 2027): Build Namo using the Margo wrapper toolchain, review buffer and window management documentation (`docs/core/BUFFER_WINDOW_MANAGEMENT.md`), and submit a new language syntax profile and test cases.\n- Month 2 (Feb 2027): Implement editor UI improvements (e.g., git gutter indicators or LSP hover popups) and test against multiple terminal emulators.\n- Month 3 (Mar 2027): Optimize terminal redrawing and scrolling performance; verify memory stability with AddressSanitizer.\n- Month 4 (Apr 2027): Polish documentation, verify CJK and Unicode compliance test suites, and merge pull requests.",
      githubLink: "https://github.com/c4punks/namo",
    },

    {
      title: "Margo",
      description: `Project 5: Margo

- Project Name: Margo
- Tech Stack:
  - Languages: Margo (.margo), C (ANSI C, C99, C11).
  - Build Systems & Tools: GNU Make, Clang / LLVM (llc, lld, LLVM IR), GCC, libclang (for C/C++ AST header parsing), fzf (autocorrect integration).
  - Libraries & Frameworks: libttak (embedded systems runtime for generational arena allocation, owned memory, epoch reclamation, and shard tables), POSIX standard library.
- Detailed Project Description:
  - Problem Statement: Systems software developers who require strict C ABI compatibility and deterministic memory control are often restricted to verbose, boilerplate-heavy C syntax where manual malloc/free calls lead to memory leaks, pointer dimension mismatches (***ptr) are error-prone, and multi-dimensional tensor/matrix manipulations require nested index loops. Conversely, adopting languages like C++ or Rust brings complex ABIs, heavy standard libraries, or steep learning curves that slow down rapid prototyping.
  - Focus Areas:
    - Compiler frontend & code generation (Pratt expression parser, recursive descent declaration parser, single-pass streaming C transpiler, direct-to-LLVM IR pipeline via Clang).
    - Scope-based RAII memory management (automatic injection of free() on scope exits and return paths for allocations, ownership transfer detection, and libttak generational arena backing).
    - Ergonomic systems syntax (weird(T, n) multi-level pointer shorthand with [0, 8] dimension verification, auto type inference, string aliases, implicit loop variables, @import directive management).
    - Numerical and matrix programming primitives (matrix/core, mat_find, mat_for, mat_neighbor radius traversal with automatic boundary clamping, byte-pattern literals).
    - Semantic analysis and diagnostic tooling (sema.c, function signature registries with call arity verification, symbol tables with scope tracking, IDE-compatible multi-error accumulation).
    - Self-hosting compiler toolchain (experiment/margo_compiler.margo, bootstrap compiler build/margo-c, multi-stage promotion pipeline).
  - Student Contribution Guide (Idea Page):
    - Starter Tasks:
      - Add test cases for parser edge cases and control flow desugaring in tests/run_tests.sh.
      - Implement standard library convenience wrappers under @import std/... (e.g., std/time, std/math).
      - Enhance compiler error reporting with source line and column caret indicators.
    - Potential Features & Improvements:
      - Implement the fzf-powered interactive and build-time autocorrect suggestion engine for unknown identifiers.
      - Deepen libttak integration: expose ttak_owner_t context-bridge policies and thread pool tasking as native Margo constructs.
      - Prototype the @import c++/... binding generator leveraging libclang AST extraction.
      - Advance self-compilation in experiment/margo_compiler.margo to eliminate remaining @style c escape blocks.
    - Realistic Milestones (Jan–Apr 2027):
      - Month 1 (Jan 2027): Set up Margo compiler bootstrap, build stage 1 and stage 2 compilers, review docs/compiler-architecture.md, and add test suites for new syntax edge cases.
      - Month 2 (Feb 2027): Design and implement compiler semantic checks (e.g., improved diagnostic carets or a new @import std/ module).
      - Month 3 (Mar 2027): Implement major feature (e.g., fzf autocorrect integration or expanded libttak concurrency runtime bindings); ensure clean self-compilation.
      - Month 4 (Apr 2027): Author tutorial code under tutorials/, run regression test suites, verify self-hosting stability, and submit final code.

- GitHub Repository Link: https://github.com/c4punks/margo`,
      tech: [
        "Margo",
        "C (ANSI C, C99, C11)",
        "GNU Make",
        "Clang",
        "LLVM",
        "llc",
        "lld",
        "GCC",
        "libclang",
        "fzf",
        "libttak",
        "POSIX standard library",
      ],
      problemStatement:
        "Systems software developers who require strict C ABI compatibility and deterministic memory control are often restricted to verbose, boilerplate-heavy C syntax where manual `malloc`/`free` calls lead to memory leaks, pointer dimension mismatches (`***ptr`) are error-prone, and multi-dimensional tensor/matrix manipulations require nested index loops. Conversely, adopting languages like C++ or Rust brings complex ABIs, heavy standard libraries, or steep learning curves that slow down rapid prototyping.",
      focusArea:
        "Compiler frontend & code generation (Pratt expression parser, recursive descent declaration parser, single-pass streaming C transpiler, direct-to-LLVM IR pipeline via Clang).\n\nScope-based RAII memory management (automatic injection of `free()` on scope exits and return paths for allocations, ownership transfer detection, and libttak generational arena backing).\n\nErgonomic systems syntax (`weird(T, n)` multi-level pointer shorthand with [0, 8] dimension verification, `auto` type inference, `string` aliases, implicit loop variables, `@import` directive management).\n\nNumerical and matrix programming primitives (`matrix/core`, `mat_find`, `mat_for`, `mat_neighbor` radius traversal with automatic boundary clamping, byte-pattern literals).\n\nSemantic analysis and diagnostic tooling (`sema.c`, function signature registries with call arity verification, symbol tables with scope tracking, IDE-compatible multi-error accumulation).\n\nSelf-hosting compiler toolchain (`experiment/margo_compiler.margo`, bootstrap compiler `build/margo-c`, multi-stage promotion pipeline).",
      contributionGuide:
        "Starter Tasks:\n- Add test cases for parser edge cases and control flow desugaring in `tests/run_tests.sh`.\n- Implement standard library convenience wrappers under `@import std/...` (e.g., `std/time`, `std/math`).\n- Enhance compiler error reporting with source line and column caret indicators.\n\nPotential Features & Improvements:\n- Implement the `fzf`-powered interactive and build-time autocorrect suggestion engine for unknown identifiers.\n- Deepen libttak integration: expose `ttak_owner_t` context-bridge policies and thread pool tasking as native Margo constructs.\n- Prototype the `@import c++/...` binding generator leveraging libclang AST extraction.\n- Advance self-compilation in `experiment/margo_compiler.margo` to eliminate remaining `@style c` escape blocks.\n\nRealistic Milestones (Jan–Apr 2027):\n- Month 1 (Jan 2027): Set up Margo compiler bootstrap, build stage 1 and stage 2 compilers, review `docs/compiler-architecture.md`, and add test suites for new syntax edge cases.\n- Month 2 (Feb 2027): Design and implement compiler semantic checks (e.g., improved diagnostic carets or a new `@import std/` module).\n- Month 3 (Mar 2027): Implement major feature (e.g., fzf autocorrect integration or expanded libttak concurrency runtime bindings); ensure clean self-compilation.\n- Month 4 (Apr 2027): Author tutorial code under `tutorials/`, run regression test suites, verify self-hosting stability, and submit final code.",
      githubLink: "https://github.com/c4punks/margo",
    },
  ],
},


// keter lab

keterlabs: {
  name: "keter-Labs",
  tagline: "An open-source security lab building kernel-level containment for AI agents.",

  description:
    "Keter-Lab is an open-source security lab building kernel-level containment for AI agents. Our flagship project, Reality Kernel, enforces at the Linux kernel (eBPF LSM) what an autonomous agent can actually read, write and reach, independent of its prompt. We also build escape-testing and audit tooling that proves the containment holds.",

  heroImage: "/orgs/KETER LABS.png",

  website: "https://realitykernel.dev",
  chat: "",
  repo: "https://github.com/Keter-Lab/reality-kernel",
  email: "tabrez@realitykernel.dev",

  focusAreas: [
    "Rust",
    "Python",
    "Go",
    "C",
    "Linux",
    "eBPF",
    "BPF LSM",
    "Backend / Systems Integration",
    "Policy Engineering",
    "Security Testing",
    "CI/CD",
    "Audit and Compliance",
    "Kernel Development",
    "Documentation",
  ],

  stats: [],

  contacts: [
    {
      label: "Website",
      value: "realitykernel.dev",
      href: "https://realitykernel.dev",
    },
    {
      label: "GitHub",
      value: "github.com/Keter-Lab/reality-kernel",
      href: "https://github.com/Keter-Lab/reality-kernel",
    },
    {
      label: "LinkedIn",
      value: "Keter-Lab",
      href: "https://www.linkedin.com/company/keter-labs",
    },
    {
      label: "Email",
      value: "tabrez@realitykernel.dev",
      href: "mailto:tabrez@realitykernel.dev",
    },
    {
      label: "Discord",
      value: "hunterx461",
    },
    {
      label: "Point of Contact",
      value: "Mohd Tabrez Mukadam",
    },
  ],

  mentors: [
    {
      name: "Mohd Tabrez Mukadam",
      desc:
        "Founder and maintainer of Keter-Lab and the Reality Kernel project, a Linux eBPF/BPF-LSM enforcement layer that governs what AI agents can execute, read and reach, with a hash-chained audit trail. Works day to day across the Rust sensor, the C/libbpf kernel programs and the rk CLI, and reviews every PR into the repository.",
      discord: "hunterx461",
      email: "tabrez@realitykernel.dev",
      linkedin: "https://linkedin.com/in/tabrez-mukadam",
    },
  ],

  projects: [
    {
      title: "Agent Harness Integrations & Policy Presets",

      description:
        "Make Reality Kernel's containment work out of the box with the agent frameworks students already use, so adopting it is one wrapper, not a week of policy authoring.",

      tech: [
        "Rust",
        "Python",
        "Go",
        "C",
        "libbpf CO-RE",
        "Linux (BPF LSM)",
        "WSL2",
        "GitHub Actions",
      ],

      problemStatement:
        "Autonomous coding and computer-use agents run with the full permissions of the user who launched them. Containment today is written in the system prompt (\"do not read .env\", \"stay inside this folder\"), and those instructions break under edge cases and prompt injection, because nothing below the model enforces them. Reality Kernel enforces the boundary in the kernel instead, but today each team must wire it up to their own agent harness and hand-write a policy before they see any benefit.",

      focusArea:
        "Backend / systems integration: containment wrappers for popular agent harnesses (LangChain, CrewAI, AutoGen, OpenAI and Anthropic tool runners).\n\nPolicy engineering: default presets in rk init and rk policy suggest for common interpreters and credential paths.\n\nTesting and CI: end-to-end integration tests that verify containment without breaking normal agent workflows.\n\nDocumentation: runnable quickstarts per harness.",

      contributionGuide:
        "Students will own one or more harness integrations end to end (wrapper, policy preset, tests and docs) and extend the detection rules that generate a sane default policy for an unfamiliar repository.\n\nWork includes:\n\n1. Build and document new harness integrations with reproducible, runnable examples.\n2. Expand rk policy suggest detection rules for interpreters (python, node, uv, poetry) and credential files (.env, ~/.aws, ~/.ssh, cloud SDK caches).\n3. Write end-to-end integration tests proving an agent still completes its task under containment.\n4. Contribute a quickstart page per harness.\n\nMilestones:\n\nCommunity bonding: Environment running via rk doctor; first good first issue merged; integration target chosen with the mentor.\n\nCoding phase: midpoint: One harness integration merged with a working example and passing CI.\n\nCoding phase: end: Second integration or an expanded rk policy suggest ruleset, plus end-to-end tests.\n\nFinal evaluation: Documented, tested integration in main with a quickstart a new user can follow unaided.",

      githubLink: "https://github.com/Keter-Lab/reality-kernel",
    },

    {
      title: "Escape Gauntlet & Audit Compliance Tooling",

      description:
        "Build the evidence layer: a reproducible suite that tries to break out of the sandbox on every kernel, and human-readable proof of what the kernel decided during a run.",

      tech: [
        "Rust",
        "C",
        "libbpf CO-RE",
        "Python",
        "pytest",
        "Linux (BPF LSM)",
        "cgroup socket hooks",
        "WSL2",
        "OCSF audit schema",
        "Sigstore/cosign",
      ],

      problemStatement:
        "A team deploying AI agents needs two things before it can trust a sandbox. First, a reproducible way to test whether an agent can actually break out, because a claim of containment is worth nothing without an adversary trying it on every supported kernel. Second, human-readable proof of what happened during a run, in a form an auditor or a security reviewer will accept. Reality Kernel already writes a hash-chained, OCSF-format audit log and ships rk audit verify; the gap is an adversarial test suite and a reporting path from that log to a document a non-engineer can read.",

      focusArea:
        "Escape Gauntlet: a runnable agent-escape demo suite feeding the CI breakout suite planned for v0.5.0: direct file read, symlink traversal, binary swap, in-memory execution, unapproved egress, unprivileged socket. Every scenario must fail under enforcement, verified in CI today on one kernel; extending it to run across the full supported matrix (5.15–6.18) is real, scoped work for a student to take on.\n\nAudit and compliance: rk audit export produces cryptographically signed PDF compliance reports built from the hash-chained log, with filtering and verification tests.\n\nDiagnostics: rk doctor runs environment checks for bpf_lsm availability, BTF, and WSL2 setup, so a contributor's first failure is a clear message rather than a silent no-op.\n\nTesting and CI: kernel tests run in VMs; conformance cases must pass in both the userspace evaluator and the kernel.",

      contributionGuide:
        "Students will think like an attacker and then like an auditor. Each new gauntlet scenario is written as a real escape attempt, wired into CI, and must be demonstrably blocked across the kernel matrix; each audit improvement must survive a verification test.\n\nWork includes:\n\n1. Design and implement new realistic escape scenarios in the Escape Gauntlet, with a test that fails without the containment in place.\n2. Improve rk doctor diagnostics and WSL2 setup checks, including actionable remediation messages.\n3. Enhance rk audit export PDF layout, filtering and verification tests.\n4. Add conformance cases where a scenario touches policy semantics, so the userspace evaluator and the kernel agree.\n\nMilestones:\n\nCommunity bonding: rk doctor passing locally; good first issue merged; scenario list agreed with the mentor.\n\nCoding phase: midpoint: Two or more escape scenarios merged and running in CI against the kernel matrix.\n\nCoding phase: end: Remaining scenarios plus either rk doctor diagnostics or rk audit export improvements, with verification tests.\n\nFinal evaluation: Gauntlet scenarios green in CI on every supported kernel, with docs explaining what each one proves.",

      githubLink: "https://github.com/Keter-Lab/reality-kernel",
    },
  ],
},


// holon-run

holonrun: {
  name: "holon-run",
  tagline: "An open-source, local-first runtime for always-on AI agents.",

  description:
    "holon-run builds Holon, an open-source, local-first runtime for always-on AI agents. Written in Rust, it gives agents durable identity and work state, event-driven wait/wake, explicit trust and provenance boundaries, and local tool, shell and worktree execution on the user's own machine.",

  heroImage: "/orgs/Holon-Run.png",

  website: "https://holon.run/",
  chat: "",
  repo: "https://github.com/holon-run/holon",
  email: "jolestar@gmail.com",

  focusAreas: [
    "Rust",
    "TypeScript",
    "MCP",
    "AI Agents",
    "Event-driven Systems",
    "Plugin Development",
    "Integration Testing",
    "Documentation",
  ],

  stats: [],

  contacts: [
    {
      label: "Website",
      value: "github.com/holon-run",
      href: "https://github.com/holon-run",
    },
    {
      label: "GitHub",
      value: "github.com/holon-run/holon",
      href: "https://github.com/holon-run/holon",
    },
    {
      label: "Email",
      value: "jolestar@gmail.com",
      href: "mailto:jolestar@gmail.com",
    },
    {
      label: "Discord",
      value: "jolestar",
    },
    {
      label: "Point of Contact",
      value: "jolestar",
    },
  ],

  mentors: [
    {
      name: "jolestar",
      desc:
        "Jolestar (GitHub: jolestar) is an open-source developer and a core contributor to holon-run, including Holon — a local-first runtime for always-on AI agents written in Rust — and uxc. His background spans cloud infrastructure, Kubernetes and Move-based blockchains; he currently focuses on AI agent execution and tool-calling layers.",
      discord: "jolestar",
      email: "jolestar@gmail.com",
    },
  ],

  projects: [
    {
      title: "MCP Event Plugin for Holon",

      description:
        "Holon already has the host half of an event-plugin architecture: Holon acts as the MCP client that subscribes to an external MCP server advertising the Events extension, and commits accepted inbound occurrences into a durable inbox that wakes agents. This project adds a working first-party MCP event plugin to Holon and makes it the reference example for the mechanism.",

      tech: [
        "MCP",
        "MCP Events extension",
        "Rust",
        "TypeScript",
      ],

      problemStatement:
        "Holon already has the host half of an event-plugin architecture: Holon acts as the MCP client that subscribes to an external MCP server advertising the Events extension, and commits accepted inbound occurrences into a durable inbox that wakes agents. What Holon does not have is a first-party plugin on the other side of that wire, honest documentation for writing one, and any repeatable way to check that a plugin and the host agree on the same contract.\n\nThe goal of this project is to add a working MCP event plugin to Holon and make that plugin the reference example for the mechanism: a real external event source (for example a local directory watcher or a synthetic CI feed) exposed as a standard MCP server, installable and subscribable through Holon's existing configuration flow, and verified end-to-end against the Holon host.\n\nScope is intentionally kept at the level of \"one plugin, done properly, documented, and connected to a real source\", rather than a generalized plugin framework. The plugin contract itself is still evolving, so the project is expected to track the contract as it settles rather than freeze an interface up front: part of the work is feeding back what building a second implementation reveals about the contract.",

      focusArea:
        "Implementing the MCP Events extension as a plugin author, from the published contract rather than from Holon's internals.\n\nMaking the plugin a real, installable artifact: configuration, credentials handling, and subscription through Holon's existing surfaces.\n\nVerifying the host/plugin boundary from the outside, over the transports Holon actually supports.\n\nDocumenting the plugin for the next author, and reporting contract ambiguities found while building it.",

      contributionGuide:
        "What a student will work on: build the first-party MCP event plugin for Holon against the published Events extension contract, wire it into Holon's existing configuration and subscription flow, verify it end-to-end against a real event source, and document it as the reference plugin for the next author.\n\nWhat a student will actually learn: how to implement a protocol-surfaced integration from the outside — reading a spec instead of an implementation, building an MCP server, and discovering where a still-moving contract is underspecified. The student will also learn the discipline of verifying a live system end-to-end rather than against a local mock, and how to report the difference between \"the plugin is wrong\" and \"the contract is unclear\".\n\nPrimary Issue: not assigned at application time — the module is still evolving, and the concrete issue will be opened with the mentor during Community Bonding based on the codebase state at that time.\n\nWork happens in https://github.com/holon-run/holon. Read CONTRIBUTING.md, AGENTS.md, and docs/rfcs/mcp-event-plugin-contract.md first; run make ci before opening a PR. Small, reviewable PRs with tests/docs in the same change are the expected shape. Discussions happen in the repository's issues and in the project's community channel.\n\nMilestones (6 weeks, indicative):\n\nM1 (Week 1): Read the MCP Events extension and Holon's host-side contract; agree on the concrete event source and plugin shape with the mentor. Acceptance: A short design note: chosen source, transports, and the list of open contract questions.\n\nM2 (Week 2): Plugin skeleton: MCP server advertising the Events extension, discoverable by the Holon host. Acceptance: Host discovers the plugin and lists its event streams.\n\nM3 (Week 3): Inbound delivery path working end-to-end against a real source. Acceptance: New upstream occurrences reliably arrive in Holon and wake an agent once each.\n\nM4 (Week 4): Robustness pass: reconnects, duplicate delivery, and plugin restart. Acceptance: No lost or duplicated events across a reconnect; behaviour documented.\n\nM5 (Week 5): Installation and documentation: installable via Holon's config flow, a guide under docs/website/guides/. Acceptance: A second person can follow the guide and get events flowing.\n\nM6 (Week 6): Review and handover: contract findings filed as issues/PR, plugin merged or in review with a green CI shard. Acceptance: Findings documented; every known limitation has a linked issue.",

      githubLink: "https://github.com/holon-run/holon",
    },
  ],
},

telemetryTracker: {
  name: "Telemetry Tracker",
  tagline: "A self-hostable observability platform for product events, errors and session activity.",

  description:
    "Telemetry Tracker is an MIT-licensed, self-hostable observability platform that helps small engineering teams understand application errors, product events and session activity. It combines a Fastify API, PostgreSQL, a Next.js dashboard, and JavaScript/TypeScript SDKs.",

  heroImage: "/orgs/Telemetry Tracker.png",

  website: "https://telemetry-tracker.com",
  chat: "",
  repo: "https://github.com/Telemetry-Tracker/telemetry-tracker",
  email: "info@telemetry-tracker.com",

  focusAreas: [
    "TypeScript",
    "Fastify",
    "PostgreSQL",
    "Prisma",
    "Next.js",
    "React",
    "SQL",
    "Observability",
    "OpenTelemetry",
    "Time Series Analysis",
    "Backend Engineering",
    "Performance Testing",
  ],

  stats: [
    { label: "Student Placements", value: "2" },
    { label: "Project Proposals", value: "5" },
    { label: "Project Duration", value: "6 Weeks" },
  ],

  contacts: [
    {
      label: "Website",
      value: "telemetry-tracker.com",
      href: "https://telemetry-tracker.com",
    },
    {
      label: "GitHub",
      value: "github.com/Telemetry-Tracker/telemetry-tracker",
      href: "https://github.com/Telemetry-Tracker/telemetry-tracker",
    },
    {
      label: "Email",
      value: "info@telemetry-tracker.com",
      href: "mailto:info@telemetry-tracker.com",
    },
    {
      label: "Phone",
      value: "+386 70 539 821",
    },
    {
      label: "Point of Contact",
      value: "Sanja Malović",
    },
    {
      label: "Discord",
      value: "unjica",
    },
    {
      label: "LinkedIn",
      value: "Sanja Malović",
    },
  ],

  mentors: [
    {
      name: "Sanja Malović",
      desc:
        "Founder and maintainer of Telemetry Tracker. A full-stack engineer with experience in TypeScript, web architecture, observability and mentoring through design and code review. She will serve as lead mentor for both student placements, subject to program approval.",
      discord: "unjica",
      email: "info@telemetry-tracker.com",
    },
  ],

  projects: [
    {
      title: "Idempotent Event Ingestion",

      description:
        "An application may retry an event after losing a response that was sent after a database commit. In the current event path the retry can be assigned a fresh identifier. An atomic write of events, usage and eligible outbox jobs does not by itself make a retry safe.",

      tech: [
        "TypeScript",
        "Fastify",
        "PostgreSQL",
        "Prisma",
        "SQL",
      ],

      problemStatement:
        "An application may retry an event after losing a response that was sent after a database commit. In the current event path the retry can be assigned a fresh identifier. An atomic write of events, usage and eligible outbox jobs does not by itself make a retry safe.",

      focusArea:
        "Model a single logical acceptance, including metering and eligible downstream jobs. Compare event-level uniqueness with a bounded receipt ledger and define how duplicate, conflicting and mixed batches should behave. Limit the prototype to custom-event/small-batch ingestion; preserve clients without new IDs. Storage expiry, retries beyond the chosen window and the limits of exactly-once claims must be explicit. SDK offline storage is out of scope.",

      contributionGuide:
        "Weeks 1–2: map the data flow, reproduce the acceptance ambiguity with synthetic workloads, and write an RFC with at least two alternatives, ownership of IDs and rollout/rollback.\n\nWeeks 3–4: build one compatible vertical slice, then cover concurrent submissions and lost responses using two local API replicas.\n\nWeeks 5–6: compare baseline and candidate on equal workloads, report storage/latency overhead and present the final design.\n\nAcceptance evidence: 10,000 logical synthetic events with retries converge to one accepted row, usage increment and eligible job per event within the stated window. Include unchanged legacy contracts and an explicit conflict policy. Show measurement methodology and a budget for clean-path latency, proposed at no more than 10% p95 regression. No production data or billing integration.\n\nLearning: transactions, idempotency, backwards-compatible HTTP contracts, observability and fault testing. Preparation: TypeScript + SQL, basic transactions.",

      githubLink: "https://github.com/Telemetry-Tracker/telemetry-tracker",
    },

    {
      title: "Reliable Check-in Scheduling",

      description:
        "A scheduled check and a late scheduler are different things: a missed evaluator tick must not look like proof that a monitored service is down. Telemetry Tracker already has a check-in evaluator and health plumbing.",

      tech: [
        "TypeScript",
        "PostgreSQL",
        "Workers",
        "Controlled Clocks",
        "SQL",
      ],

      problemStatement:
        "A scheduled check and a late scheduler are different things: a missed evaluator tick must not look like proof that a monitored service is down. Telemetry Tracker already has a check-in evaluator and health plumbing.",

      focusArea:
        "Choose one check-in path. Make late work and unknown states observable and define reconciliation after interrupted scheduling. Compare cron plus catch-up against a leased polling design; explain clock and time-zone assumptions. Preserve the current meaning of a user-configured monitor. No rewrite of scheduling across the platform and no real notifications.",

      contributionGuide:
        "Weeks 1–2: document existing scheduling and establish a reproducible synthetic clock baseline. Propose a state machine, recovery policy and two design options.\n\nWeeks 3–4: implement a narrow local prototype with diagnostics and an explicit overlap/restart policy.\n\nWeeks 5–6: replay late ticks, dual workers and recovery scenarios with a stub receiver; benchmark and document operations.\n\nAcceptance evidence: A local harness with 10,000 synthetic monitors can distinguish delayed, unknown and overdue cases; restart and overlapping evaluations do not duplicate logical transitions. A proposed recovery budget is within two configured ticks after dependencies return. Show p95 lag, query load and failure-state coverage; justify calendar behavior with fixtures where relevant.\n\nLearning: scheduling under failure, state machines, monitoring and operational runbooks. Preparation: TypeScript, SQL and test clocks.",

      githubLink: "https://github.com/Telemetry-Tracker/telemetry-tracker",
    },

    {
      title: "Scalable Event Browsing",

      description:
        "The Events dashboard already has occurrence details and page navigation. Its current query shape includes counts and offset paging; deep pages and ties deserve a measured experiment.",

      tech: [
        "PostgreSQL",
        "TypeScript",
        "Next.js",
        "SQL",
        "React",
      ],

      problemStatement:
        "The Events dashboard already has occurrence details and page navigation. Its current query shape includes counts and offset paging; deep pages and ties deserve a measured experiment.",

      focusArea:
        "Choose a stable browsing contract for one event list, including concurrent inserts, tied timestamps, filtering and navigation history. Compare offset paging, seek paging and anchored windows; explain exact counts versus has-more. Preserve scope checks and existing functionality. Export, streaming dashboards and replacing the database are out of scope.",

      contributionGuide:
        "Weeks 1–2: baseline the real query over synthetic skewed data, map the current browser-to-database flow, and present an RFC comparing strategies and index costs.\n\nWeeks 3–4: implement one compatible path with deterministic ordering, URL-based navigation and local UI integration.\n\nWeeks 5–6: test keyboard and narrow-width use, compare execution plans and performance, and explain rollback and operating costs.\n\nAcceptance evidence: At 100k and 1M generated rows, stable traversal does not duplicate or unintentionally skip records in the defined window, including ties and concurrent inserts. Demonstrate project-scope compatibility and keyboard navigation. Aim to halve p95 for a deep page on the agreed fixture, or explain a measured result that falsifies the hypothesis and why it matters.\n\nLearning: query plans, indexes, cursor contracts, front-end data flow and benchmark design. Preparation: SQL and TypeScript; React is helpful.",

      githubLink: "https://github.com/Telemetry-Tracker/telemetry-tracker",
    },

    {
      title: "Anomaly Detection",

      description:
        "Fixed count/rate thresholds and comparisons across windows are useful but can overreact to small samples, weekday effects or gaps in data. Build and evaluate one explainable signal without adding a notification system.",

      tech: [
        "TypeScript",
        "SQL",
        "Time Series Analysis",
        "Statistics",
        "Offline Evaluation",
      ],

      problemStatement:
        "Fixed count/rate thresholds and comparisons across windows are useful but can overreact to small samples, weekday effects or gaps in data. Build and evaluate one explainable signal without adding a notification system.",

      focusArea:
        "Pick one event-count series. Compare the current threshold baseline with one robust alternative, such as EWMA or rolling median/MAD; a seasonal comparator is optional. State how much data is needed, how to treat missing/late points, and where the result cannot be trusted. Output a local report with the baseline, observation, support size and reason for each signal. Do not wire into the scheduler, notifications or production ingestion.",

      contributionGuide:
        "Week 1: define the metric, label synthetic spikes, low-volume counts, gaps and normal variation; reproduce the fixed baseline.\n\nWeek 2: write an RFC, choose one model and pre-register holdout scenarios, tuning limits, metrics and compute budget.\n\nWeeks 3–4: implement a deterministic offline backtest and per-signal explanations; test sparse data, cold starts, late events and timezone boundaries if relevant.\n\nWeeks 5–6: compare the same holdout at several scales, publish limitations and a runbook, and demonstrate where the baseline still wins.\n\nAcceptance evidence: Report precision, recall, false positives and detection delay on an unchanged, labeled holdout and run-time/SQL costs separately. Proposed target: 20% fewer false positives at matched recall; a defensible negative result is acceptable. Unknown intervals must not be interpreted as zero, runs are reproducible, and the feature makes no outbound calls.\n\nLearning: baseline design, time-series validation, confounders, statistics, explainable outputs and product judgment. Preparation: TypeScript or SQL, basic statistics.",

      githubLink: "https://github.com/Telemetry-Tracker/telemetry-tracker",
    },

    {
      title: "OpenTelemetry Bridge",

      description:
        "Users who already run OpenTelemetry need a small path for interoperable telemetry without replacing their existing stack. The OTLP bridge issue is a roadmap item, not an existing customer OTLP API. Internal monitoring alone does not provide this bridge.",

      tech: [
        "TypeScript",
        "OpenTelemetry",
        "OTLP",
        "HTTP",
        "Local Collector",
        "Observability",
      ],

      problemStatement:
        "Users who already run OpenTelemetry need a small path for interoperable telemetry without replacing their existing stack. The OTLP bridge issue is a roadmap item, not an existing customer OTLP API. Internal monitoring alone does not provide this bridge.",

      focusArea:
        "Prototype one optional outbound signal. Recommended default: structured error records mapped to OTLP logs, with trace correlation only where real context is present. A span is a defensible alternative only if a real operation, timing and parent context can be shown. Compare an SDK exporter and a worker-side mapping, choose one, and explain retry, queue bounds and data minimization. No OTLP ingest, trace store, UI or production deployment.",

      contributionGuide:
        "Week 1: map field semantics and define a minimal allowlist, then create two synthetic services and a local collector/sink.\n\nWeek 2: write the RFC comparing ownership, propagation and reliability; freeze the signal, cardinality budget and unsupported cases.\n\nWeeks 3–4: deliver one end-to-end optional adapter. Verify valid OTLP data, correlation and controlled collector failures without touching the event-ingest write path.\n\nWeeks 5–6: measure baseline and enabled overhead, exercise a bounded outage/recovery, and deliver an operator note and technical demo.\n\nAcceptance evidence: The unmodified local collector accepts all supported fixture records. Correlation is correct for every fixture that actually carries trace context; absence is explicit. With the bridge off, no outbound requests occur. Generated secret/identity fixtures do not cross the allowlist. Demonstrate bounded backlog, target <10% p95 overhead in the agreed clean workload (or explain the measured trade-off), and document retry/duplicate semantics without promising exactly-once.\n\nLearning: interoperable schemas, context propagation, asynchronous I/O, backpressure, privacy and standards-based integration. Preparation: TypeScript, HTTP and debugging; container familiarity helps.",

      githubLink: "https://github.com/Telemetry-Tracker/telemetry-tracker",
    },
  ],
},


// PINNeAPPle-Labs

pinneapplelabs: {
  name: "PINNeAPPle-Labs",
  tagline: "",

  description:
    "PINNeAPPle-Labs develops open-source Physics AI tools for solving, simulating, forecasting and designing physical systems, with reproducible scientific evidence and physics-informed validation.",

  heroImage: "/orgs/PINNeAPPle-Labs.png",

  website: "https://pinneapple-labs.github.io/PINNeAPPle/",
  chat: "",
  repo: "https://github.com/PINNeAPPle-Labs",
  email: "yan@pinneapple.org",

  focusAreas: [
    "Python",
    "JAX",
    "PyTorch",
    "NumPy",
    "SciPy",
    "pytest",
    "matplotlib",
    "YAML",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "pinneapple-labs.github.io/PINNeAPPle",
      href: "https://pinneapple-labs.github.io/PINNeAPPle/",
    },
    {
      label: "GitHub",
      value: "github.com/PINNeAPPle-Labs",
      href: "https://github.com/PINNeAPPle-Labs",
    },
    {
      label: "Main Repository",
      value: "github.com/PINNeAPPle-Labs/PINNeAPPle",
      href: "https://github.com/PINNeAPPle-Labs/PINNeAPPle",
    },
    {
      label: "Email",
      value: "yan@pinneapple.org",
      href: "mailto:yan@pinneapple.org",
    },
    {
      label: "Discord",
      value: "demariel",
    },
    {
      label: "Point of Contact",
      value: "Yan Barros",
    },
    {
      label: "LinkedIn",
      value: "Yan Barros",
      href: "https://www.linkedin.com/in/yan-barros-yan/",
    },
    {
      label: "Quickstart",
      value: "GETTING_STARTED.md",
      href: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/blob/main/GETTING_STARTED.md",
    },
    {
      label: "Contributor Guide",
      value: "CONTRIBUTING.md",
      href: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/blob/main/CONTRIBUTING.md",
    },
    {
      label: "Code of Conduct",
      value: "CODE_OF_CONDUCT.md",
      href: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/blob/main/CODE_OF_CONDUCT.md",
    },
    {
      label: "Security Policy",
      value: "SECURITY.md",
      href: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/blob/main/SECURITY.md",
    },
    {
      label: "Architecture Module Map",
      value: "docs/architecture/module_map.md",
      href: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/blob/main/docs/architecture/module_map.md",
    },
    {
      label: "Engineering Walkthrough",
      value: "docs/program/walkthrough",
      href: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/tree/main/docs/program/walkthrough",
    },
    {
      label: "Template Catalogue",
      value: "templates",
      href: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/tree/main/templates",
    },
  ],

  mentors: [
    {
      name: "Yan Barros",
      desc:
        "Founder and maintainer of PINNeAPPle; CEO & Co-Founder of ChordIQ, focused on scientific machine learning, physics-informed modelling and engineering AI. Primary mentor for all five project ideas and the organisation point of contact. Mentor responsibilities: proposal review, support during community bonding, weekly guidance during coding, timely feedback on pull requests, and final evaluation. Use public issue discussions for technical work and a private channel only for sensitive reports.",
      discord: "demariel",
      email: "yan@pinneapple.org",
      linkedin: "https://www.linkedin.com/in/yan-barros-yan/",
    },
  ],

  projects: [
    {
      title: "JAX Backend & Boundary Conditions",

      description:
        "The public PhysicalProblem path already has a partial JAX backend. Its shared residual supports a limited set of conditions; normal-based boundary conditions are still an explicit gap. Extend the existing architecture rather than create a second library or port the entire model zoo.",

      tech: [
        "Python",
        "JAX (optional)",
        "PyTorch",
        "NumPy",
        "pytest",
        "existing shared residual engine",
      ],

      problemStatement:
        "The public PhysicalProblem path already has a partial JAX backend. Its shared residual supports a limited set of conditions; normal-based boundary conditions are still an explicit gap. Extend the existing architecture rather than create a second library or port the entire model zoo.",

      focusArea:
        "Scientific computing, backend interoperability, PDE boundary conditions, numerical parity and regression testing.",

      contributionGuide:
        "Level and prerequisites: Advanced — Python, JAX, automatic differentiation and PDEs\n\nAudit the current boundary sampler and residual-engine contract. Implement outward-normal propagation for axis-aligned box faces, Neumann flux and Robin conditions; resolve tag-selected boundary sampling if it is still needed and small enough. Compare JAX and PyTorch residuals on fixed inputs, seeds and float64. Document unsupported geometry and interface conditions. Keep the JAX dependency optional.\n\nMilestones:\n• Weeks 1–2: reproduce current refusal; agree a manufactured solution, normals and parity tolerance; add tests for face/tag sampling.\n• Weeks 3–4: implement normal propagation and Neumann/Robin residuals; run deterministic parity and weight/sign tests.\n• Weeks 5–6: validate manufactured heat/Poisson cases; add negative tests, runnable example, documentation and final report.\n\nExpected outcomes and acceptance:\nAt least two CPU-reproducible manufactured cases (Neumann with a well-posed condition and Robin); same residual and objective within a predeclared float64 tolerance; tests for incorrect sign, unsupported conditions and missing optional dependency; no silent fallback. Benchmark compile/steady timing separately if measured. Interface coupling, a general JAX Trainer and GPU speedups are out of scope.\n\nRoadmap issues:\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3457\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3458\n\nPrimary mentor: Yan Barros",

      githubLink: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3457",
    },

    {
      title: "Calibrated Uncertainty Quantification for Physics AI",

      description:
        "Predictive uncertainty is useful only when evaluated against held-out cases. Existing UQ and coverage checks provide a starting point, but we need a consistent, reproducible calibration protocol for small engineering surrogates.",

      tech: [
        "Python",
        "NumPy",
        "SciPy",
        "PyTorch",
        "matplotlib",
        "pytest",
        "existing pinneapple_analysis and public evidence interfaces",
      ],

      problemStatement:
        "Predictive uncertainty is useful only when evaluated against held-out cases. Existing UQ and coverage checks provide a starting point, but we need a consistent, reproducible calibration protocol for small engineering surrogates.",

      focusArea:
        "Predictive uncertainty, calibration, held-out evaluation, applicability domains and scientific reporting.",

      contributionGuide:
        "Level and prerequisites: Intermediate–advanced — statistics, machine learning and scientific Python\n\nReuse existing UQ utilities; implement or strengthen a deep-ensemble baseline and split-conformal intervals for a scalar observable from a parametric heat or beam surrogate. Use disjoint train/calibration/test groups by physical parameter regime. Report nominal and empirical coverage, interval width and error, plus an OOD stress test. Expose machine-readable uncertainty evidence through public interfaces; do not change proprietary VeriPhysics rules.\n\nMilestones:\n• Weeks 1–2: audit UQ code; freeze a synthetic/analytic dataset, seeds, grouped splits and calibration protocol.\n• Weeks 3–4: evaluate uncalibrated and calibrated intervals, including low-data conditions; add tests for data leakage and invalid uncertainty inputs.\n• Weeks 5–6: report coverage and width with sample size and uncertainty, document OOD failure, add local demo and evidence record.\n\nExpected outcomes and acceptance:\nExecutable CPU benchmark on held-out cases at 80% and 90% nominal levels; report empirical coverage with sample count/confidence interval, sharpness and point error. Predeclare the decision threshold and report fail/insufficient evidence rather than claiming universal coverage. Add reproducibility and invalid-input tests. No claim of distribution-free coverage under distribution shift.\n\nRoadmap issues:\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/439\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/1938\n\nPrimary mentor: Yan Barros",

      githubLink: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/439",
    },

    {
      title: "Engineering Templates & High-Level Physics AI API",

      description:
        "New engineering users need a small number of discoverable, reusable examples that go from physical inputs to a checked result. Existing templates, presets and the high-level API should be made easier to apply without duplicating the core architecture.",

      tech: [
        "Python",
        "NumPy/SciPy",
        "PyTorch (where needed)",
        "YAML",
        "pytest",
        "existing public high-level API",
      ],

      problemStatement:
        "New engineering users need a small number of discoverable, reusable examples that go from physical inputs to a checked result. Existing templates, presets and the high-level API should be made easier to apply without duplicating the core architecture.",

      focusArea:
        "Developer experience, reusable engineering workflows, documentation, public API integration and regression tests.",

      contributionGuide:
        "Level and prerequisites: Intermediate — Python, basic engineering and software testing\n\nCreate or improve two end-to-end recipes using existing APIs: parametric heat conduction (temperature and heat flux) and laminar internal pipe flow (pressure drop and flow). Compare current presets/templates first; extend missing pieces rather than duplicate. Include SI units, parameter bounds, solver/reference comparison, output artifacts, clear failure behavior and a short Python/YAML how-to where already supported. No external commercial solver or CAD requirement.\n\nMilestones:\n• Weeks 1–2: audit templates/high-level API and agree exact supported inputs and independent references.\n• Weeks 3–4: deliver both reusable recipes and input-validation tests; use existing public API and avoid unnecessary new dependencies.\n• Weeks 5–6: add clean-install smoke tests, examples and docs; verify results against reference and record unsupported cases.\n\nExpected outcomes and acceptance:\nTwo self-contained CPU recipes from documented inputs to results/evidence. Quantify error vs a stated analytical reference, predeclare tolerance and test physically invalid parameters. Provide runnable scripts, tests, units, assumptions and limitations; preserve existing API behavior. No full Studio or CAD-workflow rewrite.\n\nRoadmap issues:\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3281\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/552\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3328\n\nPrimary mentor: Yan Barros",

      githubLink: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3281",
    },

    {
      title: "Composite Mechanics: Classical Lamination Theory",

      description:
        "Composite structures need constitutive models that account for ply orientation and orthotropic elastic properties. The 2027 composite mechanics epic spans many capabilities; a small verified CLT nucleus is a practical first contribution.",

      tech: [
        "Python",
        "NumPy/SciPy",
        "pytest",
        "existing mechanics and validation modules",
      ],

      problemStatement:
        "Composite structures need constitutive models that account for ply orientation and orthotropic elastic properties. The 2027 composite mechanics epic spans many capabilities; a small verified CLT nucleus is a practical first contribution.",

      focusArea:
        "Orthotropic constitutive laws, laminate stiffness, numerical validation and mechanics education.",

      contributionGuide:
        "Level and prerequisites: Advanced — solid mechanics, linear algebra and Python\n\nAudit existing solid mechanics code. Implement or extend plane-stress reduced stiffness Q, transformed Q̄, A/B/D matrices, membrane-bending response and ply stress recovery for linear elastic laminates. Document ply stacking, coordinate/sign/unit conventions. Use symmetric cross-ply and unsymmetric layups and an independently calculated reference. Include admissibility checks; thermal resultants only if time remains.\n\nMilestones:\n• Weeks 1–2: literature/reference audit and independent hand-computed cases; specify units, stacking and sign conventions.\n• Weeks 3–4: implement constitutive/ABD routines and ply recovery; test symmetry, coupling and valid/invalid material inputs.\n• Weeks 5–6: compare to independent solutions, provide a laminate example, diagnostic evidence and limitations.\n\nExpected outcomes and acceptance:\nTests for single-ply orientation, symmetric layup B≈0, unsymmetric nonzero coupling, positive/admissible stiffness and an independent reference case with justified tolerance. Deliver docs and local reproducible demonstration. No failure certification, nonlinear damage, FSDT, 3D FEM, aeroelasticity or production design claims.\n\nRoadmap issues:\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3399\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3401\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3404\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3409\n\nPrimary mentor: Yan Barros",

      githubLink: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3399",
    },

    {
      title: "Reproducible Scientific Benchmarks & Physics Verification",

      description:
        "Industrial Physics AI needs evidence that is independently reproducible, rather than attractive plots or accuracy claims without provenance. The benchmark program tracks research targets and partial results; this project strengthens the public evidence trail.",

      tech: [
        "Python",
        "NumPy/SciPy",
        "PyTorch where relevant",
        "pytest",
        "public PINNeAPPle benchmark and physics-check tooling",
      ],

      problemStatement:
        "Industrial Physics AI needs evidence that is independently reproducible, rather than attractive plots or accuracy claims without provenance. The benchmark program tracks research targets and partial results; this project strengthens the public evidence trail.",

      focusArea:
        "Benchmark reproducibility, reference baselines, provenance, verification and falsification tests.",

      contributionGuide:
        "Level and prerequisites: Intermediate — scientific Python, experiment design and reproducibility\n\nRe-run one small existing cold-plate or analytical heat benchmark under a frozen protocol and add a CPU-sized methodological replication from the #3150 backlog (prefer PDEBench subset only after licensing and data audit; fallback to a manufactured heat/Poisson case explicitly labeled as independent baseline). Compare to analytical or independent numerical reference, preserve splits/seeds/hardware, compute error and relevant physics checks, save artifacts with hashes and model cards if training occurs. Use public evidence interfaces only.\n\nMilestones:\n• Weeks 1–2: select cases after data/license/compute audit, fix comparison protocol and thresholds; reproduce the existing reference run.\n• Weeks 3–4: implement the second small case and baseline; run comparable metrics and deliberately corrupted/invalid controls.\n• Weeks 5–6: publish reproducible scripts/configs and evidence report, record limitations and artifact integrity; update #3150 truthfully.\n\nExpected outcomes and acceptance:\nTwo runnable benchmark protocols with provenance and exact commands; independent reference, quantitative accuracy and physical residual/conservation where applicable; positive and negative evidence tests; reload parity and checksums for trained artifacts. Distinguish exact reproduction, methodological replication and simulation-only results. Report negative results; leave incomplete study checkboxes open.\n\nRoadmap issues:\n• https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3150\n\nPrimary mentor: Yan Barros",

      githubLink: "https://github.com/PINNeAPPle-Labs/PINNeAPPle/issues/3150",
    },
  ],
},

// FlexMeasures

flexmeasures: {
  name: "FlexMeasures",
  tagline: "",

  description:
    "FlexMeasures is an open-source energy scheduling and forecasting engine for flexible assets (batteries, EVs, heat pumps, industrial processes). It is an LF Energy project, created and maintained by Seita Energy Flexibility BV (Amsterdam, NL).",

  heroImage: "/orgs/FlexMeasures.png",

  website: "https://flexmeasures.io",
  chat: "",
  repo: "https://github.com/flexMeasures/flexmeasures-mcp",
  email: "nicolas@seita.nl",

  focusAreas: [
    "Python",
    "MCP",
    "pytest",
    "GitHub Actions",
    "Docker",
    "uv/PyPI",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "flexmeasures.io",
      href: "https://flexmeasures.io",
    },
    {
      label: "LF Energy",
      value: "lfenergy.org/projects/flexmeasures",
      href: "https://lfenergy.org/projects/flexmeasures/",
    },
    {
      label: "GitHub",
      value: "github.com/flexMeasures/flexmeasures-mcp",
      href: "https://github.com/flexMeasures/flexmeasures-mcp",
    },
    {
      label: "Email",
      value: "nicolas@seita.nl",
      href: "mailto:nicolas@seita.nl",
    },
    {
      label: "Point of Contact",
      value: "Nicolas Höning",
    },
    {
      label: "LinkedIn",
      value: "Nicolas Höning",
      href: "https://www.linkedin.com/in/nhoening/",
    },
  ],

  mentors: [
    {
      name: "Nicolas Höning",
      desc:
        "Co-founder & CEO, Seita Energy Flexibility; FlexMeasures maintainer. PhD in Computer Science (TU Delft, energy flexibility optimization); 20+ years in software development, ~15 in energy optimization; leads FlexMeasures development at Seita; active in LF Energy, with recent talks at FOSDEM and the LF Energy Summit on the S2 standard.",
      email: "nicolas@seita.nl",
      linkedin: "https://www.linkedin.com/in/nhoening/",
    },
    {
      name: "Mohamed Belhsan Hmida",
      desc:
        "Software developer & ML Engineer, Seita Energy Flexibility (works on FlexMeasures). Aspiring Ai Engineer with a strong background in data science and machine learning. Skilled in Python, SQL , TensorFlow, PyTorch, and Scikit-Learn, among other technologies. Experienced in developing AI-driven solutions and leveraging advanced NLP techniques for impactful projects.",
      email: "mohamed@seita.nl",
      linkedin: "https://www.linkedin.com/in/mohamedbelhsanhmida/",
    },
  ],

  projects: [
    {
      title: "Take the FlexMeasures MCP server from prototype to first release: testing, compatibility and hardening",

      description:
        "The FlexMeasures platform optimizes energy flows for flexible assets like EVs, heat pumps, ACs, industrial processes etc. It thus helps to save energy costs, and to allow more renewable energy on grids. FlexMeasures comprises a light digital twin of energy sites, energy data, forecasts & scheduling. it is a multi-tenant setup and allows to automate recurring and computation-heavy tasks in queues. For outside users, it offers a rich API and UI - but obviously in the AI age users would like the help if their AI agents to learn what their data on FlexMeasures is, what they could do and ask their own questions, with the help if their own agent. This will unlock for many users a greater effectiveness in working with this platform.\n\nIn the FlexMeasures project, we created a PoC for an MCP server (github.com/flexMeasures/flexmeasures-mcp) that lets AI agents build and operate complete energy-flexibility sites: create assets and sensors, post time-series data, trigger forecasting and scheduling jobs, poll results, and manage report automations. The server exists and works (stdio and HTTP transports, a read-only mode, a plugin system), but it is a prototype: it has never been systematically tested across the MCP client ecosystem, it has no automated end-to-end tests, and it has not been properly released. Before it can be listed in the MCP Registry and trusted by real users, it needs real-world evaluation, automated verification, and hardening of what breaks.",

      tech: [
        "Python 3.11+",
        "MCP 2.x",
        "pytest",
        "GitHub Actions",
        "Docker",
        "uv/PyPI",
        "FlexMeasures REST API (Python/Flask, PostgreSQL)",
      ],

      problemStatement:
        "The FlexMeasures platform optimizes energy flows for flexible assets like EVs, heat pumps, ACs, industrial processes etc. It thus helps to save energy costs, and to allow more renewable energy on grids. FlexMeasures comprises a light digital twin of energy sites, energy data, forecasts & scheduling. it is a multi-tenant setup and allows to automate recurring and computation-heavy tasks in queues. For outside users, it offers a rich API and UI - but obviously in the AI age users would like the help if their AI agents to learn what their data on FlexMeasures is, what they could do and ask their own questions, with the help if their own agent. This will unlock for many users a greater effectiveness in working with this platform.\n\nIn the FlexMeasures project, we created a PoC for an MCP server (github.com/flexMeasures/flexmeasures-mcp) that lets AI agents build and operate complete energy-flexibility sites: create assets and sensors, post time-series data, trigger forecasting and scheduling jobs, poll results, and manage report automations. The server exists and works (stdio and HTTP transports, a read-only mode, a plugin system), but it is a prototype: it has never been systematically tested across the MCP client ecosystem, it has no automated end-to-end tests, and it has not been properly released. Before it can be listed in the MCP Registry and trusted by real users, it needs real-world evaluation, automated verification, and hardening of what breaks.\n\nDeployment model:\nThe MCP server is a stateless client of the FlexMeasures REST API, so hosting is simple: any FlexMeasures host (Seita’s cloud, a self-hosting customer, an EMS vendor) runs it as a sidecar container next to their FlexMeasures server, behind a reverse proxy at e.g. /mcp, while individual developers run it locally via uvx against their own instance. A hosted multi-user endpoint (e.g. ems.seita.energy/mcp) additionally needs per-user authentication, OAuth 2.1 per the MCP spec or an authenticating proxy in front, since HTTP mode is currently single-identity. Because the server holds no state of its own, it scales horizontally by just adding replicas.",

      focusArea:
        "Testing and QA; compatibility evaluation across MCP clients; error handling and API hardening; CI/CD and release engineering; developer experience and documentation; small read-only tool additions that complete the operational surface (e.g. audit-log access). Explicitly out of scope: new optimization features, UI work.",

      contributionGuide:
        "Students work from a public issue roadmap in the repository, grouped into milestones that map onto the 6-week coding phase (1 Feb - 15 Mar 2027):\n\n• Milestone 1: Baseline (weeks 1-2)\n• Milestone 2: Compatibility and evaluation (weeks 2-3)\n• Milestone 3: Test automation (weeks 3-5)\n• Milestone 4: Release polish (weeks 5-6)\n• Demo & stretch\n\nSee the issues page for more details.\n\nExpected outcomes (“done” looks like):\n• pip install flexmeasures-mcp works and a tagged first release exists\n• A merged compatibility matrix in the docs, with an issue per discrepancy\n• Green end-to-end CI against a dockerized FlexMeasures instance\n• A quickstart tutorial a newcomer can actually follow\n\nThis is deliberately work that AI coding agents cannot do on the student’s behalf: installing, observing, comparing, and documenting what actually happens. Students who use AI tools are welcome (see our AI policy below), but the core deliverables are evaluated artifacts: matrices, test harnesses, tutorials.\n\nHow to apply to this project (about 1-2 hours; no account on our platform needed):\n1. Start your own FlexMeasures stack: clone github.com/FlexMeasures/flexmeasures, then docker compose build && docker compose up (see the “Running a complete stack with docker-compose” page in the dev docs). The API is served on http://localhost:5000 and a toy account with demo data is created on first start (credentials are in the toy tutorial docs). You do NOT need to add flexmeasures-mcp to the compose stack: the MCP server runs on your own machine and talks to the stack over HTTP.\n2. Run the MCP server locally: uvx flexmeasures-mcp with FLEXMEASURES_HOST=localhost:5000 (SSL auto-disables for localhost) and FLEXMEASURES_EMAIL / FLEXMEASURES_PASSWORD set to the toy account credentials.\n3. Connect an MCP client (e.g. npx @modelcontextprotocol/inspector, or Claude Desktop / Cursor using the stdio config in the README) and execute the bundled build_site_and_run_schedule walkthrough prompt.\n4. File at least one real issue in this repo describing friction you hit (setup, tools, errors, docs).\n5. Submit a proposal: which roadmap issues you would tackle and in what order, how you will prove completion, what risks you see, and which AI tools you used while preparing.\n\nWoC 6.0 screens applicants for project quality (inactive or gimmicky applications are filtered out), and each organisation holds an onboarding session for its selected contributors. Our run-and-report step exists so your proposal is concrete and reviewable; after selection we will invite you to our onboarding session.\n\nAI policy (also in CONTRIBUTING.md): AI tools are welcome. You must understand every line you submit and be able to explain it in review; you own the result, including green CI; mention which tools you used in your PR.\n\nCommunication: WoC Discord for day-to-day; GitHub issues and PRs for all project work.\n\nMentor availability: proposal review during Community Bonding / ideation (10-31 Jan 2027); weekly guidance and check-ins during the Coding Phase (1 Feb - 15 Mar 2027); final evaluation during the Evaluation Phase (15 Mar - 7 Apr 2027); closing ceremony 10 Apr 2027.",

      githubLink: "https://github.com/flexMeasures/flexmeasures-mcp",
    },
  ],
},

// Apich Organization

apichorganization: {
  name: "Apich Organization",
  tagline: "",

  description:
    "Apich Organization: An open-source organization dedicated in advancing the Rust ecosystem.",

  heroImage: "/orgs/Apich Organization.png",

  website: "https://apich.org/",
  chat: "https://discord.gg/D5e2czMTT9",
  repo: "https://github.com/Apich-Organization",
  email: "info@apich.org",

  focusAreas: [
    "Rust",
    "Bazel",
    "C++",
    "LLVM IR",
    "C",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "apich.org",
      href: "https://apich.org/",
    },
    {
      label: "GitHub",
      value: "github.com/Apich-Organization",
      href: "https://github.com/Apich-Organization",
    },
    {
      label: "Discord",
      value: "Join Community",
      href: "https://discord.gg/D5e2czMTT9",
    },
    {
      label: "Zulip",
      value: "apich.zulipchat.com",
      href: "https://apich.zulipchat.com/",
    },
    {
      label: "Community Forum",
      value: "forum.apich.org",
      href: "https://forum.apich.org/",
    },
    {
      label: "Bluesky",
      value: "apich.org",
      href: "https://bsky.app/profile/apich.org",
    },
    {
      label: "Open Collective",
      value: "opencollective.com/apich-organization",
      href: "https://opencollective.com/apich-organization",
    },
    {
      label: "Contributor Policy",
      value: "docs.apich.org/policies/contributor-policy",
      href: "https://docs.apich.org/policies/contributor-policy",
    },
    {
      label: "Security Policy",
      value: "docs.apich.org/policies/security-policy",
      href: "https://docs.apich.org/policies/security-policy",
    },
    {
      label: "Code of Conduct",
      value: "docs.apich.org/policies/code-of-conduct",
      href: "https://docs.apich.org/policies/code-of-conduct",
    },
    {
      label: "Email",
      value: "info@apich.org",
      href: "mailto:info@apich.org",
    },
    {
      label: "Security Team Email",
      value: "security@apich.org",
      href: "mailto:security@apich.org",
    },
    {
      label: "R&D Lab Email",
      value: "research@apich.org",
      href: "mailto:research@apich.org",
    },
    {
      label: "Administration Team Email",
      value: "admin@apich.org",
      href: "mailto:admin@apich.org",
    },
    {
      label: "Point of Contact",
      value: "Xinyu Yang (Pana Yang)",
    },
    {
      label: "Point of Contact Email",
      value: "Xinyu.Yang@apich.org",
      href: "mailto:Xinyu.Yang@apich.org",
    },
    {
      label: "Point of Contact Bluesky",
      value: "panayang.apich.org",
      href: "https://bsky.app/profile/panayang.apich.org",
    },
    {
      label: "Point of Contact Wikipedia",
      value: "User:Yangpana",
      href: "https://zh.wikipedia.org/wiki/User:Yangpana",
    },
    {
      label: "Point of Contact ORCID",
      value: "0009-0007-2600-0948",
      href: "https://orcid.org/0009-0007-2600-0948",
    },
  ],

  mentors: [
    {
      name: "Xinyu Yang (Pana Yang)",
      desc:
        "Currently serving as a project co-maintainer, R&D Lab member, Fiscal admin, and Code of Conduct Committee member. Previously led both the Security and Development teams. ORCID: https://orcid.org/0009-0007-2600-0948",
      discord: "panayang",
      email: "Xinyu.Yang@apich.org",
    },
    {
      name: "Owen Yang",
      desc:
        "Currently serving as a project co-maintainer and a member of the Code of Conduct Committee.",
      discord: "owenygy",
      email: "Owen.Yang@apich.org",
      linkedin: "https://www.linkedin.com/in/owen-yang-ba286aa4/",
    },
  ],

  projects: [
    {
      title: "rssn & aevia",

      description:
        "Scientific computing is fragmented across symbolic algebra systems, numerical libraries, and runtime unit-checking wrappers, so dimensional mistakes and symbolic–numeric mismatches surface late and performance-critical kernels are difficult to reuse across languages. RSSN addresses this with a unified Rust engine — an e-graph-based symbolic core with replayable proofs, a large numerical kernel library, CPU/GPU execution backends, and a stable C ABI with Python, Julia, C++, and R bindings. Aevia builds a dimension-checked functional language and full toolchain (compiler, LSP/DAP, package registry) on top of RSSN. This project invites students to extend the stack — numerical kernels, proof and dimension infrastructure, language tooling, bindings, and documentation — while preserving correctness, numerical verification, and cross-language consistency.",

      tech: [
        "Rust",
        "Bazel",
        "C++",
        "LLVM IR",
      ],

      problemStatement:
        "Scientific computing is fragmented across symbolic algebra systems, numerical libraries, and runtime unit-checking wrappers, so dimensional mistakes and symbolic–numeric mismatches surface late and performance-critical kernels are difficult to reuse across languages. RSSN addresses this with a unified Rust engine — an e-graph-based symbolic core with replayable proofs, a large numerical kernel library, CPU/GPU execution backends, and a stable C ABI with Python, Julia, C++, and R bindings. Aevia builds a dimension-checked functional language and full toolchain (compiler, LSP/DAP, package registry) on top of RSSN. This project invites students to extend the stack — numerical kernels, proof and dimension infrastructure, language tooling, bindings, and documentation — while preserving correctness, numerical verification, and cross-language consistency.",

      focusArea:
        "• [rssn] Symbolic reasoning and certified calculus: e-graph rewriting (CERG), trusted proof kernel (TPK), conditional rewrites, polynomial SOS/CAD certificates, integration decisions, and measure-interchange proofs\n• [rssn] Numerical kernels and performance: quadrature, ODE/SDE/PDE solvers, linear algebra, special functions, SIMD/GPU execution backends, and reproducible benchmarks\n• [rssn] Cross-language embedding: kernel manifest, host callbacks, C ABI, Python/Julia/C++/R bindings and conformance cases\n• [aevia] Dimension and unit type systems, language and compiler: dimensional inference, unit conversion, type checking, Core IR, JIT, LSP/DAP, and the package registry\n• [rssn & aevia] Developer tooling, documentation, bilingual guides, and reproducible scientific workflows",

      contributionGuide:
        "Student Contribution Guide (Idea Page): https://forum.apich.org/d/3\n\nGitHub Repositories:\n• https://github.com/Apich-Organization/rssn\n• https://github.com/Apich-Organization/aevia\n\nProject Documentation Pages:\n• https://docs.apich.org/projects/rssn\n• https://docs.apich.org/projects/aevia",

      githubLink: "https://github.com/Apich-Organization/rssn",
    },

    {
      title: "bincode-next",

      description:
        "Rust still lacks a compact, extremely fast binary serialization format that combines wire compatibility with the bincode ecosystem, modern capabilities (zero-copy access, bit-level packing, schema fingerprints, CBOR, async decoding, no_std), and rigorous memory-safety verification. Bincode-next began after the original bincode project ceased development following a doxxing incident, and is now the most downloaded and widely adopted bincode successor in the Rust ecosystem, ranking in the top 100 of its category on lib.rs. It continues the bincode 2.x line on Rust edition 2024 with SIMD varint scanning, a derive-based zero-copy builder API, compile-time size bounds, and Miri/Loom/fuzzing-backed unsafe code. Students can help harden correctness and interoperability, extend features such as bit-packing and zero-copy, improve performance and portability, and grow benchmarks, documentation, and migration guidance — without breaking the wire format or the performance contract.",

      tech: [
        "Rust",
      ],

      problemStatement:
        "Rust still lacks a compact, extremely fast binary serialization format that combines wire compatibility with the bincode ecosystem, modern capabilities (zero-copy access, bit-level packing, schema fingerprints, CBOR, async decoding, no_std), and rigorous memory-safety verification. Bincode-next began after the original bincode project ceased development following a doxxing incident, and is now the most downloaded and widely adopted bincode successor in the Rust ecosystem, ranking in the top 100 of its category on lib.rs. It continues the bincode 2.x line on Rust edition 2024 with SIMD varint scanning, a derive-based zero-copy builder API, compile-time size bounds, and Miri/Loom/fuzzing-backed unsafe code. Students can help harden correctness and interoperability, extend features such as bit-packing and zero-copy, improve performance and portability, and grow benchmarks, documentation, and migration guidance — without breaking the wire format or the performance contract.",

      focusArea:
        "• Wire-format correctness and interoperability: bincode 1.x/2.x compatibility, RFC 8949 CBOR and deterministic encoding, schema fingerprinting, serde attribute coverage\n• Performance engineering: SIMD varint scanning, bulk copy, zero-copy layouts, Criterion benchmarks, and regression tracking\n• Memory safety and verification: Miri, Loom, fuzzing, bounded decoding, and audit of unsafe in zero-copy and SIMD paths\n• Feature development: bit-packing, zero-copy relative pointers, compile-time size bounds, async-fiber decoding, and no_std support\n• Documentation, migration tooling, examples, and ecosystem adoption",

      contributionGuide:
        "Student Contribution Guide (Idea Page): https://forum.apich.org/d/4\n\nGitHub Repository:\n• https://github.com/Apich-Organization/bincode\n\nProject Documentation Page:\n• https://docs.apich.org/projects/bincode-next",

      githubLink: "https://github.com/Apich-Organization/bincode",
    },

    {
      title: "dtact",

      description:
        "Mainstream Rust async runtimes are stackless and centralized, which complicates C/C++ interoperability and can become a bottleneck for Bag-of-Tasks and parallel batch workloads under hot-core contention. dtact explores a different design: non-preemptive stackful fibers allocated from a lock-free ContextPool, a decentralized P2P mesh scheduler with localized work deflection, hand-written assembly context switchers for x86_64/AArch64/RISC-V 64/LoongArch64, zero-copy futures, and a C ABI — with dtact-util providing pluggable native, Tokio, and sync I/O layers. Students can help extend scheduler capabilities, architecture portability, FFI ergonomics, async I/O modules, observability, and rigorous benchmarking.",

      tech: [
        "Rust",
        "C",
      ],

      problemStatement:
        "Mainstream Rust async runtimes are stackless and centralized, which complicates C/C++ interoperability and can become a bottleneck for Bag-of-Tasks and parallel batch workloads under hot-core contention. dtact explores a different design: non-preemptive stackful fibers allocated from a lock-free ContextPool, a decentralized P2P mesh scheduler with localized work deflection, hand-written assembly context switchers for x86_64/AArch64/RISC-V 64/LoongArch64, zero-copy futures, and a C ABI — with dtact-util providing pluggable native, Tokio, and sync I/O layers. Students can help extend scheduler capabilities, architecture portability, FFI ergonomics, async I/O modules, observability, and rigorous benchmarking.",

      focusArea:
        "• Scheduler and runtime internals: P2P mesh deflection, priority/affinity/topology controls, stack safety, cancellation, and structured concurrency\n• Architecture portability and assembly context switchers: x86_64, AArch64 (BTI/PAC), RISC-V 64, LoongArch64\n• C/C++ FFI and embedding: dtact.h/dtact.hpp, procedural macros, zero-copy futures, and C++ RAII wrappers\n• dtact-util async I/O: native io_uring/IOCP/kqueue, Tokio backend, sync primitives, process/signal/stream modules\n• Benchmarking, fuzzing/Loom verification, observability, and documentation",

      contributionGuide:
        "Student Contribution Guide (Idea Page): https://forum.apich.org/d/6\n\nGitHub Repository:\n• https://github.com/Apich-Organization/dtact\n\nProject Documentation Page:\n• https://docs.apich.org/projects/dtact",

      githubLink: "https://github.com/Apich-Organization/dtact",
    },

    {
      title: "ensia",

      description:
        "LLVM-based obfuscators have traditionally relied on central virtualizer interpreters that collapse once a single dispatch loop is recovered, and older OLLVM/Hikari forks lag behind modern LLVM toolchains. Ensia (OLLVM-Next) rebuilds the transformation engine for LLVM 21–23+ with 15 interleaved passes in a 12-stage non-linear cascade, aiming at symbolic-solver and dynamic-taint state-space explosion without a single point of failure. It ships reproducible evaluation across 79 cryptographic targets and a public crackme challenge, under an explicit dual-use ethics policy. Students can contribute to pass engineering, LLVM and Rust frontend compatibility, testing and configuration tooling, evaluation methodology, and documentation.",

      tech: [
        "C++",
        "C",
      ],

      problemStatement:
        "LLVM-based obfuscators have traditionally relied on central virtualizer interpreters that collapse once a single dispatch loop is recovered, and older OLLVM/Hikari forks lag behind modern LLVM toolchains. Ensia (OLLVM-Next) rebuilds the transformation engine for LLVM 21–23+ with 15 interleaved passes in a 12-stage non-linear cascade, aiming at symbolic-solver and dynamic-taint state-space explosion without a single point of failure. It ships reproducible evaluation across 79 cryptographic targets and a public crackme challenge, under an explicit dual-use ethics policy. Students can contribute to pass engineering, LLVM and Rust frontend compatibility, testing and configuration tooling, evaluation methodology, and documentation.",

      focusArea:
        "• Obfuscation pass engineering: MBA, chaos state machine / control-flow flattening, vector obfuscation, indirect branching, anti-hook and anti-debug passes, string and constant encryption\n• LLVM 21–23+ compatibility and Rust frontend support (RustCompat, version shims, CI matrix)\n• Correctness and testing: obfuscation test suite, crash/edge-case reduction, configuration validation and diagnostics\n• Evaluation and reverse-engineering benchmarks: angr/Z3 harness, additional cryptographic targets, reproducible reports\n• Dual-use governance, documentation, and CTF/challenge design",

      contributionGuide:
        "Student Contribution Guide (Idea Page): https://forum.apich.org/d/7\n\nGitHub Repository:\n• https://github.com/Apich-Organization/ensia\n\nProject Documentation Page:\n• https://docs.apich.org/projects/ensia",

      githubLink: "https://github.com/Apich-Organization/ensia",
    },

    {
      title: "cargo-jit",

      description:
        "Rust's default edit–build–test loop pays repeated compiler startup, cold analysis, and full test re-runs even for small edits, because mainstream build tools keep compilation largely stateless between invocations. cargo-jit is an experimental toolchain built on forks of rustc and Cargo that keeps compiler processes resident, compiles hot code through a Cranelift JIT backend with in-memory metadata, schedules hot-library compilation as a DAG, and incrementally selects affected tests — exposed as cargo jit check, build, run, and test. It is primarily an internal development tool for Apich Organization's own workspaces, released publicly and available for external use. Students can help evaluate its performance, harden the daemon and cache/checkpoint paths, improve diagnostics and cross-platform packaging, and document its architecture — without needing to modify the core Rust compiler front end.",

      tech: [
        "Rust",
        "LLVM IR",
      ],

      problemStatement:
        "Rust's default edit–build–test loop pays repeated compiler startup, cold analysis, and full test re-runs even for small edits, because mainstream build tools keep compilation largely stateless between invocations. cargo-jit is an experimental toolchain built on forks of rustc and Cargo that keeps compiler processes resident, compiles hot code through a Cranelift JIT backend with in-memory metadata, schedules hot-library compilation as a DAG, and incrementally selects affected tests — exposed as cargo jit check, build, run, and test. It is primarily an internal development tool for Apich Organization's own workspaces, released publicly and available for external use. Students can help evaluate its performance, harden the daemon and cache/checkpoint paths, improve diagnostics and cross-platform packaging, and document its architecture — without needing to modify the core Rust compiler front end.",

      focusArea:
        "• Resident compiler and JIT execution: Cranelift two-tier codegen, in-memory metadata and query persistence, hot-library DAG scheduling, archive worker pools\n• Build-system integration: the cargo jit command, compiler input capture and protocol, native worker pool, daemon lifecycle\n• Correctness and verification: worker crash/restart handling, checkpoint and cache validation, incremental test selection semantics, fault-injection and concurrency testing\n• Observability and performance: structured traces, benchmark harnesses against ordinary Cargo, cache-hit and scheduling analysis\n• Cross-platform packaging and documentation: Linux/macOS/Windows x86-64 and ARM64 archives, installers, rustup integration, architecture and rebase guides",

      contributionGuide:
        "Student Contribution Guide (Idea Page): https://forum.apich.org/d/8\n\nGitHub Repositories:\n• https://github.com/Apich-Organization/rust\n• https://github.com/Apich-Organization/cargo\n\nProject Documentation Page:\n• https://docs.apich.org/projects/cargo-jit",

      githubLink: "https://github.com/Apich-Organization/rust",
    },
  ],
},

// OBLIQ.in

obliqin: {
  name: "OBLIQ.in",
  tagline: "",

  description:
    "OBLIQ.in is an audit and compliance workflow platform designed for small and mid-sized Chartered Accountant (CA) firms. We are building technology-driven solutions to simplify financial workflows, automate document processing, and improve operational efficiency through modern software engineering and AI-powered tools.",

  heroImage: "/orgs/OBLIQ in.png",

  website: "https://www.obliq.in",
  chat: "",
  repo: "https://github.com/OBLIQ-in",
  email: "naman@obliq.in",

  focusAreas: [
    "Next.js 15",
    "React",
    "TypeScript",
    "Tailwind CSS v4",
    "Lucide React",
    "GSAP",
    "CSS Animations",
    "Python",
    "PyMuPDF",
    "RapidOCR",
    "PP-OCRv4",
    "ONNX Runtime",
    "FastAPI",
    "GitHub Actions",
    "PyPI",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "obliq.in",
      href: "https://www.obliq.in",
    },
    {
      label: "GitHub",
      value: "github.com/OBLIQ-in",
      href: "https://github.com/OBLIQ-in",
    },
    {
      label: "Email",
      value: "naman@obliq.in",
      href: "mailto:naman@obliq.in",
    },
    {
      label: "Discord",
      value: "naman_iitm",
    },
    {
      label: "Point of Contact",
      value: "Naman Jha",
    },
    {
      label: "LinkedIn",
      value: "Naman Jha",
      href: "https://www.linkedin.com/in/naman-iitm/",
    },
  ],

  mentors: [
    {
      name: "Rahul Kate",
      desc:
        "OS Developer.",
      email: "rahulkate173@gmail.com",
      linkedin: "https://www.linkedin.com/in/rahul-kate-775437325/",
    },
    {
      name: "Abhiraj adhikary",
      desc:
        "Founding Engineer 2.",
      email: "abhirajadhikary06@gmail.com",
      linkedin: "https://www.linkedin.com/in/abhirajadhikary06/",
    },
    {
      name: "Bhavika",
      desc:
        "",
      email: "bhavika2844@gmail.com",
      linkedin: "https://www.linkedin.com/in/bhavika-188495281/",
    },

     {
      name: "Kanan Sangal",
      desc:
        "",
      email: "kanansangal@gmail.com",
      linkedin: "https://www.linkedin.com/in/kanan-sangal/",
    },

    
  ],

  projects: [
    {
      title: "OBLIQ Website — Modern CA Workflow Platform",

      description:
        "Small and mid-sized CA firms often rely on fragmented tools and manual processes to manage their workflows. OBLIQ aims to provide a modern digital platform that simplifies these processes and improves accessibility, usability, and operational efficiency.",

      tech: [
        "Next.js 15",
        "React",
        "TypeScript",
        "Tailwind CSS v4",
        "Lucide React",
        "GSAP",
        "CSS Animations",
      ],

      problemStatement:
        "Small and mid-sized CA firms often rely on fragmented tools and manual processes to manage their workflows. OBLIQ aims to provide a modern digital platform that simplifies these processes and improves accessibility, usability, and operational efficiency.",

      focusArea:
        "• Frontend engineering\n• UI/UX design and accessibility\n• Responsive web development\n• Performance optimization\n• Component architecture\n• API integration\n• Testing and documentation",

      contributionGuide:
        "Contributors will work on improving and extending the OBLIQ web platform.\n\nPotential contributions include:\n1. Developing reusable and maintainable UI components.\n2. Improving responsive layouts and accessibility.\n3. Optimizing page loading and rendering performance.\n4. Implementing new dashboard and workflow interfaces.\n5. Integrating frontend components with backend APIs.\n6. Writing tests and improving developer documentation.\n\nSuggested Milestones:\n• Community Bonding: Understand the existing architecture, codebase, and contribution guidelines.\n• Phase 1: Codebase familiarization, issue analysis, and implementation planning.\n• Phase 2: Development of assigned features and UI improvements.\n• Phase 3: Testing, debugging, optimization, and code reviews.\n• Final Phase: Documentation, pull request completion, and final evaluation.\n\nExpected Outcome: A more scalable, accessible, maintainable, and user-friendly web platform.\n\nMentor Responsibilities:\n• Review student proposals during Community Bonding.\n• Help contributors understand project architecture and technical requirements.\n• Provide regular technical guidance and code reviews.\n• Monitor progress throughout the coding phase.\n• Participate in final project evaluation.\n\nAdditional Contribution Guidelines:\n• All contributions will follow the respective repository's contribution guidelines.\n• Contributors are expected to maintain clean, readable, and maintainable code.\n• All major changes should be submitted through Pull Requests.\n• Regular communication and progress updates will be encouraged.\n• Mentors will provide feedback through code reviews and scheduled discussions.",

      githubLink: "https://github.com/OBLIQ-in/OBLIQ-Website",
    },

    {
      title: "OBLIQ OCR — Intelligent Document Processing Engine",

      description:
        "Financial and compliance workflows involve processing large volumes of PDF documents, scanned files, and image-based records. Extracting structured information from these documents manually is time-consuming and inefficient.\n\nOBLIQ OCR aims to provide an accessible and developer-friendly OCR engine that enables efficient text extraction from digital and scanned documents.",

      tech: [
        "Python",
        "PyMuPDF",
        "RapidOCR",
        "PP-OCRv4",
        "ONNX Runtime",
        "FastAPI",
        "GitHub Actions",
        "PyPI",
      ],

      problemStatement:
        "Financial and compliance workflows involve processing large volumes of PDF documents, scanned files, and image-based records. Extracting structured information from these documents manually is time-consuming and inefficient.\n\nOBLIQ OCR aims to provide an accessible and developer-friendly OCR engine that enables efficient text extraction from digital and scanned documents.",

      focusArea:
        "• Optical Character Recognition (OCR)\n• Document processing and parsing\n• Python library development\n• Backend API development\n• Performance optimization\n• Testing and automation\n• Documentation and developer experience",

      contributionGuide:
        "Contributors will work on extending the OCR engine and improving its reliability, performance, and usability.\n\nPotential contributions include:\n1. Improving PDF and image preprocessing pipelines.\n2. Enhancing OCR accuracy and handling complex document layouts.\n3. Supporting additional document formats.\n4. Developing structured text extraction and output pipelines.\n5. Improving processing speed and memory efficiency.\n6. Building and extending FastAPI endpoints.\n7. Writing unit tests and integration tests.\n8. Improving packaging, CI/CD, and documentation.\n\nSuggested Milestones:\n• Community Bonding: Understand the OCR pipeline, existing architecture, and testing environment.\n• Phase 1: Identify limitations and implement preprocessing improvements.\n• Phase 2: Develop assigned OCR features and document-processing capabilities.\n• Phase 3: Benchmark performance, improve reliability, and add tests.\n• Final Phase: Documentation, integration, pull request reviews, and final evaluation.\n\nExpected Outcome: A more robust, extensible, and developer-friendly OCR engine suitable for document-intensive workflows.\n\nMentor Responsibilities:\n• Review student proposals during Community Bonding.\n• Help contributors understand project architecture and technical requirements.\n• Provide regular technical guidance and code reviews.\n• Monitor progress throughout the coding phase.\n• Participate in final project evaluation.\n\nAdditional Contribution Guidelines:\n• All contributions will follow the respective repository's contribution guidelines.\n• Contributors are expected to maintain clean, readable, and maintainable code.\n• All major changes should be submitted through Pull Requests.\n• Regular communication and progress updates will be encouraged.\n• Mentors will provide feedback through code reviews and scheduled discussions.",

      githubLink: "https://github.com/OBLIQ-in/obliq-OCR",
    },
  ],
},

trustpointlabs: {
  name: "Trustpoint Labs GmbH",
  tagline: "",

  description:
    "Trustpoint Labs provides engineering, integration and support for industrial cybersecurity and machine identity management. Its work builds on Trustpoint, an MIT-licensed open-source PKI platform maintained by Campus Schwarzwald. Trustpoint helps industrial devices, machines and applications obtain and manage digital certificates. The six proposed student projects extend its deployment options, interfaces, device integration and operational tooling. Each project can be developed independently using local test environments.",

  heroImage: "/orgs/Trustpoint Labs.png",

  website: "https://trustpoint-labs.com/",
  chat: "",
  repo: "https://github.com/Trustpoint-Project/trustpoint",
  email: "contact@trustpoint-labs.com",

  focusAreas: [
    "Kubernetes & Helm deployment",
    "MCP write interface",
    "Trustpoint Agent in Rust",
    "Bluetooth credential distribution",
    "EST over CoAP",
    "Automated PKI reporting",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "trustpoint-labs.com",
      href: "https://trustpoint-labs.com/",
    },
    {
      label: "GitHub",
      value: "github.com/Trustpoint-Project/trustpoint",
      href: "https://github.com/Trustpoint-Project/trustpoint",
    },
    {
      label: "Documentation",
      value: "trustpoint.readthedocs.io",
      href: "https://trustpoint.readthedocs.io/en/latest/",
    },
    {
      label: "License",
      value: "MIT",
    },
    {
      label: "Contribution Guidelines",
      value: "CONTRIBUTING.md",
      href: "https://github.com/Trustpoint-Project/trustpoint/blob/main/CONTRIBUTING.md",
    },
    {
      label: "Email",
      value: "contact@trustpoint-labs.com",
      href: "mailto:contact@trustpoint-labs.com",
    },
    {
      label: "Point of Contact",
      value: "Florian Handke",
    },
    {
      label: "Point of Contact Email",
      value: "florian.handke@trustpoint-labs.com",
      href: "mailto:florian.handke@trustpoint-labs.com",
    },
    {
      label: "Discord",
      value: "fhatcsw",
    },
    {
      label: "LinkedIn",
      value: "Florian Handke",
      href: "https://www.linkedin.com/in/florian-handke",
    },
  ],

  mentors: [
    {
      name: "Florian Handke",
      desc:
        "Managing Director, Technical Department, Trustpoint Labs GmbH. Florian co-created Trustpoint and led its technical development. His work focuses on applied cryptography, PKI and industrial device identities. He also teaches industrial security at DHBW Stuttgart and the University of Stuttgart. Florian will review student proposals during ideation, guide implementation through regular progress discussions and code reviews, and evaluate final contributions against agreed milestones. The number of accepted students will be aligned with mentoring capacity.",
      discord: "fhatcsw",
      email: "florian.handke@trustpoint-labs.com",
      linkedin: "https://www.linkedin.com/in/florian-handke",
    },
  ],

  projects: [
    {
      title: "Kubernetes & Helm deployment",

      description:
        "Trustpoint supports container-based deployment. Users with Kubernetes infrastructure need a repeatable installation and upgrade path that respects application state and PKI key storage.",

      tech: [
        "Kubernetes",
        "Helm",
        "Docker",
        "YAML",
        "PostgreSQL",
        "GitHub Actions",
      ],

      problemStatement:
        "Trustpoint supports container-based deployment. Users with Kubernetes infrastructure need a repeatable installation and upgrade path that respects application state and PKI key storage.\n\nProposed single-instance deployment; high availability is outside the minimum scope.",

      focusArea:
        "• Analyse the container deployment and map its services, configuration and persistent data to Kubernetes resources.\n• Build a Helm chart with Services, configurable ingress, secrets references, storage, health probes and resource settings.\n• Validate installation and upgrade on a local cluster; document external database configuration and recovery considerations.",

      contributionGuide:
        "Difficulty: Intermediate\n\nMilestones:\n• Weeks 1–2: design and first working implementation.\n• Weeks 3–4: complete the minimum scope.\n• Weeks 5–6: security and regression tests, documentation, demonstration and pull request.\n\nExpected outcome:\nA working, tested Helm chart for a single Trustpoint instance.\n\nOptional extensions: OCI chart publishing, network policies or K3s validation.\n\nGitHub repository: https://github.com/Trustpoint-Project/trustpoint\nMentor: Florian Handke\n\nContribution guidelines: https://github.com/Trustpoint-Project/trustpoint/blob/main/CONTRIBUTING.md",

      githubLink: "https://github.com/Trustpoint-Project/trustpoint",
    },

    {
      title: "MCP write interface",

      description:
        "Trustpoint has a read-only Model Context Protocol (MCP) interface. Write tools would let authorized AI clients perform selected device and certificate operations without bypassing application policy.",

      tech: [
        "Python",
        "Django",
        "MCP",
        "REST",
        "JSON Schema",
        "pytest",
      ],

      problemStatement:
        "Trustpoint has a read-only Model Context Protocol (MCP) interface. Write tools would let authorized AI clients perform selected device and certificate operations without bypassing application policy.\n\nWrite tools must use existing application authorization and business logic.",

      focusArea:
        "• Review the existing MCP server and permission model; define a small allowlist of write tools.\n• Implement device registration and selected certificate lifecycle operations with strict input validation, scoped permissions and auditable results.\n• Test rejected requests, repeated operations and approval enforcement for sensitive actions.",

      contributionGuide:
        "Difficulty: Intermediate–advanced\n\nMilestones:\n• Weeks 1–2: design and first working implementation.\n• Weeks 3–4: complete the minimum scope.\n• Weeks 5–6: security and regression tests, documentation, demonstration and pull request.\n\nExpected outcome:\nA tested MCP write interface for an agreed subset of device and certificate operations.\n\nOptional extensions: Additional tools, dry-run support or approval-aware workflow execution.\n\nGitHub repository: https://github.com/Trustpoint-Project/trustpoint\nMentor: Florian Handke\n\nContribution guidelines: https://github.com/Trustpoint-Project/trustpoint/blob/main/CONTRIBUTING.md",

      githubLink: "https://github.com/Trustpoint-Project/trustpoint",
    },

    {
      title: "Trustpoint Agent in Rust",

      description:
        "The existing Python agent requires a Python runtime. A compatible native implementation could simplify deployment on industrial Linux devices and edge gateways.",

      tech: [
        "Rust",
        "Cargo",
        "Tokio",
        "Serde",
        "TLS libraries",
        "Linux",
        "GitHub Actions",
      ],

      problemStatement:
        "The existing Python agent requires a Python runtime. A compatible native implementation could simplify deployment on industrial Linux devices and edge gateways.\n\nThe Rust agent must preserve the agreed protocol and security behavior.",

      focusArea:
        "• Review the Python agent, agree on a feature-parity matrix and implement configuration and authenticated communication.\n• Port an agreed lifecycle or deployment operation, including credential handling, error handling and reconnect behavior.\n• Demonstrate interoperability, test failure cases and produce native Linux builds with installation instructions.",

      contributionGuide:
        "Difficulty: Advanced\n\nMilestones:\n• Weeks 1–2: design and first working implementation.\n• Weeks 3–4: complete the minimum scope.\n• Weeks 5–6: security and regression tests, documentation, demonstration and pull request.\n\nExpected outcome:\nA native Rust agent implementing an agreed functional subset of the Python agent.\n\nOptional extensions: Further feature parity, ARM64 builds, systemd integration or comparative resource benchmarks.\n\nGitHub repository: https://github.com/Trustpoint-Project/trustpoint\nMentor: Florian Handke\n\nContribution guidelines: https://github.com/Trustpoint-Project/trustpoint/blob/main/CONTRIBUTING.md",

      githubLink: "https://github.com/Trustpoint-Project/trustpoint",
    },

    {
      title: "Bluetooth credential distribution",

      description:
        "Disconnected field devices may lack direct access to a certificate management server. A mobile operating device can carry authorized provisioning data between Trustpoint and a local BLE endpoint.",

      tech: [
        "Android",
        "Kotlin",
        "Bluetooth Low Energy (BLE)",
        "REST",
        "X.509",
        "Python",
      ],

      problemStatement:
        "Disconnected field devices may lack direct access to a certificate management server. A mobile operating device can carry authorized provisioning data between Trustpoint and a local BLE endpoint.\n\nThe phone carries public certificate data; device private keys remain on the device.",

      focusArea:
        "• Define one device-bound certificate transfer flow and a reference BLE peripheral using Linux or a suitable development board.\n• Implement authenticated retrieval and protected storage of the certificate on an Android device, plus BLE discovery and transfer.\n• Verify target identity, certificate/key binding and transfer integrity; test interrupted transfers and unauthorized requests.",

      contributionGuide:
        "Difficulty: Advanced\n\nMilestones:\n• Weeks 1–2: design and first working implementation.\n• Weeks 3–4: complete the minimum scope.\n• Weeks 5–6: security and regression tests, documentation, demonstration and pull request.\n\nExpected outcome:\nAn end-to-end demonstration of secure certificate delivery to a reference BLE device without direct network access to Trustpoint.\n\nOptional extensions: CSR collection, trust-anchor updates or return of device status and audit records.\n\nGitHub repository: https://github.com/Trustpoint-Project/trustpoint\nMentor: Florian Handke\n\nContribution guidelines: https://github.com/Trustpoint-Project/trustpoint/blob/main/CONTRIBUTING.md",

      githubLink: "https://github.com/Trustpoint-Project/trustpoint",
    },

    {
      title: "EST over CoAP",

      description:
        "Constrained endpoints may not be suited to conventional HTTPS-based certificate enrollment. EST over secure CoAP provides a standardized alternative for such environments (RFC 9148).",

      tech: [
        "Python",
        "CoAP",
        "DTLS",
        "X.509",
        "pytest",
        "Linux",
      ],

      problemStatement:
        "Constrained endpoints may not be suited to conventional HTTPS-based certificate enrollment. EST over secure CoAP provides a standardized alternative for such environments (RFC 9148).\n\nProposed integration with existing certificate issuance and enrollment policy.",

      focusArea:
        "• Study RFC 9148 and the existing EST implementation; select a compatible DTLS/CoAP stack and agree on supported operations.\n• Implement a minimal EST-coaps endpoint for CA certificate retrieval and simple enrollment, reusing Trustpoint policy and issuance logic.\n• Demonstrate enrollment with a reference client; test authentication, invalid CSRs, message fragmentation and error handling.",

      contributionGuide:
        "Difficulty: Advanced\n\nMilestones:\n• Weeks 1–2: design and first working implementation.\n• Weeks 3–4: complete the minimum scope.\n• Weeks 5–6: security and regression tests, documentation, demonstration and pull request.\n\nExpected outcome:\nA documented prototype of secure CoAP-based enrollment with reproducible interoperability tests.\n\nOptional extensions: Simple re-enrollment, constrained-device benchmarking or additional RFC 9148 operations.\n\nGitHub repository: https://github.com/Trustpoint-Project/trustpoint\nMentor: Florian Handke\n\nContribution guidelines: https://github.com/Trustpoint-Project/trustpoint/blob/main/CONTRIBUTING.md",

      githubLink: "https://github.com/Trustpoint-Project/trustpoint",
    },

    {
      title: "Automated PKI reporting",

      description:
        "PKI administrators need reproducible evidence of issued certificates, upcoming expiration and device identity status. Manual compilation of this information is time-consuming and difficult to repeat.",

      tech: [
        "Python",
        "Django",
        "HTML",
        "CSS",
        "PDF generation",
        "CSV",
        "pytest",
      ],

      problemStatement:
        "PKI administrators need reproducible evidence of issued certificates, upcoming expiration and device identity status. Manual compilation of this information is time-consuming and difficult to repeat.\n\nReports reflect authorized data access and do not certify regulatory compliance.",

      focusArea:
        "• Define a reusable report structure and permission-aware data queries for certificate inventory and expiration.\n• Implement report filters, summary statistics, tables and a web preview with PDF and CSV export.\n• Test report correctness, permissions and empty data sets; document how to add further report types.",

      contributionGuide:
        "Difficulty: Intermediate\n\nMilestones:\n• Weeks 1–2: design and first working implementation.\n• Weeks 3–4: complete the minimum scope.\n• Weeks 5–6: security and regression tests, documentation, demonstration and pull request.\n\nExpected outcome:\nA reusable reporting framework with certificate inventory and expiration reports.\n\nOptional extensions: Scheduled reports, audit activity reports, custom branding or cryptographic inventory exports.\n\nGitHub repository: https://github.com/Trustpoint-Project/trustpoint\nMentor: Florian Handke\n\nContribution guidelines: https://github.com/Trustpoint-Project/trustpoint/blob/main/CONTRIBUTING.md",

      githubLink: "https://github.com/Trustpoint-Project/trustpoint",
    },
  ],
},


// General Bots
generalbots: {
  name: "General Bots",
  tagline: "Unlock innovation",
  description: "General Bots is an MIT-licensed, self-hosted multi-agent AI platform written in Rust. It provides 80 sovereign workspace applications — Chat, Drive, Docs, Sheets, Slides, Mail, XRM/CRM, Billing, Calendar, Meetings, Vibe and Advanced RAG — running on the organisation's own infrastructure with local or hosted LLMs.\n\nOur objective is to unlock innovation and give each student the chance to become part of a movement that breaks Big Tech's dominance by creating their own AI company. Students will learn real open-source engineering and close a sliced MVP inside the platform as it exists today.",
  heroImage: "/orgs/General Bots.png",
  website: "https://generalbots.org",
  chat: "",
  repo: "https://github.com/generalbots/generalbots",
  email: "me@rodrigorodriguez.com",
  focusAreas: [
    "Chat/Drive (main consumer)",
    "Office Apps (Docs, Sheets, Slides, Email)",
    "Business Apps (XRM, Billing and more)",
    "Utility Apps",
    "Vibe",
    "Channels & Integrations",
    "Architecture",
    "Cloud/SaaS & Entrepreneurship"
  ],
  stats: [],
  contacts: [
    {
      label: "Organisation",
      value: "General Bots (Pragmatismo Inovações Ltda.)"
    },
    {
      label: "Website",
      value: "generalbots.org",
      href: "https://generalbots.org"
    },
    {
      label: "Documentation",
      value: "docs.generalbots.org",
      href: "https://docs.generalbots.org"
    },
    {
      label: "GitHub",
      value: "github.com/generalbots/generalbots",
      href: "https://github.com/generalbots/generalbots"
    },
    {
      label: "License",
      value: "MIT (open source since 2017)"
    },
    {
      label: "Email",
      value: "me@rodrigorodriguez.com",
      href: "mailto:me@rodrigorodriguez.com"
    },
    {
      label: "Point of Contact",
      value: "Rodrigo Rodriguez"
    },
    {
      label: "Phone",
      value: "+55 (21) 97210-2162",
      href: "tel:+5521972102162"
    },
    {
      label: "Discord",
      value: "me@rodrigorodriguez.com"
    },
    {
      label: "LinkedIn",
      value: "Rodrigo Rodriguez",
      href: "https://www.linkedin.com/in/rodrigo-rodriguez-bb7b5928b/"
    }
  ],
  mentors: [
    {
      name: "Rodrigo Rodriguez",
      desc: "Founder & Software Architect, Pragmatismo / General Bots. Software architect and developer with 300+ projects across web, cloud and enterprise systems. Leads General Bots architecture, UI/UX and developer tooling, and works on open-source community and technical documentation. Mentors students on Office Apps, Vibe, architecture and SaaS operations.\n\nAvailability: Available for proposal review during Community Bonding (25–31 Jan 2027), regular guidance during Coding (1 Feb–15 Mar 2027) and final evaluation (16–31 Mar 2027). Weekly check-ins, GitHub PR review and e-mail support (BRT, UTC-3).",
      discord: "me@rodrigorodriguez.com",
      email: "me@rodrigorodriguez.com",
      linkedin: "https://www.linkedin.com/in/rodrigo-rodriguez-bb7b5928b/"
    }
  ],
  projects: [
    {
      title: "General Bots",
      description: "Main Areas: Chat/Drive (main consumer) · Office Apps (Docs, Sheets, Slides, Email) · Business Apps (XRM, Billing, CRM/Sales, POS, Retail, HR, Tax, Banking) · Utility Apps (Calendar, Tasks, Meet, Notes, People, Database, Settings and other utilities) · Vibe · Channels & Integrations · Architecture · Cloud/SaaS & Entrepreneurship",
      tech: [
        "Rust (Axum, Diesel, Tokio)",
        "PostgreSQL",
        "HTMX",
        "HTML5/CSS3/JavaScript (vanilla ES modules)",
        "S3-compatible storage (OtterIO)",
        "Qdrant",
        "Valkey",
        "OIDC/Zitadel",
        "Stalwart mail server",
        "Linux",
        "Incus (only container layer)",
        "local/open-weight LLMs",
        "cloud infrastructure and SaaS deployment tooling"
      ],
      problemStatement: "Big Tech concentrates the AI stack, the data, the cloud and the customer relationship inside a few foreign platforms — and makes organisations, developers and society dependent on their pricing, terms and infrastructure. Organisations need a sovereign, self-hosted alternative to Microsoft 365 and Google Workspace without per-user licences or mandatory cloud lock-in. Students need a real path to own AI companies instead of only consuming Big Tech products. General Bots already delivers 80 workspace applications, the Vibe AI Dev Environment and a multi-tenant Rust platform. The challenge is to strengthen the product across Chat/Drive, Office Apps, Business Apps, Utility Apps, Vibe, Channels & Integrations, Architecture and Cloud/SaaS while giving each student the chance to create their own AI company on their own cloud, with their own stack and zero dependency on Big Tech players — and to offer customers that same possibility. This is a break with Big Tech's model, not just a new product. We are not asking for a finished product: we are asking for ideas in their purest stage, tested in sliced MVPs inside the platform as it exists today — even when they do not satisfy a KPI. That is how GB Lite was born.",
      focusArea: "Projects to Choose Inside General Bots Rust/HTMX platform:\n\n1. Chat/Drive (main consumer) — The primary user entry point and daily consumer surface: Chat, Drive, files and folders, uploads/downloads, search, sharing and permissions, knowledge/RAG, agents, real-time chat/WebSocket flows, offline behaviour, performance, accessibility and documentation.\n\n2. Office Apps (Docs, Sheets, Slides, Email) — Focus on the four core office products: Docs, Sheets, Slides and Email (Mail). Improve editing and formatting fidelity, import/export, templates, collaboration, search, accessibility, keyboard navigation, performance, tests and documentation.\n\n3. Business Apps (XRM, Billing and more) — Work on business-critical apps: XRM (CRM/Sales), Billing, POS, Retail, HR, Tax, Banking, Campaigns, Approvals, Tickets/Helpdesk and related workflows — data models, reports, permissions, compliance, integrations, tests and documentation.\n\n4. Utility Apps — Improve the supporting workspace utilities: Calendar, Tasks, Meet, Notes, People, Database, Research, Translation, Calculator, Clock/Timer, Weather, Photos, Player, Browser, Terminal, Settings and other utilities — usability, offline behaviour, accessibility, performance, tests and documentation.\n\n5. Vibe — Advance the AI Dev Environment: project creation, code generation, per-project databases, dev/prod twins, source control, deploy/publish flows, Incus VMs, knowledge graph, metering, UI/UX and developer documentation.\n\n6. Channels & Integrations — Build and harden channel adapters and external integrations: Email/SMTP/IMAP, WhatsApp, Telegram, Teams, Slack, SMS, voice, OAuth2 providers, banking/tax integrations, webhooks, sync/pagination/retry/token refresh, redaction, offline fixture tests and documentation.\n\n7. Architecture — Work on the Rust backend and platform contracts: modular crates, multi-tenancy and RBAC, security, storage, mail, search/RAG, observability, migrations, backups/restore, tests and API documentation.\n\n8. Cloud/SaaS & Entrepreneurship — Build the business and operations layer: tenant provisioning, sovereign cloud deployment, custom domains and white-label, billing/metering, onboarding, monitoring, support and go-to-market. Each student launches their own AI company, powered by General Bots, hosted on their own cloud/own stack — not at any Big Tech cloud and with zero dependency on Big Tech players. The student can even create their own cloud in a data center at home and sell automation services from there, using General Bots Cloud/SaaS management, which is also open source. Customers can have the same setup: their own cloud, their own stack and their own data.",
      contributionGuide: "Each student will choose one or more areas for technical contributions — Chat/Drive, Office Apps (Docs, Sheets, Slides, Email), Business Apps (XRM, Billing and others), Utility Apps, Vibe, Channels & Integrations, Architecture and/or Cloud/SaaS & Entrepreneurship — and will also create their own AI company powered by General Bots, using their own cloud and own stack. The objective is to give the student the chance to become part of a movement that breaks Big Tech's dominance: owning the company, the brand, the customer relationship, the data, the models, the infrastructure and the full stack — without hosting at any Big Tech cloud and with zero dependency on Big Tech players. The objective is not to finish the product. It is to advance in different areas, let each student give their own ideas in the implementation and close a sliced MVP inside the giant platform as it exists today — even if it does not satisfy a KPI. The pure idea comes first; delivery is a consequence. GB Lite is the reference: a focused slice of General Bots, available for Windows download with its Drive/Chat set at https://generalbots.org/#download. Students should feel free to propose new directions, experiment and build their own slice.\n\nThe company can target a local niche (for example clinics, law firms, accounting offices, schools, agencies or local government suppliers). Students are encouraged to define their own positioning and build a real, independent sovereign AI business — not merely a reseller. Customers must get the same chance: they can also have their own cloud, own stack and own AI environment, instead of depending on Big Tech. The student can even create their own cloud in a data center at home and sell automation services from there, using General Bots Cloud/SaaS management, which is also open source.\n\nSuggested milestones:\n\n1. Discovery and scope: audit the repository in the chosen area(s), select starter issues, define the target market and draft the company/cloud architecture.\n\n2. Technical contribution: deliver reviewed pull requests in Chat/Drive, Office Apps, Business Apps, Utility Apps, Vibe, Channels & Integrations, Architecture and/or Cloud/SaaS, with tests and documentation where applicable.\n\n3. Own cloud deployment: deploy a General Bots instance on the student's own cloud infrastructure using their own stack — which can even be a data center at home — with no Big Tech cloud hosting and zero dependency on Big Tech players; configure a tenant, custom domain/branding, backups and a basic support/onboarding flow using General Bots Cloud/SaaS management (open source).\n\n4. AI company and first customers: create the company identity and commercial offer, define pricing and packages, sell automation services from their own cloud/data center, onboard at least one pilot customer or design partner, and offer the customer the chance to also own their cloud/stack; collect feedback.\n\n5. Final delivery: publish a public technical demo, a repeatable deployment/sales playbook and the company landing page, with metrics for usage, costs and customer feedback.\n\nExpected outcomes: merged open-source contributions in the chosen area(s), a sliced MVP running inside General Bots, a working deployment on the student's own cloud and own stack — including, if desired, a data center at home selling automation services — and a new independent AI company ready to operate using the open-source General Bots Cloud/SaaS management. Documentation the next cohort can reuse is part of the delivery. Each student leaves with the technical skills, the company structure and the confidence to build a sovereign alternative to Big Tech, and to give their customers that same independence. The goal is not the finished product: it is the unlocked idea, the sliced MVP, the shared knowledge and the break with Big Tech.\n\nContribution guidelines:\n• All contributors must read AGENTS.md before opening a pull request. Key rules: no unwrap() / expect() in production paths, no #[allow()] suppressions, no CDN assets, source files under 450 lines, and documentation updates in botbook/ rather than scattered Markdown files.\n• Work is tracked through GitHub issues labelled woc-6.0 with small starter issues, clear acceptance criteria and “good first issue” markers where appropriate.\n• Each student maintains a short weekly update covering: technical PRs, cloud deployment status, company/customer progress and blockers.\n• PRs should include tests (where applicable), screenshots for UI changes and a concise description of verification performed.\n• All student contributions will be released under the repository's MIT licence with credit in release notes and contributor listings.\n\nWhy we are here — Unlock innovation\n\nWe are not here to finish a product. We are here to unlock innovation. General Bots is already a giant platform. The goal of this project is not to deliver a polished final product, but to advance in different areas, allow students to bring their own ideas into the implementation, and close a sliced MVP inside the platform as it exists today — even if that MVP does not satisfy a KPI. The idea matters in its purest stage. Innovation comes before delivery. That is how GB Lite was built: a focused slice of General Bots, available for Windows download with its Drive/Chat set at https://generalbots.org/#download. We do not idolize tech leaders. In this moment, every student is the “billionaire” of AI — not because of money, but because we carry in our hearts the capacity to create in order to help. General Bots is a union of broad forces with the same meaning: sharing knowledge for true innovation. That is the moral of this project. Big Tech will never allow this through salaries — this is bigger than a paycheck. This event is hosted by Google; we respect the house, and we will not be intimidated by it. We are here to build, to question, and to open the road.\n\nWhy WoC 6.0: Our objective is to unlock innovation and give each student the chance to become part of a movement that breaks Big Tech's dominance by creating their own AI company. We are not asking students to finish the product: we want them to advance across different areas, propose their own ideas in the implementation, and close a sliced MVP inside the platform as it exists today — even if it does not satisfy a KPI, as GB Lite did at https://generalbots.org/#download. Students will learn real open-source engineering across Chat/Drive, Office Apps (Docs, Sheets, Slides, Email), Business Apps (XRM, Billing and others), Utility Apps, Vibe, Channels & Integrations, Architecture and Cloud/SaaS & Entrepreneurship, and use General Bots on their own cloud to launch an independent, sovereign AI company. This is clear: the company must not be hosted at any Big Tech cloud and must have zero dependency on Big Tech players — own stack, own infrastructure, own data and own customer relationship. Each student can even create their own cloud in a data center at home and sell automation services from there, using General Bots Cloud/SaaS management, which is also open source. Customers must get the same chance: they can also own their cloud and stack, instead of renting a Big Tech platform. This is a break with Big Tech, not a new layer on top of it.\n\nMovement — General Bots Magazine, Blog & Partner Companies\n\nThis is not only a code project; it is part of a public movement led by companies like Sentient Pixel, OER Labs, Dario Executive Sales and MapAgency, together with Pragmatismo / General Bots — with the General Bots Magazine, the General Bots blog and public communication.\n\nMagazine: https://generalbots.org/magazine — editions include Nº 01 — Preto & Branco Veio (October 2026), Nº 02 — O Cavalo de General Bots (November 2026) and Nº 03 (December 2026).\n\nBlog: https://generalbots.org/blog — articles, technical essays and sovereignty stories.\n\nThe magazines and blog posts are the public voice of this movement: they document the sovereign AI work, show that a self-hosted stack owned by the organisation is possible, and inspire students, developers and customers to break with Big Tech dependency — creating their own AI companies, their own clouds and their own futures.",
      githubLink: "https://github.com/generalbots/generalbots"
    }
  ]
},

memoryos: {
  name: "MemoryOS",
  tagline: "Open-source persistent memory API for AI agents.",
  description:
    "MemoryOS is an open-source persistent memory API for AI agents. It helps applications retrieve current information with source evidence, track record changes, and handle conflicting updates that require review.",

  heroImage: "/orgs/MemoryOS.png",

  website: "https://memoryo.dev",
  chat: "",
  repo: "https://github.com/memengine/memory-api",
  email: "aditykushwaha69@gmail.com",

  focusAreas: [
    "Event ingestion and replay safety",
    "Source-correction review and visibility",
    "Retrieval consistency during cache or search-index lag",
    "API resilience and regression testing",
  ],

  stats: [],

  contacts: [
    {
      label: "Website",
      value: "memoryo.dev",
      href: "https://memoryo.dev",
    },
    {
      label: "GitHub",
      value: "github.com/memengine/memory-api",
      href: "https://github.com/memengine/memory-api",
    },
    {
      label: "Email",
      value: "aditykushwaha69@gmail.com",
      href: "mailto:aditykushwaha69@gmail.com",
    },
    {
      label: "Point of Contact",
      value: "ADITY",
    },
    {
      label: "LinkedIn",
      value: "ADITY",
      href: "https://www.linkedin.com/in/adity-kushwaha-a14677349",
    },
  ],

  mentors: [
    {
      name: "ADITY",
      desc:
        "Core Backend Maintainer. Mentor allocation to be confirmed. The mentor will review proposals, agree milestones, provide technical guidance and code reviews, coordinate weekly written progress updates, and complete the final evaluation.",
      email: "aditykushwaha69@gmail.com",
      linkedin: "https://www.linkedin.com/in/adity-kushwaha-a14677349",
    },
  ],

  projects: [
    {
      title: "MemoryOS Core API: Reliability and Source-Aware Memory Management",
      description:
        "MemoryOS is an open-source persistent memory API for AI agents. It helps applications retrieve current information with source evidence, track record changes, and handle conflicting updates that require review.",

      tech: [
        "Python 3.12+",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy",
        "Alembic",
        "Qdrant",
        "Redis",
        "Celery",
        "Docker",
        "Pytest",
        "GitHub Actions",
      ],

      problemStatement:
        "AI agents need up-to-date, trustworthy information when records change across conversations or external services. MemoryOS already persists source events, manages asynchronous writes, indexes records and supports correction review; the project will strengthen reliability in these existing backend workflows.",

      focusArea:
        "• Event ingestion and replay safety\n• Source-correction review and visibility\n• Retrieval consistency during cache or search-index lag\n• API resilience and regression testing",

      contributionGuide:
        "Contributors will audit existing coverage and deliver at least one substantive, maintainer-approved backend improvement. Extend the current test suite with three distinct lifecycle scenarios or variants: (1) retries or duplicate events must not create duplicate logical records; (2) pending and resolved corrections must preserve visibility rules, source evidence and history; (3) stale cache or index results must not override authoritative PostgreSQL state. Select currently uncovered or weakly tested variants after baseline review, then implement, test and document the agreed improvements in focused pull requests.\n\nContributor resources:\n• Architecture: https://github.com/memengine/memory-api/blob/main/ARCHITECTURE.md\n• Contribution guide: https://github.com/memengine/memory-api/blob/main/CONTRIBUTING.md\n• Development guide: https://github.com/memengine/memory-api/blob/main/DEVELOPMENT.md\n\nScope and safeguards: Backend API, service code, tests and related documentation only. Use synthetic data, mocked providers and disposable local services. Preserve tenant isolation, source provenance, review safeguards and compatibility. Production credentials or customer data are not required; larger schema or policy changes require maintainer approval.\n\nDevelopment milestones and expected deliverables:\n• Weeks 1–2: Run the contributor quickstart and relevant baseline checks. Trace ingestion, correction and retrieval behavior; review existing CI coverage. Agree on three scenario variants, a specific backend improvement, and measurable acceptance criteria. Deliver a short design note and reproducible baseline.\n• Weeks 3–4: Implement the approved backend change in focused pull requests. Add or strengthen deterministic tests for the agreed scenarios, including a retry, failure or recovery case. Demonstrate expected memory visibility, replay safety and history preservation; review changes with the mentor.\n• Weeks 5–6: Run relevant unit and disposable-service integration checks, plus the applicable existing CI/benchmark gates. Compare baseline and revised behavior; document test commands, results and limitations. Deliver a reproducible API demonstration or scenario report and final reviewed PRs.\n\nAcceptance: At least one reviewed backend implementation PR; regression coverage for three distinct scenarios with explicit expected outcomes; relevant existing checks passing; a reproducible before/after validation report; and updated technical documentation. For performance-focused changes, report baseline and revised latency using the same synthetic workload. No weakening of authorization or visibility checks.",

      githubLink: "https://github.com/memengine/memory-api",
    },
  ],
},

logchimp: {
  name: "LogChimp",
  tagline: "Customer feedback collection software.",
  description:
    "LogChimp is a customer feedback collection software giving product teams with a clear roadmap to build better, customer-driven products with confidence.",

  heroImage: "/orgs/LogChimp.png",

  website: "https://logchimp.app",
  chat: "https://logchimp.app/discord",
  repo: "https://github.com/logchimp/logchimp",
  email: "mittalyashu77@gmail.com",

  focusAreas: [
    "Codebase improvements (Frontend & Backend)",
    "Performance optimization",
    "Security vulnerabilities",
    "Bug fixes",
  ],

  stats: [],

  contacts: [
    {
      label: "Parent company",
      value: "Shinkly Private Limited",
    },
    {
      label: "Website",
      value: "logchimp.app",
      href: "https://logchimp.app",
    },
    {
      label: "GitHub",
      value: "github.com/logchimp/logchimp",
      href: "https://github.com/logchimp/logchimp",
    },
    {
      label: "Email",
      value: "mittalyashu77@gmail.com",
      href: "mailto:mittalyashu77@gmail.com",
    },
    {
      label: "Discord",
      value: "mittalyashu",
    },
    {
      label: "LinkedIn",
      value: "Yashu Mittal",
      href: "https://www.linkedin.com/in/mittalyashu/",
    },
  ],

  mentors: [
    {
      name: "Yashu Mittal",
      desc:
        "Founder (software engineer). Software engineer and founder building LogChimp.\n\nGitHub profile: https://github.com/mittalyashu/",
      discord: "mittalyashu",
      email: "mittalyashu77@gmail.com",
      linkedin: "https://www.linkedin.com/in/mittalyashu/",
    },
  ],

  projects: [
    {
      title: "LogChimp",
      description:
        "LogChimp is a customer feedback collection software giving product teams with a clear roadmap to build better, customer-driven products with confidence.",

      tech: [
        "Node.js (express)",
        "Vue.js",
        "Docker",
        "Vite/Vitest",
        "GitHub",
      ],

      problemStatement:
        "Customers feedback can be scattered on different places Emails, Spreadsheets, Slack messages and Social media. LogChimp helps de-clutter customer feedback and helps product teams build a customer-driven product development roadmap they can follow with confidence.",

      focusArea:
        "• Codebase improvements (Frontend & Backend)\n• Performance optimization\n• Security vulnerabilities\n• Bug fixes",

      contributionGuide:
        "LogChimp repositories operate under mandatory CLA (PRs are not merged without CLA acceptance).\n\nContributors propose scoped work across codebase improvements, performance, bug fixes, and security hardening.\n\nExample Work & Ideas:\n• Backend API improvements: Request validation, pagination/filtering consistency, cleaner error responses, and integration test coverage.\n• Performance optimization: Profiling slow endpoints/queries, reducing N+1 patterns or payload sizes, with before/after benchmarks.\n• Bug fixes: Reproducible issue tickets tagged for contributors.\n• Security hardening: Scoped input sanitization, auth edge cases, and safe dependency updates (report sensitive issues privately first).\n\nOut of Scope:\n• Unrequested architectural rewrites.\n\nExpected Outcomes:\n• CLA & review compliance: Mandatory CLA signed before merge, and timely responses to code review feedback.\n• AI Usage Policy: We welcome AI as a tool, but we strictly ban undisclosed or unverified AI output. All contributors must disclose any AI usage, manually test their code, and follow our full AI Usage Policy in the repository: https://github.com/logchimp/logchimp/blob/master/AI_POLICY.md\n• Production-ready, scoped PRs: Clean, reviewable Pull Requests that solve a specific issue or improvement without breaking existing behavior.\n• Automated test coverage: New or updated tests covering the changed API endpoints, bug fixes, or edge cases, with CI checks passing.\n• Measurable performance gains: For optimization tasks, documented before-and-after benchmarks (e.g., query count, response time, or payload size) showing a real improvement.\n• Clear security hygiene: Any identified vulnerability fixes include a safe reproduction test case and follow private disclosure first (no public exploit details in PRs/issues).\n• Updated documentation: Relevant API docs, inline comments, or changelogs updated to match the code changes.",

      githubLink: "https://github.com/logchimp/logchimp",
    },
  ],
},


eschatialabs: {
  name: "Eschatia Labs",
  tagline: "",

  description:
    "Eschatia Labs is an independent, non-profit, international open-source AI research lab based in Türkiye, founded by Mert Kaya and Betül Keleş Kaya. We are a growing team of 10+ researchers building small models for specific jobs, together with the open benchmarks that measure them: local task assistants, screen grounding models, decision models for English, Turkish and German, and explainable deepfake detection.",

  heroImage: "/orgs/Eschatia Labs.png",

  website: "https://eschatialabs.com",
  chat: "",
  repo: "https://github.com/EschatiaLabs",
  email: "founders@eschatialabs.com",

  focusAreas: [
    "LocalDive",
    "Tholos",
    "Deixis",
    "ReevesAgents",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "eschatialabs.com",
      href: "https://eschatialabs.com",
    },
    {
      label: "GitHub",
      value: "github.com/EschatiaLabs",
      href: "https://github.com/EschatiaLabs",
    },
    {
      label: "GitHub",
      value: "github.com/mertkayacs",
      href: "https://github.com/mertkayacs",
    },
    {
      label: "Hugging Face",
      value: "huggingface.co/eschatialabs",
      href: "https://huggingface.co/eschatialabs",
    },
    {
      label: "Contribution Guidelines",
      value: "CONTRIBUTING.md",
      href: "https://github.com/EschatiaLabs/.github/blob/main/CONTRIBUTING.md",
    },
    {
      label: "Email",
      value: "founders@eschatialabs.com",
      href: "mailto:founders@eschatialabs.com",
    },
    {
      label: "Point of Contact",
      value: "Mert Kaya",
    },
    {
      label: "Point of Contact Role",
      value: "Founder, Eschatia Labs",
    },
    {
      label: "Point of Contact Email",
      value: "founders@eschatialabs.com",
      href: "mailto:founders@eschatialabs.com",
    },
    {
      label: "Phone",
      value: "+90 530 831 59 46",
      href: "tel:+905308315946",
    },
    {
      label: "Discord",
      value: "mertkayacs",
    },
    {
      label: "LinkedIn",
      value: "Mert Kaya",
      href: "https://www.linkedin.com/in/mertkayacs",
    },
  ],

  mentors: [
    {
      name: "Mert Kaya",
      desc:
        "Role in the organisation: Founder\nProjects mentored: LocalDive, Tholos, Deixis, ReevesAgents\n\nMert Kaya is the founder of Eschatia Labs and a Senior AI Engineer at Enocta. He works on local task assistants, small decision and screen models, explainable deepfake detection, and tools that coordinate coding assistants. He holds an MSc in Computer Science from TED University. GitHub: https://github.com/mertkayacs",
      discord: "mertkayacs",
      email: "founders@eschatialabs.com",
      linkedin: "https://www.linkedin.com/in/mertkayacs",
    },
    {
      name: "Betül Keleş Kaya",
      desc:
        "Role in the organisation: Co-founder and Head of Design\nProjects mentored: LocalDive, Tholos, Deixis, ReevesAgents\n\nBetül Keleş Kaya is co-founder and head of design at Eschatia Labs, where she works on brand identity and web design, including the lab's pixel and engraving artwork. She is a master's student in architecture at Anhalt University of Applied Sciences (DIA) and graduated top of the architecture class at Çankaya University.\n\nDiscord: Not on Discord, please reach by email (founders@eschatialabs.com)",
      email: "founders@eschatialabs.com",
      linkedin: "https://www.linkedin.com/in/bet%C3%BClkele%C5%9F/",
    },
    {
      name: "Berk Demirci",
      desc:
        "Role in the organisation: Independent researcher\nProjects mentored: LocalDive, Tholos, Deixis, ReevesAgents\n\nBerk Demirci is an independent researcher at Eschatia Labs and co-author of the Deixis paper, which is submitted to ICAIIC 2027. He works on retrieval for AI assistants, training small models from larger ones, and AI agents. He is a part-time AI engineer at Enocta and a final-year computer engineering student at TED University. GitHub: https://github.com/demirciberk",
      discord: "knrlo",
      email: "demirciberk.db@gmail.com",
      linkedin: "https://www.linkedin.com/in/berkdemirci1/",
    },
  ],

  projects: [
    {
      title: "LocalDive: local, voice-driven computer use for macOS, Windows and Linux",

      description:
        "Most computer-use assistants run in the cloud, so screenshots and audio leave the user's machine, and many are tied to paid plans or specific regions. LocalDive is a free, open-source assistant that listens, answers, points and clicks with models that run on the user's own Mac, Windows PC or Linux machine. It has no account and sends no telemetry. It works in two modes: Do mode carries out a task (click, type, scroll, drag, open apps, press keys), and Show me mode points at the right control and explains the next step without clicking. A local MCP server and a Hermes Agent plugin let other agents use the same screen, input and voice tools.",

      tech: [
        "Python 3.11 to 3.13",
        "uv",
        "pytest",
        "Ruff",
        "local models served through Ollama, llama.cpp or any OpenAI-compatible endpoint",
        "Deixis vision-language models (GGUF)",
        "local speech models (sherpa-onnx with Moonshine, Kokoro and Piper, plus VoxCPM)",
        "Model Context Protocol (MCP)",
        "platform APIs for Windows, macOS and Linux X11",
        "GitHub Actions",
      ],

      problemStatement:
        "Most computer-use assistants run in the cloud, so screenshots and audio leave the user's machine, and many are tied to paid plans or specific regions. LocalDive is a free, open-source assistant that listens, answers, points and clicks with models that run on the user's own Mac, Windows PC or Linux machine. It has no account and sends no telemetry. It works in two modes: Do mode carries out a task (click, type, scroll, drag, open apps, press keys), and Show me mode points at the right control and explains the next step without clicking. A local MCP server and a Hermes Agent plugin let other agents use the same screen, input and voice tools.",

      focusArea:
        "• Linux desktop support (native Wayland capture and input)\n• Accessibility (accessibility-tree grounding, reduced motion)\n• Agent safety (scoped workflows, confirmation for risky actions)\n• MCP and agent integrations (browser control, tool results)\n• Voice (opt-in wake word, echo cancellation)\n• Installation and packaging (winget, AUR, signed builds and checksums)\n• Documentation, translations and platform testing",

      contributionGuide:
        "Contributors will work on open roadmap and help-wanted issues. Possible projects include:\n1. Native Wayland support on Linux (#28, #17). Add a Wayland input backend through the XDG RemoteDesktop portal, with ydotool as a fallback, and portal or PipeWire screen capture. The goal is a click-and-type task that works on GNOME and KDE Wayland without XWayland.\n2. Accessibility-tree grounding (#27). Make the OS accessibility tree a first-class grounding source next to the vision model, with tree readers on Windows, macOS and Linux and a resolver that picks tree, vision or both for each target.\n3. Scoped workflows (#31). Give a task explicit limits (a selected app, folder, time budget or action budget) that the loop and safety policy enforce, so a task that tries to leave its scope stops.\n4. Browser control through the Playwright MCP server (#24). Wire the Playwright MCP server into the tool registry so browser tasks can use the DOM, under the same safety policy.\n5. Opt-in always-on wake word (#29, #19). Add a local wake word, off by default, with per-microphone voice activity tuning and voice interruption with \"stop\".\n6. Smaller scoped tasks. Packaging for winget and AUR (#21), LM Studio and MLX presets on macOS (#22), a Raycast or Alfred launcher (#23), verified profiles for more decision models (#44), README translation reviews (#42, #45, #46, #49), and good first issues in the MCP server, installer and docs.\n\nSuggested milestones\n• Community bonding and proposal (January 2027): set up the development environment with uv, run the test suite, pick a project above, and agree on scope and acceptance checks with the mentor.\n• Coding phase, first half (February 2027): design, a first working implementation behind a flag where needed, and unit tests with fakes.\n• Coding phase, second half (to March 15, 2027): finish the acceptance checks in the issue, test on real hardware for the target platform, and update the docs.\n• Evaluation (March 16 to 31, 2027): final review, fixes from review, and a short report on what was built and tested.\n\nGetting started\nuv sync --all-extras\nuv run pytest\nuv run localdive doctor\nSee CONTRIBUTING.md and ROADMAP.md in the repository, and the issues labelled \"good first issue\" and \"help wanted\".\n\nGitHub Repository: https://github.com/EschatiaLabs/localdive\nProject site: https://localdive.info\nLicense: Apache-2.0\n\nContribution Guidelines\n• Where to start: issues labelled \"good first issue\" (small, with the files to look at and a clear \"done when\") and \"help wanted\" (bigger but scoped). Search across all our repositories: https://github.com/search?q=user%3Amertkayacs+org%3AEschatiaLabs+label%3A%22good+first+issue%22+state%3Aopen+is%3Aissue\n• Claiming an issue: comment /claim on an issue. The first claim gets it. A contributor can hold two assigned issues at a time across all our projects and has 48 hours to open a pull request (a draft is fine) before the issue goes back to the pool.\n• Before large changes: open an issue first so the approach can be agreed before the work starts. Keep pull requests small, with one behavior per pull request.\n• Quality: add or update tests for every behavior change, run the repository's checks before pushing, and update the docs when behavior changes.\n• Commits and pull requests: use Conventional Commits (type(scope): subject) and link the issue the pull request closes, for example Closes #12.\n• Communication: GitHub Issues and Discussions in each repository.\n• Guides: https://github.com/EschatiaLabs/.github/blob/main/CONTRIBUTING.md and the CONTRIBUTING.md file in each repository.",

      githubLink: "https://github.com/EschatiaLabs/localdive",
    },

    {
      title: "Tholos: a local workspace where small AI assistants share tables, notes and tasks",

      description:
        "Assistants that run on a schedule need shared records and clear permissions. Tholos is a local app, one Python process with a SQLite database, where small AI assistants share tables, notes and a task board. Each agent has a role, a model, a list of tools and schedules. Every tool call is checked against allow, ask or deny rules for an agent, a tool and a target, and approvals show the exact tool and arguments before anything runs. Tholos-2B, the small model used by the assistants, passes 137 of 160 Tholos-Bench tasks on one Kaggle T4, against 112 for MiniCPM5-2B, the model it was trained from. The app, model weights, benchmark and training code are all open.",

      tech: [
        "Python 3.11 or newer",
        "uv",
        "SQLite",
        "Starlette",
        "Jinja templates",
        "htmx (server-rendered web UI)",
        "any OpenAI-compatible model server (Ollama, llama.cpp)",
        "Docker",
        "pytest",
        "Ruff",
        "GitHub Actions",
      ],

      problemStatement:
        "Assistants that run on a schedule need shared records and clear permissions. Tholos is a local app, one Python process with a SQLite database, where small AI assistants share tables, notes and a task board. Each agent has a role, a model, a list of tools and schedules. Every tool call is checked against allow, ask or deny rules for an agent, a tool and a target, and approvals show the exact tool and arguments before anything runs. Tholos-2B, the small model used by the assistants, passes 137 of 160 Tholos-Bench tasks on one Kaggle T4, against 112 for MiniCPM5-2B, the model it was trained from. The app, model weights, benchmark and training code are all open.",

      focusArea:
        "• Web UI usability (Activity log, filters, workspace views)\n• Agent scheduling and control features\n• Benchmark scenarios and evaluation tooling\n• Test maintenance and dependency updates\n• Documentation and examples",

      contributionGuide:
        "1. Activity filters (#43). Add actor and event-kind filters to the Activity page, keep filters active during live refreshes, and add tests.\n2. Workspace and UI improvements. Make the board, tables and run timeline easier to follow for owners who run several scheduled agents. Specific changes will be agreed with the mentor in an issue first.\n3. New Tholos-Bench scenarios. Propose new benchmark scenarios in an issue (existing scenarios back published results and are not edited), then add them with tests.\n4. Test maintenance (#23). Move the test client off the deprecated httpx backend without changing behaviour.\n5. Documentation. Add walkthroughs for the starter teams and for connecting different local model servers.\n\nSuggested milestones\n• Community bonding and proposal (January 2027): run Tholos locally with the default Tholos-2B model, load a starter team, and agree on a project scope with the mentor.\n• Coding phase, first half (February 2027): first implementation and tests.\n• Coding phase, second half (to March 15, 2027): complete the agreed acceptance checks, keep security defaults strict (loopback by default, CSRF on every change), and update the docs.\n• Evaluation (March 16 to 31, 2027): final review and a short report.\n\nGetting started\nuv sync --locked\nuv run tholos\nuv run ruff check\nuv run pytest -q\nThe tests use a fake model, so no model server is needed to contribute.\n\nGitHub Repository: https://github.com/mertkayacs/tholos\nProject site: https://tholos.mertkayacs.com\nLicense: Apache-2.0\n\nContribution Guidelines\n• Where to start: issues labelled \"good first issue\" (small, with the files to look at and a clear \"done when\") and \"help wanted\" (bigger but scoped). Search across all our repositories: https://github.com/search?q=user%3Amertkayacs+org%3AEschatiaLabs+label%3A%22good+first+issue%22+state%3Aopen+is%3Aissue\n• Claiming an issue: comment /claim on an issue. The first claim gets it. A contributor can hold two assigned issues at a time across all our projects and has 48 hours to open a pull request (a draft is fine) before the issue goes back to the pool.\n• Before large changes: open an issue first so the approach can be agreed before the work starts. Keep pull requests small, with one behavior per pull request.\n• Quality: add or update tests for every behavior change, run the repository's checks before pushing, and update the docs when behavior changes.\n• Commits and pull requests: use Conventional Commits (type(scope): subject) and link the issue the pull request closes, for example Closes #12.\n• Communication: GitHub Issues and Discussions in each repository.\n• Guides: https://github.com/EschatiaLabs/.github/blob/main/CONTRIBUTING.md and the CONTRIBUTING.md file in each repository.",

      githubLink: "https://github.com/mertkayacs/tholos",
    },

    {
      title: "Deixis: small multilingual vision-language models that point, box, drag and refuse on screens",

      description:
        "Computer-use agents need to find the right spot on a screen, and they also need to notice when the target is not there. Deixis-0.8B and Deixis-4B are small open vision-language models that read a screenshot and an instruction in English, Turkish, German, Japanese, Korean or Simplified Chinese, and answer with a click, a box, a drag, or \"not found\". On DeixisBench, Deixis-4B refuses 70.6% of absent targets, compared with 6.7% for its base model. The repository contains the data pipeline, screen generators, benchmark builder and scorer, evaluation harness, training and export code, and the web demo.",

      tech: [
        "Python 3.12",
        "PyTorch",
        "Transformers",
        "vLLM",
        "LoRA fine-tuning",
        "llama.cpp (GGUF)",
        "MLX and ONNX export scripts",
        "Playwright (screen generators)",
        "pytest",
        "TypeScript",
        "Vite and Gradio (web demo)",
        "GitHub Actions",
      ],

      problemStatement:
        "Computer-use agents need to find the right spot on a screen, and they also need to notice when the target is not there. Deixis-0.8B and Deixis-4B are small open vision-language models that read a screenshot and an instruction in English, Turkish, German, Japanese, Korean or Simplified Chinese, and answer with a click, a box, a drag, or \"not found\". On DeixisBench, Deixis-4B refuses 70.6% of absent targets, compared with 6.7% for its base model. The repository contains the data pipeline, screen generators, benchmark builder and scorer, evaluation harness, training and export code, and the web demo.",

      focusArea:
        "• Benchmark and evaluation tooling (DeixisBench, scoring documentation)\n• Continuous integration and tests\n• Demo interface and localization\n• Data pipeline and screen generators\n• Reproduction reports and documentation",

      contributionGuide:
        "1. Run every CPU test suite in CI (#14). Today CI runs only data/tests. Add one CI job per lane so the harness, teacher, bench scorer and demo tests run on every pull request, with GPU and network tests marked and skipped. Workflow changes need a maintainer OK in the issue first.\n2. Publish the answer format and scoring rules (#12). Write docs/answer-format.md describing the click, box, drag and refusal JSON and how each is scored, taken from the code, and fix about 40 references to a plan/ folder that is not in the repository.\n3. Japanese, Korean and Chinese in the demo (#15). Add these three languages to the demo interface and load the matching game locale files.\n4. Review benchmark strings (#13). Review the machine-written Russian benchmark strings.\n5. Reproduction and evaluation. Reproduce published DeixisBench or public benchmark results and report the hardware and settings. GPU runs are not expected in a pull request; contributors can say what they ran instead.\n\nSuggested milestones\n• Community bonding and proposal (January 2027): set up the lanes you will touch, run the CPU tests, try the demo, and agree on scope with the mentor.\n• Coding phase, first half (February 2027): first implementation with tests.\n• Coding phase, second half (to March 15, 2027): finish the acceptance checks, keep published numbers reproducible, and update the docs.\n• Evaluation (March 16 to 31, 2027): final review and a short report.\n\nGitHub Repository: https://github.com/EschatiaLabs/Deixis\nProject site: https://deixisai.com\nModels and benchmark: https://huggingface.co/collections/eschatialabs/deixis and https://huggingface.co/datasets/eschatialabs/DeixisBench\nLicense: Apache-2.0 for code and weights, CC BY 4.0 for DeixisBench\n\nContribution Guidelines\n• Where to start: issues labelled \"good first issue\" (small, with the files to look at and a clear \"done when\") and \"help wanted\" (bigger but scoped). Search across all our repositories: https://github.com/search?q=user%3Amertkayacs+org%3AEschatiaLabs+label%3A%22good+first+issue%22+state%3Aopen+is%3Aissue\n• Claiming an issue: comment /claim on an issue. The first claim gets it. A contributor can hold two assigned issues at a time across all our projects and has 48 hours to open a pull request (a draft is fine) before the issue goes back to the pool.\n• Before large changes: open an issue first so the approach can be agreed before the work starts. Keep pull requests small, with one behavior per pull request.\n• Quality: add or update tests for every behavior change, run the repository's checks before pushing, and update the docs when behavior changes.\n• Commits and pull requests: use Conventional Commits (type(scope): subject) and link the issue the pull request closes, for example Closes #12.\n• Communication: GitHub Issues and Discussions in each repository.\n• Guides: https://github.com/EschatiaLabs/.github/blob/main/CONTRIBUTING.md and the CONTRIBUTING.md file in each repository.",

      githubLink: "https://github.com/EschatiaLabs/Deixis",
    },

    {
      title: "ReevesAgents: run AI coding CLIs side by side in one local workspace",

      description:
        "Developers use several AI coding CLIs, each with its own login and terminal. ReevesAgents runs 27 of them side by side, each as the real CLI in its own tmux window, and lets one of them drive the rest over MCP. It offers a terminal UI, a web UI, a CLI with JSON output and an MCP server, keeps state as plain JSON on the local machine, and stores no provider credentials.",

      tech: [
        "TypeScript",
        "Node.js 22.12 or newer",
        "pnpm",
        "tmux (macOS, Linux, WSL) and the built-in winmux multiplexer (native Windows)",
        "tsup",
        "Vitest",
        "ESLint",
        "Model Context Protocol (MCP)",
        "web UI",
      ],

      problemStatement:
        "Developers use several AI coding CLIs, each with its own login and terminal. ReevesAgents runs 27 of them side by side, each as the real CLI in its own tmux window, and lets one of them drive the rest over MCP. It offers a terminal UI, a web UI, a CLI with JSON output and an MCP server, keeps state as plain JSON on the local machine, and stores no provider credentials.",

      focusArea:
        "• CLI and scripting features\n• Terminal UI and web UI\n• Localization (ten interface languages)\n• MCP host integrations\n• Windows support",

      contributionGuide:
        "1. Wait for a whole run (#323). Add wait --run <run-id> so a script can block until every live agent in a run is idle, under one shared timeout.\n2. OpenCode config location (#519). Honor XDG_CONFIG_HOME when attaching OpenCode, so attach writes to the file OpenCode actually reads.\n3. Localization. Translate remaining TUI and web UI strings (#514, #513).\n4. Good first issues. Windows setup guidance (#520), web UI validation (#515, #518), and CLI help text (#517).\n\nSuggested milestones\n• Community bonding and proposal (January 2027): build from source, run pnpm verify, and agree on scope with the mentor.\n• Coding phase (February 1 to March 15, 2027): implement, test, and document the agreed work in small pull requests.\n• Evaluation (March 16 to 31, 2027): final review and a short report.\n\nGitHub Repository: https://github.com/EschatiaLabs/reevesagents\nProject site: https://reevesagents.com\nLicense: Apache-2.0\n\nContribution Guidelines\n• Where to start: issues labelled \"good first issue\" (small, with the files to look at and a clear \"done when\") and \"help wanted\" (bigger but scoped). Search across all our repositories: https://github.com/search?q=user%3Amertkayacs+org%3AEschatiaLabs+label%3A%22good+first+issue%22+state%3Aopen+is%3Aissue\n• Claiming an issue: comment /claim on an issue. The first claim gets it. A contributor can hold two assigned issues at a time across all our projects and has 48 hours to open a pull request (a draft is fine) before the issue goes back to the pool.\n• Before large changes: open an issue first so the approach can be agreed before the work starts. Keep pull requests small, with one behavior per pull request.\n• Quality: add or update tests for every behavior change, run the repository's checks before pushing, and update the docs when behavior changes.\n• Commits and pull requests: use Conventional Commits (type(scope): subject) and link the issue the pull request closes, for example Closes #12.\n• Communication: GitHub Issues and Discussions in each repository.\n• Guides: https://github.com/EschatiaLabs/.github/blob/main/CONTRIBUTING.md and the CONTRIBUTING.md file in each repository.",

      githubLink: "https://github.com/EschatiaLabs/reevesagents",
    },
  ],
},


ampup: {
  name: "AmpUp (A79)",
  tagline: "",

  description:
    "AmpUp builds AmpUp Memory, an open source memory for AI coding agents that learns from how their sessions turn out.",

  heroImage: "/orgs/AmpUp.png",

  website: "https://www.ampup.ai/",
  chat: "",
  repo: "https://github.com/A79-ai/ampup-memory",
  email: "aakash@ampup.ai",

  focusAreas: [
    "Server, importers and source connectors (Rust)",
    "Client libraries (Python and TypeScript)",
    "Web app (React)",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "ampup.ai",
      href: "https://www.ampup.ai/",
    },
    {
      label: "GitHub",
      value: "github.com/A79-ai/ampup-memory",
      href: "https://github.com/A79-ai/ampup-memory",
    },
    {
      label: "License",
      value: "Apache-2.0",
    },
    {
      label: "Contribution Guidelines",
      value: "CONTRIBUTING.md",
      href: "https://github.com/A79-ai/ampup-memory/blob/main/.github/CONTRIBUTING.md",
    },
    {
      label: "Email",
      value: "aakash@ampup.ai",
      href: "mailto:aakash@ampup.ai",
    },
    {
      label: "Point of Contact",
      value: "Aakash Kumar",
    },
    {
      label: "Point of Contact Role",
      value: "Member of Technical Staff",
    },
    {
      label: "Point of Contact Email",
      value: "aakash@ampup.ai",
      href: "mailto:aakash@ampup.ai",
    },
    {
      label: "Phone",
      value: "+91 95575 21160",
      href: "tel:+919557521160",
    },
    {
      label: "Discord",
      value: "aksherwalampup",
    },
    {
      label: "LinkedIn",
      value: "Aakash Kumar",
      href: "https://www.linkedin.com/in/aksherwal",
    },
  ],

  mentors: [
    {
      name: "Aakash Kumar",
      desc:
        "Member of Technical Staff",
      discord: "aksherwalampup",
      email: "aakash@ampup.ai",
      linkedin: "https://www.linkedin.com/in/aksherwal",
    },
  ],

  projects: [
    {
      title: "AmpUp Memory",

      description:
        "AI coding agents start each session without knowing what the team has already decided, tried or fixed. AmpUp Memory keeps that knowledge in a store the team hosts itself. Agents read it over MCP. Each fact cites its source, and people only see what they have permission to read.",

      tech: [
        "Rust",
        "Python",
        "TypeScript",
        "React",
        "Vite",
        "MCP",
        "Apache Iceberg",
      ],

      problemStatement:
        "AI coding agents start each session without knowing what the team has already decided, tried or fixed. AmpUp Memory keeps that knowledge in a store the team hosts itself. Agents read it over MCP. Each fact cites its source, and people only see what they have permission to read.",

      focusArea:
        "• Server, importers and source connectors (Rust)\n• Client libraries (Python and TypeScript)\n• Web app (React)",

      contributionGuide:
        "Idea 1: Date imported notes correctly (intermediate; Rust)\nIssue: https://github.com/A79-ai/ampup-memory/issues/638\nProblem: notes from a folder, such as an Obsidian vault, are dated by when the file last changed. After a sync or a clone, years of notes can all show today's date.\nStudent work: read the date written in the note itself, and make sure an edited note still replaces its older copy.\nOutcome: imported notes keep their real dates, and importing an unchanged dated note again adds nothing.\nMilestones: agree the plan on the issue; read dates from notes; handle edited notes, with and without a server running; show before and after results and update the documentation.\n\nIdea 2: A weekly digest people act on (advanced; Rust, React, product design)\nIssue: https://github.com/A79-ai/ampup-memory/issues/554\nProblem: the weekly email reports what the memory learned, but gives the reader nothing to do.\nStudent work: choose the one action worth asking for, then build it so that it takes a single click.\nOutcome: a digest with one safe, single-use action link, and a page in the web app that previews your next digest.\nMilestones: agree a proposal on the issue; build the action link on the server; build the preview page; test the whole flow and document it.\n\nIf an idea is taken by the time coding starts, we will offer another of similar size. All open issues: https://github.com/A79-ai/ampup-memory/issues\n\nContribution Guidelines\nhttps://github.com/A79-ai/ampup-memory/blob/main/.github/CONTRIBUTING.md\nComment on an issue with a short plan and wait to be assigned before starting. Contributors sign a Contributor License Agreement once, by commenting on their first pull request. They keep the copyright in their work.",

      githubLink: "https://github.com/A79-ai/ampup-memory",
    },
  ],
},

ampupa79: {
  name: "AmpUp (A79)",
  tagline: "",

  description:
    "AmpUp builds AmpUp Memory, an open source memory for AI coding agents that learns from how their sessions turn out.",

  heroImage: "/orgs/AmpUp ( A79 ).png",

  website: "https://www.ampup.ai/",
  chat: "",
  repo: "https://github.com/A79-ai/ampup-memory",
  email: "aakash@ampup.ai",

  focusAreas: [
    "Server, importers and source connectors (Rust)",
    "Client libraries (Python and TypeScript)",
    "Web app (React)",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "ampup.ai",
      href: "https://www.ampup.ai/",
    },
    {
      label: "GitHub",
      value: "github.com/A79-ai/ampup-memory",
      href: "https://github.com/A79-ai/ampup-memory",
    },
    {
      label: "License",
      value: "Apache-2.0",
    },
    {
      label: "Contribution Guidelines",
      value: "CONTRIBUTING.md",
      href: "https://github.com/A79-ai/ampup-memory/blob/main/.github/CONTRIBUTING.md",
    },
    {
      label: "Email",
      value: "aakash@ampup.ai",
      href: "mailto:aakash@ampup.ai",
    },
    {
      label: "Point of Contact",
      value: "Aakash Kumar",
    },
    {
      label: "Point of Contact Role",
      value: "Member of Technical Staff",
    },
    {
      label: "Point of Contact Email",
      value: "aakash@ampup.ai",
      href: "mailto:aakash@ampup.ai",
    },
    {
      label: "Phone",
      value: "+91 95575 21160",
      href: "tel:+919557521160",
    },
    {
      label: "Discord",
      value: "aksherwalampup",
    },
    {
      label: "LinkedIn",
      value: "Aakash Kumar",
      href: "https://www.linkedin.com/in/aksherwal",
    },
  ],

  mentors: [
    {
      name: "Aakash Kumar",
      desc:
        "Member of Technical Staff",
      discord: "aksherwalampup",
      email: "aakash@ampup.ai",
      linkedin: "https://www.linkedin.com/in/aksherwal",
    },
  ],

  projects: [
    {
      title: "AmpUp Memory",

      description:
        "AI coding agents start each session without knowing what the team has already decided, tried or fixed. AmpUp Memory keeps that knowledge in a store the team hosts itself. Agents read it over MCP. Each fact cites its source, and people only see what they have permission to read.",

      tech: [
        "Rust",
        "Python",
        "TypeScript",
        "React",
        "Vite",
        "MCP",
        "Apache Iceberg",
      ],

      problemStatement:
        "AI coding agents start each session without knowing what the team has already decided, tried or fixed. AmpUp Memory keeps that knowledge in a store the team hosts itself. Agents read it over MCP. Each fact cites its source, and people only see what they have permission to read.",

      focusArea:
        "• Server, importers and source connectors (Rust)\n• Client libraries (Python and TypeScript)\n• Web app (React)",

      contributionGuide:
        "Idea 1: Date imported notes correctly (intermediate; Rust)\nIssue: https://github.com/A79-ai/ampup-memory/issues/638\nProblem: notes from a folder, such as an Obsidian vault, are dated by when the file last changed. After a sync or a clone, years of notes can all show today's date.\nStudent work: read the date written in the note itself, and make sure an edited note still replaces its older copy.\nOutcome: imported notes keep their real dates, and importing an unchanged dated note again adds nothing.\nMilestones: agree the plan on the issue; read dates from notes; handle edited notes, with and without a server running; show before and after results and update the documentation.\n\nIdea 2: A weekly digest people act on (advanced; Rust, React, product design)\nIssue: https://github.com/A79-ai/ampup-memory/issues/554\nProblem: the weekly email reports what the memory learned, but gives the reader nothing to do.\nStudent work: choose the one action worth asking for, then build it so that it takes a single click.\nOutcome: a digest with one safe, single-use action link, and a page in the web app that previews your next digest.\nMilestones: agree a proposal on the issue; build the action link on the server; build the preview page; test the whole flow and document it.\n\nIf an idea is taken by the time coding starts, we will offer another of similar size. All open issues: https://github.com/A79-ai/ampup-memory/issues\n\nContribution Guidelines\nhttps://github.com/A79-ai/ampup-memory/blob/main/.github/CONTRIBUTING.md\nComment on an issue with a short plan and wait to be assigned before starting. Contributors sign a Contributor License Agreement once, by commenting on their first pull request. They keep the copyright in their work.",

      githubLink: "https://github.com/A79-ai/ampup-memory",
    },
  ],
},

aimdb: {
  name: "AimDB",
  tagline: "",

  description:
    "AimDB is an open-source, in-memory database for Rust applications. It lets devices share typed records and react to changes, from microcontrollers to cloud services.\n\nAimDB proposes two open-source projects with one contributor each. The first builds a reusable Android SDK. The second uses it to detect possible neighbourhood power outages. Together they show how phones can preserve observations offline and help residents understand what happened when connectivity returns.",

  heroImage: "/orgs/AimDB.png",

  website: "https://aimdb.dev",
  chat: "",
  repo: "https://github.com/aimdb-dev/aimdb",
  email: "hello@aimdb.dev",

  focusAreas: [
    "AimDB Mobile",
    "Talk to Your Phone",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "aimdb.dev",
      href: "https://aimdb.dev",
    },
    {
      label: "GitHub",
      value: "github.com/aimdb-dev/aimdb",
      href: "https://github.com/aimdb-dev/aimdb",
    },
    {
      label: "Community",
      value: "github.com/aimdb-dev/aimdb/discussions",
      href: "https://github.com/aimdb-dev/aimdb/discussions",
    },
    {
      label: "Reference demonstration",
      value: "github.com/lxsaah/talk-to-your-fleet",
      href: "https://github.com/lxsaah/talk-to-your-fleet",
    },
    {
      label: "Email",
      value: "hello@aimdb.dev",
      href: "mailto:hello@aimdb.dev",
    },
    {
      label: "Point of Contact",
      value: "Alex",
    },
    {
      label: "Point of Contact Email",
      value: "hello@aimdb.dev",
      href: "mailto:hello@aimdb.dev",
    },
    {
      label: "Phone",
      value: "Unavailable, please use email",
    },
    {
      label: "Discord",
      value: "lx0189",
    },
  ],

  mentors: [
    {
      name: "Alex",
      desc:
        "Volunteer mentor for both projects and AimDB’s point of contact. Alex mentors independently in a personal capacity. All communication is asynchronous, with GitHub for technical discussion and email for programme coordination and private concerns.",
      discord: "lx0189",
      email: "hello@aimdb.dev",
    },
  ],

  projects: [
    {
      title: "AimDB Mobile",

      description:
        "AimDB Mobile brings AimDB’s Rust runtime, typed records and MQTT connectivity to Kotlin developers.",

      tech: [
        "Rust",
        "Tokio",
        "Kotlin",
        "UniFFI",
        "Android NDK",
        "Gradle",
        "MQTT",
      ],

      problemStatement:
        "Android developers need a way to use AimDB without managing native handles in each application.",

      focusArea:
        "Native bindings, Kotlin Flow, Android lifecycle, persistence and reconnect behaviour.",

      contributionGuide:
        "Difficulty: Advanced\n\nBuild a reusable Android library for publishing and observing typed AimDB records in Kotlin. Use external power as the first example. Keep outage detection in the application.\n\n1–14 February — Run the Rust runtime on an Android emulator. Expose one record through UniFFI and document a reproducible build.\n\n15–28 February — Demonstrate Kotlin Flow subscription and cancellation. Publish events to a test broker through the existing MQTT connector.\n\n1–15 March — Add a small persistent queue for the sample. Preserve event IDs and observation times across reconnects. Deliver the library (AAR), sample app, automated tests and setup guide.\n\nAcceptance test — From a clean checkout, observe two changes and cancel without further callbacks. Disconnect the broker, record a change, restart the sample and reconnect. Verify that the hub receives the original event ID and time.\n\nIndependent development — Test against synthetic events and a local broker. The SDK can be evaluated without the outage app.\n\nOptional extension — Add an arm64 build and compare binary size and memory use with the emulator build.\n\nWhat students will demonstrate\nStudents will simulate a single unplugged phone and a power cut affecting several homes. They will use AimDB’s existing read-only Model Context Protocol (MCP) server to inspect the evidence for each case. The demonstration requires no additional hardware or paid AI subscription.\n\nProject preparedness\nBoth projects build on AimDB’s existing Rust runtime, MQTT connector and read-only MCP server. A shared event format lets the SDK contributor test offline delivery while the application contributor works with simulated reports. Each project can be assessed independently.\n\n2027 programme schedule\n10–20 January / Proposal writing. Students outline an approach and test plan.\n25–31 January / During community bonding, the mentor reviews proposals in writing and agrees on the event format with both contributors.\n1 February–15 March / Contributors develop and test their projects, integrate the SDK and app, and submit code, tests and documentation.\nMarch / After coding ends, the mentor evaluates both projects and provides written feedback.\n\nMentoring and communication\nContributors post weekly progress updates on GitHub. The mentor provides written feedback through issues and pull requests. Contributors can submit runnable examples or recorded walkthroughs.\n\nEvidence for evaluation\nAt the midpoint, each contributor demonstrates a working example and describes the design. Final evaluation covers the project’s acceptance test, automated tests and reproducibility from the setup guide. Optional extensions do not affect completion.\n\nPrivacy and accessibility\nPublic demonstrations and evaluation use synthetic data. Testing on a personal device is optional. Sharing is off by default, and contributors can complete both projects without disclosing personal telemetry.\n\nPublic resources\nCommunity https://github.com/aimdb-dev/aimdb/discussions\nSource https://github.com/aimdb-dev/aimdb\nReference demonstration https://github.com/lxsaah/talk-to-your-fleet",

      githubLink: "https://github.com/aimdb-dev/aimdb",
    },

    {
      title: "Talk to Your Phone",

      description:
        "Talk to Your Phone uses Android power, Wi-Fi and motion events to identify possible outages and compare reports from participating households.",

      tech: [
        "Kotlin",
        "Android sensor APIs",
        "Jetpack Compose",
        "Rust",
        "MQTT",
        "AimDB",
        "MCP",
      ],

      problemStatement:
        "A disconnected charger alone says little about a neighbourhood. Residents need a way to compare observations across homes while keeping personal sensor data private.",

      focusArea:
        "Sensor events, local inference, simulation, correlation across households and read-only queries.",

      contributionGuide:
        "Difficulty: Intermediate to advanced\n\nBuild an opt-in monitoring screen. Flag a possible outage when external power and Wi-Fi disappear together while the phone remains stationary. Share only a summary with a coarse area, pseudonymous household ID, event ID, event type and observation time. Keep raw motion data on the phone.\n\n1–14 February — Test charger, Wi-Fi and motion events using mock bindings. Create simulated reports for an individual unplugging a phone, a Wi-Fi interruption and a power cut across several homes.\n\n15–28 February — Connect the app to the SDK and replay events through MQTT. Group reports by area and observation time. Count distinct households and ignore duplicate events.\n\n1–15 March — Deliver the app, simulator scenarios, a basic area correlation rule and a scripted read-only MCP demonstration. Show outage and restoration times, distinguish delayed reports from current status and explain the limits of the evidence.\n\nAcceptance test — A single unplug, Wi-Fi loss alone or repeated reports from one home must not trigger an area alert. For the demo, three distinct households reporting within two minutes in one area should produce one probable outage. Replay a delayed report after restoration and verify that the incident stays closed.\n\nIndependent development — Evaluate the correlation rule with simulated reports and test Android collection with mock bindings. A live community deployment is optional.\n\nScope — The prototype identifies probable outages. It cannot determine their cause, and it may miss outages when routers have backup power.\n\nWhat students will demonstrate\nStudents will simulate a single unplugged phone and a power cut affecting several homes. They will use AimDB’s existing read-only Model Context Protocol (MCP) server to inspect the evidence for each case. The demonstration requires no additional hardware or paid AI subscription.\n\nProject preparedness\nBoth projects build on AimDB’s existing Rust runtime, MQTT connector and read-only MCP server. A shared event format lets the SDK contributor test offline delivery while the application contributor works with simulated reports. Each project can be assessed independently.\n\n2027 programme schedule\n10–20 January / Proposal writing. Students outline an approach and test plan.\n25–31 January / During community bonding, the mentor reviews proposals in writing and agrees on the event format with both contributors.\n1 February–15 March / Contributors develop and test their projects, integrate the SDK and app, and submit code, tests and documentation.\nMarch / After coding ends, the mentor evaluates both projects and provides written feedback.\n\nMentoring and communication\nContributors post weekly progress updates on GitHub. The mentor provides written feedback through issues and pull requests. Contributors can submit runnable examples or recorded walkthroughs.\n\nEvidence for evaluation\nAt the midpoint, each contributor demonstrates a working example and describes the design. Final evaluation covers the project’s acceptance test, automated tests and reproducibility from the setup guide. Optional extensions do not affect completion.\n\nPrivacy and accessibility\nPublic demonstrations and evaluation use synthetic data. Testing on a personal device is optional. Sharing is off by default, and contributors can complete both projects without disclosing personal telemetry.\n\nPublic resources\nCommunity https://github.com/aimdb-dev/aimdb/discussions\nSource https://github.com/aimdb-dev/aimdb\nReference demonstration https://github.com/lxsaah/talk-to-your-fleet",

      githubLink: "https://github.com/aimdb-dev/aimdb",
    },
  ],
},

reacherx: {
  name: "ReacherX",
  tagline: "",

  description:
    "ReacherX is an open-source platform and infrastructure aiming to solve the problem of connecting with the right people based on intent.",

  heroImage: "/orgs/ReacherX.png",

  website: "https://reacherx.com",
  chat: "https://discord.gg/vrwnUNCXs",
  repo: "https://github.com/VecterAI",
  email: "creativecoder.crco@gmail.com",

  focusAreas: [
    "ReacherX",
    "ReacherX Benchmarks",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "reacherx.com",
      href: "https://reacherx.com",
    },
    {
      label: "GitHub",
      value: "github.com/VecterAI",
      href: "https://github.com/VecterAI",
    },
    {
      label: "Interactive Demo",
      value: "reacherx-demos.vercel.app",
      href: "https://reacherx-demos.vercel.app",
    },
    {
      label: "Community Discord",
      value: "discord.gg/vrwnUNCXs",
      href: "https://discord.gg/vrwnUNCXs",
    },
    {
      label: "Email",
      value: "creativecoder.crco@gmail.com",
      href: "mailto:creativecoder.crco@gmail.com",
    },
    {
      label: "Point of Contact",
      value: "Muhammad Salman Farooq",
    },
    {
      label: "Point of Contact Role",
      value: "Founder & Lead Maintainer",
    },
    {
      label: "Point of Contact Email",
      value: "creativecoder.crco@gmail.com",
      href: "mailto:creativecoder.crco@gmail.com",
    },
    {
      label: "Phone",
      value: "+92 331 0362536",
      href: "tel:+923310362536",
    },
    {
      label: "Discord",
      value: "reacherxfounder",
    },
    {
      label: "LinkedIn",
      value: "Muhammad Salman Farooq",
      href: "https://www.linkedin.com/in/noobships",
    },
  ],

  mentors: [
    {
      name: "Muhammad Salman Farooq",
      desc:
        "Role in the Organisation: Founder & Lead Maintainer\n\nDesigner-turned-developer, Computer Science graduate, and full-time open-source founder who has been building ReacherX since 2023. Experienced across TypeScript, Next.js, React, Convex, distributed AI agent workflows, and product UI/UX design. Passionate about building simple, high-craft tools and helping contributors grow through direct architecture discussions, thorough code reviews, and hands-on mentorship.\n\nGitHub: https://github.com/noobships\n\nMentor Availability & Commitment\n• Proposal Review (Ideation Phase, Jan 10 to Jan 31, 2027): Available to brainstorm ideas on Discord/GitHub Issues, review student proposals, and help scope realistic milestones.\n• Coding Phase Guidance (Feb 1 to Mar 15, 2027): Active daily/async guidance on Discord and GitHub, timely PR reviews, and technical unblocking.\n• Weekly Updates: Structured weekly check-ins to track progress, review demos/screenshots, and keep deliverables on schedule.\n• Final Evaluation (Mar 16 to Apr 7, 2027): Complete, fair final project evaluations and constructive feedback for every contributor.",
      discord: "reacherxfounder",
      email: "creativecoder.crco@gmail.com",
      linkedin: "https://www.linkedin.com/in/noobships",
    },
  ],

  projects: [
    {
      title: "ReacherX",

      description:
        "Finding the right person is still hard. Founders struggle to reach potential customers, and recruiters struggle to find ideal candidates. ReacherX finds people based on what they're looking for right now, using signals from social platforms and the web.",

      tech: [
        "TypeScript",
        "Next.js 16",
        "React 19",
        "Convex (durable workflows, agents, RAG, rate limiter, workpools)",
        "Tailwind CSS",
        "Vercel AI SDK",
        "OpenRouter",
        "WorkOS AuthKit",
        "Lexical",
        "Radix UI",
        "Vitest",
        "Oxlint",
      ],

      problemStatement:
        "Finding the right person is still hard. Founders struggle to reach potential customers, and recruiters struggle to find ideal candidates. ReacherX finds people based on what they're looking for right now, using signals from social platforms and the web.",

      focusArea:
        "• Backend & Durable Workflows: Convex three-layer architecture (convex/agents/tools/, convex/workflows/, convex/lib/*Core.ts), multi-platform discovery cycles, retry and recovery logic, and cost-efficient AI orchestration.\n• Frontend UI/UX & Performance Optimization: List and timeline virtualization, responsive mobile and desktop polish, accessibility improvements, composer UX, and interactive prospect profile panels.\n• Platform Integrations & Product Capabilities: Email integration, Google/Outlook Calendar scheduling, cross-platform identity resolution, CSV export, and richer document/artifact extraction (PDFs, spreadsheets, slides).\n• AI Agent Quality, Memory & Guardrails: Structured qualification scoring, grounded outreach planning, approval gates, agent memory evaluation, and context trimming.\n• Developer Experience & Testing: Automated Vitest/Convex integration tests, local setup ergonomics, and contributor documentation.",

      contributionGuide:
        "Students can choose from focused, real-world tracks tied directly to our open GitHub issues and ROADMAP.md:\n1. Frontend Performance & Virtualization Track (Issues #200 to #205, #244)\n   – Virtualize prospect activity timelines, notifications inbox, archive feeds, and X/LinkedIn profile timelines; isolate chat composer state; reduce animation/repaint overhead; and add CSV export from prospect list pages.\n   – Expected Outcome: Measurably smoother rendering on large workspaces, clean desktop/mobile responsiveness, and zero lint or type regressions.\n2. Workflow Reliability & Approval Guardrails Track (Issues #119, #126 to #129, #163, #165)\n   – Split prospecting discovery into independent per-platform cycles, add per-cycle qualification bounds, clean up stale approval notifications on plan state transitions, enforce single-gate plan approval, and harden paused-plan recovery.\n   – Expected Outcome: Stronger end-to-end reliability backed by targeted Convex unit and integration tests.\n3. New Integrations & Cross-Platform Identity Track (Roadmap: Next)\n   – Build manual and agent-assisted Email sending, Google/Outlook Calendar booking inside ReacherX, or cross-platform identity resolution to link the same person across X/Twitter and LinkedIn in the prospect profile panel.\n   – Expected Outcome: Clean three-layer Convex implementation (core logic, durable workflow, thin agent tool) paired with matching UI controls and test coverage.\n4. Agent Experience & Modern UI Track (Issues #211 to #214, #179)\n   – Improve agent conversation history trimming, modern streaming trace display, and UI accessibility across modals, drawers, and panels.\n   – Expected Outcome: Lower token overhead, clearer agent observability for end users, and clean visual proof on desktop and mobile.\n\nSuggested Coding Phase Milestones (Feb 1 to Mar 15, 2027)\n• Weeks 1 to 2 (Discovery & Architecture Alignment): Complete local setup (docs/development-setup.md), align on technical spec and edge cases with the mentor via GitHub issue/Discord, and ship an initial vertical slice or foundational PR.\n• Weeks 3 to 4 (Core Implementation): Implement the primary feature or performance/reliability improvements following the three-layer Convex architecture and DESIGN.md UI guidelines, with incremental PRs and reviews.\n• Weeks 5 to 6 (Testing, Polish & Documentation): Add unit and integration tests, verify desktop and mobile behavior (with visual proof via uploads.sh), update affected docs, and pass all CI checks (tsc, oxlint, prettier, vitest).\n\nContributor Guidelines & Onboarding Resources\nTo help Winter of Code students get started smoothly during the Ideation and Coding phases, the repository includes dedicated onboarding guides and architecture walkthroughs:\n• Start Here: Read VISION.md, CONTRIBUTING.md, and docs/architecture.md.\n• Local Setup: Follow docs/development-setup.md. Students only need keys for the feature area they work on, and can configure low-cost OpenRouter models locally (or contribute to UI, tests, docs, and $0 synthetic benchmarks with zero API spend).\n• Engineering Deep-Dives: Every stage of the system (Discovery, Qualification, Enrichment, Planning, Outreach, Memory, Reporting) has a dedicated code walkthrough on the blog starting at https://reacherx.com/blog/how-reacherx-agent-works.\n• Discussion First: For features, roadmap work, or architectural changes, contributors should open a GitHub issue or reach out in Discord to align before writing code.\n• PR Verification: Before opening a PR, run pnpm exec tsc --noEmit, pnpm lint:strict, pnpm test:convex (or pnpm test:benchmark), and pnpm exec prettier --check on changed files. For UI changes, attach screenshots using uploads.sh rather than committing image files to the repo.\n\nLicense: AGPL-3.0-only",

      githubLink: "https://github.com/VecterAI/reacher-x",
    },

    {
      title: "ReacherX Benchmarks",

      description:
        "AI people-search, contact enrichment, and writing-assistant products rarely publish reproducible evaluations, leaving builders to rely on anecdotes when comparing models, providers, or prompt pipelines. ReacherX Benchmarks solves this by providing an open, deterministic, and cost-guarded evaluation harness with synthetic $0 dry runs, exact HTTP/LLM replay, blind judge panels, statistical reporting (Wilson intervals, paired bootstrap, Cohen's kappa), and privacy-safe aggregate publishing.",

      tech: [
        "TypeScript",
        "Node.js 22+",
        "pnpm",
        "tsx",
        "Zod",
        "OpenRouter",
        "Exa",
        "Tavily",
        "Node Test Runner",
      ],

      problemStatement:
        "AI people-search, contact enrichment, and writing-assistant products rarely publish reproducible evaluations, leaving builders to rely on anecdotes when comparing models, providers, or prompt pipelines. ReacherX Benchmarks solves this by providing an open, deterministic, and cost-guarded evaluation harness with synthetic $0 dry runs, exact HTTP/LLM replay, blind judge panels, statistical reporting (Wilson intervals, paired bootstrap, Cohen's kappa), and privacy-safe aggregate publishing.",

      focusArea:
        "• Evaluation Harnesses & Statistical Analysis: People-search quality, contact enrichment hit-rate and waterfall evaluation, and inline autocomplete model benchmarking.\n• Provider & Competitor Adapters: Clean TypeScript adapters with structured receipts, unexpressed-filter tracking, and zero-cost synthetic replay fixtures.\n• New Benchmark Suites: Web scraping and content extraction (Issue #174), agent tool routers (Issue #173), and cross-platform profile discovery (Issue #172).\n• Offline Testing & Reporting: Deterministic synthetic dry-run datasets, personal-data leak guards, and clearer Markdown/JSON reporting outputs.",

      contributionGuide:
        "This repository is lightweight and runs standalone without requiring a Next.js or Convex deployment (pnpm benchmark:contact --dry-run and pnpm benchmark --dry-run run locally at $0), making it especially approachable for students interested in AI evaluations, TypeScript tooling, and data engineering:\n1. New Benchmark Suites (Issues #172, #173, #174, #175)\n   – Design and implement modular benchmark harnesses for web scraping/content extraction (Firecrawl vs. Exa vs. Context.dev), agent tool routers, or cross-platform profile discovery, reusing shared spend guards, checkpointing, and statistical helpers in core/.\n   – Expected Outcome: Working CLI commands, $0 synthetic dry-run mode, strict aggregate-only report validation, and full offline test coverage.\n2. Inline Autocomplete & Qualification Replay Enhancements\n   – Expand inline-autocomplete test scenarios across composer surfaces, add latency/cost trade-off summaries, and improve replay scoring diagnostics.\n   – Expected Outcome: Reproducible evaluation runs with clear comparison tables and regression tests.\n3. Reporting, Visualization & Developer Ergonomics\n   – Improve aggregate report readability, add summary charts/tables, strengthen privacy/PII leak guards, and improve onboarding documentation for external researchers.\n   – Expected Outcome: Self-contained PRs verified by pnpm test and pnpm typecheck.\n\nSuggested Coding Phase Milestones (Feb 1 to Mar 15, 2027)\n• Weeks 1 to 2 (Setup & Design): Run existing synthetic dry runs and test suites locally, review core/ contracts (checkpointing, spend guards, stats, PII guards), and finalize the benchmark specification with the mentor.\n• Weeks 3 to 4 (Harness & Adapters): Implement the benchmark schemas, provider adapters, synthetic fixtures, and scoring metrics.\n• Weeks 5 to 6 (Validation & Reporting): Add comprehensive offline unit/integration tests, verify aggregate-only report guards, and document usage in README.md.\n\nContributor Guidelines & Onboarding Resources\nTo help Winter of Code students get started smoothly during the Ideation and Coding phases, the repository includes dedicated onboarding guides and architecture walkthroughs:\n• Start Here: Read VISION.md, CONTRIBUTING.md, and docs/architecture.md.\n• Local Setup: Follow docs/development-setup.md. Students only need keys for the feature area they work on, and can configure low-cost OpenRouter models locally (or contribute to UI, tests, docs, and $0 synthetic benchmarks with zero API spend).\n• Engineering Deep-Dives: Every stage of the system (Discovery, Qualification, Enrichment, Planning, Outreach, Memory, Reporting) has a dedicated code walkthrough on the blog starting at https://reacherx.com/blog/how-reacherx-agent-works.\n• Discussion First: For features, roadmap work, or architectural changes, contributors should open a GitHub issue or reach out in Discord to align before writing code.\n• PR Verification: Before opening a PR, run pnpm exec tsc --noEmit, pnpm lint:strict, pnpm test:convex (or pnpm test:benchmark), and pnpm exec prettier --check on changed files. For UI changes, attach screenshots using uploads.sh rather than committing image files to the repo.\n\nLicense: AGPL-3.0-only",

      githubLink: "https://github.com/VecterAI/benchmarks",
    },
  ],
},

openprinting: {
  name: "OpenPrinting",
  tagline: "",

  description:
    "OpenPrinting develops IPP-based printing technology for Linux®/Unix® operating systems. We make printing just work!",

  heroImage: "/orgs/OpenPrinting.png",

  website: "https://www.openprinting.org/",
  chat: "",
  repo: "https://github.com/OpenPrinting/libcupsfilters",
  email: "till.kamppeter@gmail.com",

  focusAreas: [
    "C programming (no C++ required)",
    "Understand multi-threading and inter-process-communication",
    "Understand how the fork()-based code of libcupsfilters works",
    "Testing of old vs. new libcupsfilters, comparison, extra CI tests",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "www.openprinting.org",
      href: "https://www.openprinting.org/",
    },
    {
      label: "GitHub",
      value: "github.com/OpenPrinting/libcupsfilters",
      href: "https://github.com/OpenPrinting/libcupsfilters",
    },
    {
      label: "Email",
      value: "till.kamppeter@gmail.com",
      href: "mailto:till.kamppeter@gmail.com",
    },
    {
      label: "Point of Contact",
      value: "Till Kamppeter",
    },
    {
      label: "Point of Contact Role",
      value: "OpenPrinting organization lead",
    },
    {
      label: "Point of Contact Email",
      value: "till.kamppeter@gmail.com",
      href: "mailto:till.kamppeter@gmail.com",
    },
    {
      label: "Phone",
      value: "+43 660 113 777 5",
      href: "tel:+436601137775",
    },
    {
      label: "Discord",
      value: "tillkamppeter",
    },
    {
      label: "LinkedIn",
      value: "Till Kamppeter",
      href: "https://www.linkedin.com/in/kamppetertill/",
    },
  ],

  mentors: [
    {
      name: "Till Kamppeter",
      desc:
        "Role: OpenPrinting organization lead\n\nCo-founder and lead of OpenPrinting (since 2001), introduced CUPS printing system in Mandrake Linux in 2000 working at MandrakeSoft, with this and a lot of evangelism (booths, talks, workshops) made the other distros switch to CUPS, 2006-2025 at Canonical, 2025-2026 funded by Sovereign Tech Fund, co-organizing annual meetings with the Printer Working Group (PWG), since 2008 every year mentoring in Google Summer of Code, fellow of the Linux Foundation. Does everything to make printing just work!\n\nGitHub: https://github.com/tillkamppeter\nTelegram: https://t.me/tillkamppeter\nPhone: +43 660 113 777 5",
      discord: "tillkamppeter",
      email: "till.kamppeter@gmail.com",
      linkedin: "https://www.linkedin.com/in/kamppetertill/",
    },
    {
      name: "Alexander Pevzner",
      desc:
        "Role: OpenPrinting member\n\nSystems software engineer. 35 years in IT. Writes system software in C and Go. Known in the open-source community as the creator of ipp-usb and sane-airscan, used in nearly all Linux distributions as well as in *BSD. Member of OpenPrinting since 2020.\n\nGitHub: https://github.com/alexpevzner\nTelegram: https://t.me/a_pevzner\nPhone: +7-910-461-8691",
      email: "pzz@apevzner.com",
      linkedin: "https://www.linkedin.com/in/alexander-pevzner-6046161/",
    },
    {
      name: "Uddhav Phatak",
      desc:
        "Role: OpenPrinting member\n\nFinal year Computer Science Student. Ported libcupsfilters from C++ based QPDF to C based PDFio solving ABI compatibility issues. Leading the development for a PDF renderer based on PDFio, which would be the first renderer with permissible licenses. Member of OpenPrinting since 2024.\n\nGitHub: https://github.com/uddhavphatak\nTelegram: https://t.me/Uddhavphatak",
      email: "uddhavphatak@gmail.com",
      linkedin: "https://www.linkedin.com/in/uddhavphatak",
    },
    {
      name: "Mohammed Imaduddin",
      desc:
        "Role: OpenPrinting member\n\nfinal year student at CBIT, Hyderabad. Mentee at Linux Foundation (O-RAN SC). GSoC 2025 contributor at Linux Foundation (OpenPrinting). Vice President, COSC.\n\nGitHub: https://github.com/mdimado\nTelegram: https://t.me/mdimado\nPhone: +91 9052812005",
      email: "mdimad005@gmail.com",
      linkedin: "https://www.linkedin.com/in/mdimado/",
    },
  ],

  projects: [
    {
      title: "Make libcupsfilters thread-safe, fork() by libpthread functions",

      description:
        "In the quarter of a century in which we are running OpenPrinting and are developing print filters for CUPS, we have very often used the fork() function to split a process in 2 and this way run filtering steps and also external executables in parallel, streaming print data from one utility to the next via stdin and stdout.\n\nAlso in libcupsfilters where we have moved from several filter executables to filter functions, we use fork() to call chained filter functions in separate parallel processes and and pass the print data through them, ideally fully streaming, to save storage resources.\n\nRecently, multi-threading gets more and more used to have a program parallelizing tasks, also programs which use the libcupsfilters library. And fork() and libpthread, a library which is commonly used for multi-threading, are not compatible with each other.\n\nTherefore we want to switch libcupsfilters to use libpthread instead of fork().",

      tech: [
        "C",
        "libpthread",
        "libcupsfilters CI",
      ],

      problemStatement:
        "In the quarter of a century in which we are running OpenPrinting and are developing print filters for CUPS, we have very often used the fork() function to split a process in 2 and this way run filtering steps and also external executables in parallel, streaming print data from one utility to the next via stdin and stdout.\n\nAlso in libcupsfilters where we have moved from several filter executables to filter functions, we use fork() to call chained filter functions in separate parallel processes and and pass the print data through them, ideally fully streaming, to save storage resources.\n\nRecently, multi-threading gets more and more used to have a program parallelizing tasks, also programs which use the libcupsfilters library. And fork() and libpthread, a library which is commonly used for multi-threading, are not compatible with each other.\n\nTherefore we want to switch libcupsfilters to use libpthread instead of fork().",

      focusArea:
        "• C programming (no C++ required)\n• Understand multi-threading and inter-process-communication\n• Understand how the fork()-based code of libcupsfilters works\n• Testing of old vs. new libcupsfilters, comparison, extra CI tests",

      contributionGuide:
        "The contributor will study at first how fork() is used in libcupsfilters and in which components, for which purpose, spawning and reaping a sub-process, passing data between processes, ... Next step is to compare: How does libpthread do such things, like starting a sub-thread, communicating with it, reaping it, ...\n\nNext step is to find out how to do the changes in libcupsfilters? Could we create a libpthread-based fork() function? Or do we make direct calls of the functions of libpthread? And can we perhaps even go beyond keeping it working and even improve the functionality?\n\nImportant is also to thoroughly test the resulting code, to avoid any regressions, for example the CI tests which come with libcupsfilters have to continue to pass after the switchover, and new CI tests added, for example for use of libcupsfilters in a program which uses libpthread.",

      githubLink: "https://github.com/OpenPrinting/libcupsfilters",
    },
  ],
},

answerloops: {
  name: "answerLoops",
  tagline: "",

  description:
    "answerLoops is an open-source, AI-powered community support platform that turns a team's guides, FAQs and documentation into source-backed replies. Teams stay in control of what gets posted and get their time back.",

  heroImage: "/orgs/answerLoops.png",

  website: "https://answerloops.com",
  chat: "",
  repo: "https://github.com/answerLoops/answerLoops",
  email: "nathan@answerloops.com",

  focusAreas: [
    "Developer experience",
    "Frontend and accessibility",
    "Quality and reliability",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "answerloops.com",
      href: "https://answerloops.com",
    },
    {
      label: "GitHub",
      value: "github.com/answerLoops/answerLoops",
      href: "https://github.com/answerLoops/answerLoops",
    },
    {
      label: "Documentation",
      value: "answerloops.com/docs",
      href: "https://answerloops.com/docs",
    },
    {
      label: "License",
      value: "AGPL-3.0",
    },
    {
      label: "Contribution Guidelines",
      value: "CONTRIBUTING.md",
      href: "https://github.com/answerLoops/answerLoops/blob/main/CONTRIBUTING.md",
    },
    {
      label: "Email",
      value: "nathan@answerloops.com",
      href: "mailto:nathan@answerloops.com",
    },
    {
      label: "Point of Contact",
      value: "Nathan Tarbert",
    },
    {
      label: "Point of Contact Role",
      value: "Founder and maintainer, answerLoops",
    },
    {
      label: "Point of Contact Email",
      value: "nathan@answerloops.com",
      href: "mailto:nathan@answerloops.com",
    },
    {
      label: "Discord",
      value: "nathantarbert",
    },
    {
      label: "LinkedIn",
      value: "Nathan Tarbert",
      href: "https://www.linkedin.com/in/nathan-tarbert/",
    },
  ],

  mentors: [
    {
      name: "Nathan Tarbert",
      desc:
        "Founder and maintainer, answerLoops\n\nNathan is a developer relations professional and open-source maintainer who helps first-time contributors build confidence and gain real-world experience.",
      discord: "nathantarbert",
      email: "nathan@answerloops.com",
      linkedin: "https://www.linkedin.com/in/nathan-tarbert/",
    },
  ],

  projects: [
    {
      title: "answerLoops: Community Support and Contributor Experience",

      description:
        "Community teams spend considerable time researching and answering recurring questions across multiple channels, often when the answers already exist in their documentation. answerLoops creates a ticket for each question, drafts a response using the team's knowledge and provides an AI review before a human decides what to publish. The project aims to make this workflow more reliable, accessible and easier for new contributors to understand and improve.",

      tech: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Tailwind CSS",
        "PostgreSQL (pgvector)",
        "Drizzle ORM",
        "Mastra",
        "Vercel AI SDK",
        "CopilotKit",
        "Docker",
        "pnpm",
        "Vitest",
        "Playwright",
      ],

      problemStatement:
        "Community teams spend considerable time researching and answering recurring questions across multiple channels, often when the answers already exist in their documentation. answerLoops creates a ticket for each question, drafts a response using the team's knowledge and provides an AI review before a human decides what to publish. The project aims to make this workflow more reliable, accessible and easier for new contributors to understand and improve.",

      focusArea:
        "• Developer experience: Improve local setup, onboarding, contribution guides and troubleshooting documentation.\n• Frontend and accessibility: Refine dashboard and community-support workflows, including clear states, keyboard navigation and responsive behaviour.\n• Quality and reliability: Reproduce and fix scoped bugs; expand unit or integration tests for ticket, knowledge-base and integration workflows.",

      contributionGuide:
        "Newcomers of all experience levels are welcome. Each contributor will select a manageable, mentor-approved issue and agree on acceptance criteria during community bonding.\n• Starter contributions: Reproduce issues, improve documentation or tests, and submit a small pull request to learn the repository workflow.\n• Project contributions: Choose a scoped bug fix, usability improvement, documented integration enhancement or reliability improvement, based on skills and interest.\n• Expected outcomes: Well-documented, tested pull requests that address agreed issues and can be reviewed for inclusion in the project.\n\nContribution guide: CONTRIBUTING.md: https://github.com/answerLoops/answerLoops/blob/main/CONTRIBUTING.md\n\nExisting issues and ideas: GitHub Issues: https://github.com/answerLoops/answerLoops/issues\n\nProject documentation: https://answerloops.com/docs\n\nProposed milestones\n• Community bonding: Set up the project locally, discuss a proposal and agree on achievable deliverables.\n• Early coding: Complete a starter contribution, then develop the first agreed improvement.\n• Midpoint: Review progress, test the work, address feedback and refine scope if needed.\n• Final evaluation: Submit final pull requests, documentation and a short summary of completed work and lessons learned.\n\nMentoring will be primarily asynchronous through GitHub and Discord, with regular check-ins. Final contributor intake depends on mentoring capacity. Work will use local or test environments without production access.",

      githubLink: "https://github.com/answerLoops/answerLoops",
    },
  ],
},

orionbelt: {
  name: "Orion Belt",
  tagline: "",

  description:
    "Orion Belt is an open-source, self-hosted access gateway for SSH, RDP, VNC and Kubernetes. It gives teams approved, time-limited access to their servers without opening inbound ports, and records SSH sessions for audit.\n\nThe current release is v1.8.2. The project publishes signed packages, SLSA level 3 build provenance and an OpenSSF Best Practices badge, so students work on software built to real release standards.",

  heroImage: "/orgs/Orion Belt.png",

  website: "https://orion-belt.dev",
  chat: "https://discord.gg/w62S8jxTHJ",
  repo: "https://github.com/orion-belt-dev/orion-belt",
  email: "maintainers@orion-belt.dev",

  focusAreas: [
    "Relationship graph explorer",
    "Log shipping, dashboards and alerting",
    "LDAP and Active Directory sync",
    "Secrets vault: encrypted storage",
    "PostgreSQL access through the gateway",
  ],

  // No organisation statistics were provided.
  stats: [],

  contacts: [
    {
      label: "Website",
      value: "orion-belt.dev",
      href: "https://orion-belt.dev",
    },
    {
      label: "GitHub",
      value: "github.com/orion-belt-dev",
      href: "https://github.com/orion-belt-dev",
    },
    {
      label: "Community Discord",
      value: "discord.gg/w62S8jxTHJ",
      href: "https://discord.gg/w62S8jxTHJ",
    },
    {
      label: "GitHub Discussions",
      value: "github.com/orion-belt-dev/orion-belt/discussions",
      href: "https://github.com/orion-belt-dev/orion-belt/discussions",
    },
    {
      label: "License",
      value: "AGPL-3.0-only",
    },
    {
      label: "Email",
      value: "maintainers@orion-belt.dev",
      href: "mailto:maintainers@orion-belt.dev",
    },
    {
      label: "Point of Contact",
      value: "Marwa Darguechi",
    },
    {
      label: "Point of Contact Role",
      value: "Co-creator and maintainer, Orion Belt",
    },
    {
      label: "Point of Contact Email",
      value: "maintainers@orion-belt.dev",
      href: "mailto:maintainers@orion-belt.dev",
    },
    {
      label: "Discord",
      value: "mdarguechi",
    },
    {
      label: "LinkedIn",
      value: "Marwa Darguechi",
      href: "https://www.linkedin.com/in/marwa-darguechi",
    },
  ],

  mentors: [
    {
      name: "Marwa Darguechi",
      desc:
        "Role: Co-creator and maintainer\nLead mentor for: Projects 1 and 2\n\nMarwa Darguechi is a DevOps and platform engineer and Orion Belt's top contributor. Her work on the project includes the risk engine, just-in-time Kubernetes access, RDP and VNC support, the SDKs and compliance reporting.\n\nGitHub: https://github.com/mdarguechi",
      discord: "mdarguechi",
      email: "marwa@darguechi.com",
      linkedin: "https://www.linkedin.com/in/marwa-darguechi",
    },
    {
      name: "Alex McHugh",
      desc:
        "Role: Maintainer\nLead mentor for: Projects 3, 4 and 5\n\nAlex McHugh is an Orion Belt maintainer. He worked with Mohamed on the security audit behind the v1.5.0 fixes, and wrote \"Just in Time Access with Orion Belt\", an article accepted by ADMIN magazine.\n\nGitHub: https://github.com/alexmchughdev",
      email: "alexanderedwardmchugh@gmail.com",
      linkedin: "https://www.linkedin.com/in/alexmchughdev",
    },
    {
      name: "Mohamed Zrouga",
      desc:
        "Role: Creator and maintainer\nLead mentor for: Backup for all projects\n\nMohamed Zrouga created Orion Belt and maintains it. He is a London-based software and platform engineer who works mainly in Go and Python, and writes about eBPF, container runtimes and platform engineering.\n\nGitHub: https://github.com/zrougamed",
      discord: "mo.zardo",
      email: "med@zrouga.email",
      linkedin: "https://www.linkedin.com/in/zrouga-mohamed/",
    },
    {
      name: "Sven Nellemann",
      desc:
        "Role: Mentor",
      discord: "sven044329",
      email : "nellemann8@gmail.com",
      linkedin: "https://www.linkedin.com/in/sven-nellemann-0402061a6/",
    },
    {
      name: "Oliver Otchere",
      desc:
        "Role: Mentor",
      discord: "otcheredev",
      email : "oliverotchere4@gmail.com",
      linkedin: "https://www.linkedin.com/in/oliverotchere",
    },
  ],

  projects: [
    {
      title: "Relationship graph explorer",

      description:
        "Access in Orion Belt comes from relationships between users, roles, grants and machines. An admin can already ask why one user can reach one machine, but the answer is a list. Nobody can see the whole picture, so excess access is hard to spot.",

      tech: [
        "React 19",
        "TypeScript",
        "Vite",
        "TanStack Query",
        "Go",
        "Gin",
        "PostgreSQL",
      ],

      problemStatement:
        "Access in Orion Belt comes from relationships between users, roles, grants and machines. An admin can already ask why one user can reach one machine, but the answer is a list. Nobody can see the whole picture, so excess access is hard to spot.",

      focusArea:
        "interactive UI, data visualisation, accessibility, backend API development",

      contributionGuide:
        "What students will do: build a console page that draws users, access roles, grants and machines as a graph. It extends the existing /api/v1/access/explain endpoint.\n\n1. Design: agree the graph's nodes and edges, the API response and a wireframe with the mentor.\n2. API: add a Go endpoint that returns the graph for a user or a machine, with permission checks, tests and an OpenAPI entry.\n3. Console page: draw the graph with search, filters and a detail panel for each link.\n4. Finish: keyboard access, light and dark themes, user documentation.\n\nExpected outcome: an admin picks a user or machine and sees every path that grants access. Stretch goal: highlight grants that expire soon.\n\nContribution guidelines\nGetting started\n\n1. Run the 10-minute quickstart (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/TRY_IN_10_MINUTES.md). It needs only Docker.\n2. Read the contributing guide (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/CONTRIBUTING.md) and the architecture overview (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/ARCHITECTURE.md).\n3. Join Discord (https://discord.gg/w62S8jxTHJ), introduce yourself and say which project interests you.\n4. Discuss your approach on the project's issue before writing code.\n\nPull requests\n• Work in a fork and open small pull requests against master, one concern each.\n• Include tests. CI fails if a package's test coverage drops.\n• Update the documentation, and the OpenAPI file when the API changes.\n• Every pull request needs two approving reviews, including one from a code owner.\n• Report security problems privately to maintainers@orion-belt.dev, never in a public issue.\n\nA good proposal explains the problem in the student's own words, splits the work into milestones, and states weekly availability and relevant experience. A small merged fix or documentation improvement beforehand helps, but is not required.",

      githubLink: "https://github.com/orion-belt-dev/orion-belt",
    },

    {
      title: "Log shipping, dashboards and alerting",

      description:
        "Orion Belt already produces JSON logs, Prometheus metrics, OpenTelemetry traces and a small set of example alert rules. Operators still have to connect these to their own tools by hand, so many will not notice a failing agent or a burst of failed logins in time.",

      tech: [
        "Docker Compose",
        "Prometheus",
        "Alertmanager",
        "Grafana",
        "Loki",
        "OpenTelemetry",
        "Go",
      ],

      problemStatement:
        "Orion Belt already produces JSON logs, Prometheus metrics, OpenTelemetry traces and a small set of example alert rules. Operators still have to connect these to their own tools by hand, so many will not notice a failing agent or a burst of failed logins in time.",

      focusArea:
        "DevOps, observability, documentation, testing",

      contributionGuide:
        "What students will do: build a monitoring setup that starts with one command and works with the existing Docker quickstart.\n\n1. Log shipping: a tested collector configuration that sends gateway and agent logs to Loki, with useful labels and no secrets.\n2. Dashboards: Grafana dashboards for sessions, agents, authentication failures and access requests.\n3. Alerting: extend the example rules, route them through Alertmanager and test that each one fires.\n4. Finish: an operator guide that explains each alert and what to do about it.\n\nExpected outcome: a new user runs one Compose file and gets logs, dashboards and working alerts. Stretch goal: an equivalent Elasticsearch setup.\n\nContribution guidelines\nGetting started\n\n1. Run the 10-minute quickstart (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/TRY_IN_10_MINUTES.md). It needs only Docker.\n2. Read the contributing guide (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/CONTRIBUTING.md) and the architecture overview (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/ARCHITECTURE.md).\n3. Join Discord (https://discord.gg/w62S8jxTHJ), introduce yourself and say which project interests you.\n4. Discuss your approach on the project's issue before writing code.\n\nPull requests\n• Work in a fork and open small pull requests against master, one concern each.\n• Include tests. CI fails if a package's test coverage drops.\n• Update the documentation, and the OpenAPI file when the API changes.\n• Every pull request needs two approving reviews, including one from a code owner.\n• Report security problems privately to maintainers@orion-belt.dev, never in a public issue.\n\nA good proposal explains the problem in the student's own words, splits the work into milestones, and states weekly availability and relevant experience. A small merged fix or documentation improvement beforehand helps, but is not required.",

      githubLink: "https://github.com/orion-belt-dev/orion-belt",
    },

    {
      title: "LDAP and Active Directory sync",

      description:
        "Orion Belt supports single sign-on through OpenID Connect, but many universities and companies keep their users in LDAP or Active Directory. Their admins must create accounts by hand and remember to remove access when people leave.",

      tech: [
        "Go",
        "LDAP",
        "PostgreSQL",
        "OpenLDAP",
        "Docker",
        "Testcontainers",
      ],

      problemStatement:
        "Orion Belt supports single sign-on through OpenID Connect, but many universities and companies keep their users in LDAP or Active Directory. Their admins must create accounts by hand and remember to remove access when people leave.",

      focusArea:
        "backend development, identity and access management, integration testing",

      contributionGuide:
        "What students will do: add a directory sync that reads users and groups and applies them through the group mappings we already have for OpenID Connect.\n\n1. Test lab: an OpenLDAP container with sample users and groups, and a short design note.\n2. Read-only sync: connect over TLS, read users and groups, and show a dry-run report of what would change.\n3. Apply changes: create and disable accounts, and map directory groups to roles and grants.\n4. Finish: scheduled sync, audit entries, failure handling and a setup guide.\n\nExpected outcome: removing someone from a directory group removes their mapped access at the next sync. Stretch goal: a design for SAML login (#12 (https://github.com/orion-belt-dev/orion-belt/issues/12)).\n\nContribution guidelines\nGetting started\n\n1. Run the 10-minute quickstart (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/TRY_IN_10_MINUTES.md). It needs only Docker.\n2. Read the contributing guide (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/CONTRIBUTING.md) and the architecture overview (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/ARCHITECTURE.md).\n3. Join Discord (https://discord.gg/w62S8jxTHJ), introduce yourself and say which project interests you.\n4. Discuss your approach on the project's issue before writing code.\n\nPull requests\n• Work in a fork and open small pull requests against master, one concern each.\n• Include tests. CI fails if a package's test coverage drops.\n• Update the documentation, and the OpenAPI file when the API changes.\n• Every pull request needs two approving reviews, including one from a code owner.\n• Report security problems privately to maintainers@orion-belt.dev, never in a public issue.\n\nA good proposal explains the problem in the student's own words, splits the work into milestones, and states weekly availability and relevant experience. A small merged fix or documentation improvement beforehand helps, but is not required.",

      githubLink: "https://github.com/orion-belt-dev/orion-belt",
    },

    {
      title: "Secrets vault: encrypted storage",

      description:
        "Teams that control server access still share database passwords and API keys through chat or files. Orion Belt has no place to store them. This also blocks later features such as credential injection and automatic rotation.",

      tech: [
        "Go",
        "Gin",
        "PostgreSQL",
        "AES-256-GCM",
        "React",
        "TypeScript",
      ],

      problemStatement:
        "Teams that control server access still share database passwords and API keys through chat or files. Orion Belt has no place to store them. This also blocks later features such as credential injection and automatic rotation.",

      focusArea:
        "security engineering, backend API development, database design, testing",

      contributionGuide:
        "What students will do: build the storage layer for the vault, reusing the encryption approach already used for session recordings.\n\n1. Design: a short threat model, database schema and key-handling plan, reviewed before any code.\n2. Storage: encrypted create, read, update and delete, with versions of each secret and tests for tampering and wrong keys.\n3. API: endpoints with permission checks and an audit entry for every read, plus an OpenAPI entry.\n4. Finish: a basic console page and admin documentation.\n\nExpected outcome: an admin can store a secret, control who reads it and see who did. Stretch goal: scoped retrieval (#22 (https://github.com/orion-belt-dev/orion-belt/issues/22)).\n\nContribution guidelines\nGetting started\n\n1. Run the 10-minute quickstart (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/TRY_IN_10_MINUTES.md). It needs only Docker.\n2. Read the contributing guide (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/CONTRIBUTING.md) and the architecture overview (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/ARCHITECTURE.md).\n3. Join Discord (https://discord.gg/w62S8jxTHJ), introduce yourself and say which project interests you.\n4. Discuss your approach on the project's issue before writing code.\n\nPull requests\n• Work in a fork and open small pull requests against master, one concern each.\n• Include tests. CI fails if a package's test coverage drops.\n• Update the documentation, and the OpenAPI file when the API changes.\n• Every pull request needs two approving reviews, including one from a code owner.\n• Report security problems privately to maintainers@orion-belt.dev, never in a public issue.\n\nA good proposal explains the problem in the student's own words, splits the work into milestones, and states weekly availability and relevant experience. A small merged fix or documentation improvement beforehand helps, but is not required.",

      githubLink: "https://github.com/orion-belt-dev/orion-belt",
    },

    {
      title: "PostgreSQL access through the gateway",

      description:
        "Orion Belt handles servers, desktops and Kubernetes, but not databases. Teams still open database ports or share one admin login, so nobody can tell who connected or when.",

      tech: [
        "Go",
        "SSH tunnelling (golang.org/x/crypto/ssh)",
        "PostgreSQL",
        "Docker",
      ],

      problemStatement:
        "Orion Belt handles servers, desktops and Kubernetes, but not databases. Teams still open database ports or share one admin login, so nobody can tell who connected or when.",

      focusArea:
        "network programming, protocol handling, command-line tools, performance",

      contributionGuide:
        "What students will do: add PostgreSQL as a new access type that uses the same agent tunnel and approval flow as RDP and VNC.\n\n1. Design: study the existing RDP/VNC tunnel and write a short proposal for the new access type.\n2. Connection: relay a PostgreSQL connection through the agent, only while a valid grant exists.\n3. Client command: an osh command that opens a local port, so psql and other tools work unchanged.\n4. Finish: audit entries for user, database, start time and duration, with integration tests and documentation.\n\nExpected outcome: a developer requests database access, gets approval and connects with psql until the grant expires. Stretch goal: a prototype SQL audit log (#36 (https://github.com/orion-belt-dev/orion-belt/issues/36)).\n\nContribution guidelines\nGetting started\n\n1. Run the 10-minute quickstart (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/TRY_IN_10_MINUTES.md). It needs only Docker.\n2. Read the contributing guide (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/CONTRIBUTING.md) and the architecture overview (https://github.com/orion-belt-dev/orion-belt/blob/master/docs/ARCHITECTURE.md).\n3. Join Discord (https://discord.gg/w62S8jxTHJ), introduce yourself and say which project interests you.\n4. Discuss your approach on the project's issue before writing code.\n\nPull requests\n• Work in a fork and open small pull requests against master, one concern each.\n• Include tests. CI fails if a package's test coverage drops.\n• Update the documentation, and the OpenAPI file when the API changes.\n• Every pull request needs two approving reviews, including one from a code owner.\n• Report security problems privately to maintainers@orion-belt.dev, never in a public issue.\n\nA good proposal explains the problem in the student's own words, splits the work into milestones, and states weekly availability and relevant experience. A small merged fix or documentation improvement beforehand helps, but is not required.",

      githubLink: "https://github.com/orion-belt-dev/orion-belt",
    },
  ],
},
};