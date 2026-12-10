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


};