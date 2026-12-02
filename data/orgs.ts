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



kalamio: {
  name: "Kalamio",
  tagline: "An open-source publishing platform for every voice.",

  description:
    "Kalamio is an open-source publishing platform where writers can publish articles and short posts, build publications, and grow an audience. It offers a rich-text editor with embeds and autosave, a personalised feed, publications, threaded comments, real-time notifications and messaging, and analytics for writers. Anyone can use it at kalamio.com or self-host it using Docker. Kalamio is open source under the AGPL-3.0 licence.",

  heroImage: "/orgs/Kalamio.png",

  website: "https://kalamio.com",
  chat: "https://kalamio.com/discord",
  repo: "https://github.com/kalamiohq/kalamio",
  email: "harish@kalamio.com",

  focusAreas: [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Tailwind CSS",
    "TipTap",
    "ProseMirror",
    "Accessibility",
    "Internationalisation",
    "Testing",
    "DevOps",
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
        "Founder and maintainer of Kalamio. Builds and runs the platform end to end, from the React frontend and Node.js API to deployment on Google Cloud, and reviews community contributions.",
      discord: "harishsehlangia",
      email: "harish@kalamio.com",
      linkedin: "https://linkedin.com/in/harishsehlangia",
    },
    {
      name: "Himanshu Sehlangia",
      desc:
        "Co-founder and maintainer of Kalamio. Leads architecture decisions for the platform and has over five years of industry experience.",
      discord: "himanshu82817",
      email: "himanshu82817@gmail.com",
      linkedin: "https://linkedin.com/in/himanshu82817",
    },
  ],

  projects: [
    {
      title: "Email Notifications",

      description:
        "Implement email notifications for new comments, replies and mentions, ensuring users stay informed about activity relevant to them.",

      tech: [
        "Node.js",
        "Express",
        "MongoDB",
      ],

      problemStatement:
        "Implement email notifications for new comments, replies and mentions (Issue #74). Emails should follow each user's notification settings, include unsubscribe links, and be batched to prevent users from receiving too many messages. Every notification setting should work end to end, both in the application and through email.",

      focusArea:
        "Backend API development, notification systems, user preferences, email delivery and database integration.",

      contributionGuide:
        "Expected outcome: Per-type email notifications running on kalamio.com, with appropriate tests covering notification settings, email delivery and unsubscribe functionality.",

      githubLink: "https://github.com/kalamiohq/kalamio/issues/74",
    },

    {
      title: "Translations and Internationalisation",

      description:
        "Make Kalamio accessible to users across different languages by introducing internationalisation support throughout the frontend.",

      tech: [
        "React",
        "JavaScript",
        "Internationalisation",
      ],

      problemStatement:
        "Set up the frontend for multiple languages (Issue #75). Introduce an internationalisation library, move interface text into translation files, add a language switcher, support locale-aware dates and numbers, and implement an initial translation such as Hindi.",

      focusArea:
        "Frontend development, internationalisation, localisation, reusable UI architecture and language support.",

      contributionGuide:
        "Expected outcome: Kalamio usable in at least two languages, with a clear guide explaining how contributors can add more translations.",

      githubLink: "https://github.com/kalamiohq/kalamio/issues/75",
    },

    {
      title: "Accessibility and Theming",

      description:
        "Improve accessibility across Kalamio's feed, article, editor and profile pages while introducing a consistent theme system.",

      tech: [
        "React",
        "Tailwind CSS",
        "HTML",
        "ARIA",
      ],

      problemStatement:
        "Bring the feed, article, editor and profile pages up to WCAG 2.2 AA accessibility standards. Improve semantic headings and landmarks, labelled inputs, keyboard navigation and minimum 24 px interaction targets. Replace hard-coded colours with theme tokens and respect the device's light or dark mode preference.",

      focusArea:
        "Frontend engineering, UI/UX, web accessibility, semantic HTML, ARIA and design systems.",

      contributionGuide:
        "Expected outcome: An accessibility audit covering the major application pages, with identified issues fixed and the updated theme system implemented.",

      githubLink: "https://github.com/kalamiohq/kalamio/issues",
    },

    {
      title: "Editor Upgrades",

      description:
        "Improve Kalamio's rich-text editing experience with faster content insertion, better code-block interactions and editor bug fixes.",

      tech: [
        "React",
        "TipTap",
        "ProseMirror",
        "JavaScript",
      ],

      problemStatement:
        "Improve the editor by adding a slash menu for inserting content blocks, a copy button for code blocks in articles, and fixing the issue where saving content turns '&' into '&amp;' (Issue #96). The stretch goal is upgrading to TipTap 3.",

      focusArea:
        "Rich-text editor development, React, TipTap extensions, ProseMirror, content handling and debugging.",

      contributionGuide:
        "Expected outcome: A faster and more polished writing experience, with the slash menu, code-block copy functionality and content-saving bug fix implemented and tested. Upgrading to TipTap 3 is a stretch goal.",

      githubLink: "https://github.com/kalamiohq/kalamio/issues/96",
    },

    {
      title: "Developer Experience and Testing",

      description:
        "Make it easier for developers to set up Kalamio, contribute to the codebase and maintain reliable server-side functionality.",

      tech: [
        "Docker",
        "Node.js",
        "Vitest",
        "GitHub Actions",
      ],

      problemStatement:
        "Improve the contributor experience by adding one-click GitHub Codespaces setup using a development container (Issue #69), upgrading to React Router 7 (Issue #72), and writing unit tests for server-side sign-in, authentication and error-handling code.",

      focusArea:
        "Developer experience, DevOps, Docker, automated testing, authentication and application infrastructure.",

      contributionGuide:
        "Expected outcome: Contributors should be able to start developing in minutes through GitHub Codespaces, while key server-side authentication and error-handling functionality is covered by unit tests.",

      githubLink: "https://github.com/kalamiohq/kalamio/issues",
    },
  ],
},


};