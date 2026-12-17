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






};