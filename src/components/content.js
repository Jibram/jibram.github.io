import mePicture from '../assets/images/me.jpg';
import gmailLogo from '../assets/images/gmail.webp';
import linkedinLogo from '../assets/images/linkedIn.webp';
import githubLogo from '../assets/images/github.svg';
import githubLogoDark from '../assets/images/github-darkmode.svg';
import ancestryLogo from '../assets/images/ancestry.webp';
import googleLogo from '../assets/images/google.webp';
import datavantLogo from '../assets/images/datavant.webp';
import ucmLogo from '../assets/images/ucmerced.webp';
import yonseiLogo from '../assets/images/yonsei.webp';

var content = {
  ME: {
    PHOTO: mePicture,
    NAME: 'Jibram Jimenez-Loza',
  },
  ABOUT:
    "Software engineer with 6 years building ML and AI systems end to end, from models and data pipelines to the product and release infrastructure around them. At Google, built ML reserve-pricing models that generated $10M+ in revenue, plus the MLOps pipelines that trained and tuned them. Most recently, built release testing for Letta's AI desktop app and shipped 0 to 1 web platforms for early-stage startups.",
  CONTACT: [
    {
      SRC: gmailLogo,
      ALT: 'jibramswe@gmail.com',
      HREF: 'mailto:jibramswe@gmail.com',
    },
    {
      SRC: linkedinLogo,
      ALT: 'LinkedIn',
      HREF: 'https://www.linkedin.com/in/Jibram',
    },
    {
      SRC: githubLogo,
      SRCDARK: githubLogoDark,
      ALT: 'GitHub',
      HREF: 'https://www.github.com/Jibram',
    },
  ],
  EXPERIENCES: [
    {
      MONOGRAM: 'HC',
      COMPANY: 'HumaniCore / Chelys',
      LINK: 'https://www.humanicore.ai/',
      ROLE: 'Software Engineer (Independent Consulting)',
      LOCATION: 'Remote (SF Bay Area)',
      START: '03/2026',
      END: 'Present',
      INFO: [
        'Built the server-side intake flow for both startups in Astro with multi-layer request scrubbing and rate limiting.',
        'Launched marketing sites and React dashboards for both clients, including usage analytics for founders.',
        'Set up web services 0-to-1, from domains to GitHub-connected Vercel CI/CD and AWS/Supabase.',
      ],
    },
    {
      MONOGRAM: 'NH',
      COMPANY: 'Nob Hill Labs',
      LINK: 'https://nobhill.dev/',
      ROLE: 'Senior Software Engineer (Contracting for Letta, an AI research lab)',
      LOCATION: 'Remote (SF Bay Area)',
      START: '08/2026',
      END: '10/2026',
      INFO: [
        "Proposed and built a packaged end-to-end (e2e) test stage in GitHub Actions for Letta's Electron desktop app, testing the ToDesktop-built app users install, gating production promotion on failure and triggering a codebase-aware Letta agent to diagnose failures and propose a fix.",
        'Caught two packaging regressions (asar, native modules) in its first week that the existing e2e suite missed, including an open user-reported bug.',
        'Shipped 12 merged PRs to the open-source Letta Code agent, fixing Windows shell/hook execution and memory-sync bugs and adding ~1,500 lines of regression tests, using a Letta agent I configured for Windows debugging.',
      ],
    },
    {
      LOGO: datavantLogo,
      COMPANY: 'Datavant',
      LINK: 'https://datavant.com/',
      ROLE: 'Software Engineer',
      LOCATION: 'Remote (SF Bay Area)',
      START: '09/2025',
      END: '12/2025',
      INFO: [
        'Extended an ELT pipeline (Python, SQL, Snowflake) to support a client-specific schema, including database migrations and intermediate-table transformations, taking the client live on a production searchable database.',
        'Integrated the new data into the legacy customer-matching and heuristic-ranking workflow across Python/FastAPI services, AWS RDS, and Snowflake.',
      ],
    },
    {
      LOGO: googleLogo,
      COMPANY: 'Google',
      LINK: 'https://www.google.com/',
      ROLE: 'Software Engineer',
      LOCATION: 'Remote',
      START: '10/2021',
      END: '11/2024',
      INFO: [
        'Engineered ML reserve-pricing models for sparse travel-ads auctions and deployed region-specific variants, generating 2.5%+ revenue lift ($10M+).',
        'Extended large-scale MLOps pipelines for deep neural networks (TensorFlow, TFX, distributed C++ data processing with Flume) to new ad verticals, tuning model capacity, layers, and training stability for each.',
        'Built a simulation pipeline with Vizier (Bayesian optimization) that automated hyperparameter retuning after model or data changes, replacing manual engineer tuning with configs optimized for maximum profit and minimal click loss.',
      ],
    },
    {
      LOGO: ancestryLogo,
      COMPANY: 'Ancestry',
      LINK: 'http://ancestry.com/',
      ROLE: 'Associate Software Engineer',
      LOCATION: 'Remote',
      START: '01/2020',
      END: '10/2021',
      INFO: [
        'Investigated low checkout conversion in different slices of traffic by using funnel drop-off and error-rate dashboards to find struggling user groups, improving top-line business metrics for conversion and sales.',
        'Built go-to-market features, including multi-region and multi-language form validation, that opened new international markets and contributed to 5%+ global user growth.',
      ],
    },
  ],
  SCHOOLS: [
    {
      LOGO: ucmLogo,
      NAME: 'University of California, Merced',
      DEGREE: 'BSc in Computer Science and Engineering',
      EXTRA: "GPA: 3.6 | Dean's Honors | Undergraduate Research",
      START: '08/2016',
      END: '12/2019',
      CLASSES: [
        'Algorithm Analysis',
        'Computer Networks',
        'Distributed Systems',
      ],
    },
    {
      LOGO: yonseiLogo,
      NAME: 'Yonsei University, Seoul',
      DEGREE: 'Study Abroad',
      START: '08/2017',
      END: '06/2018',
      CLASSES: [
        'Artificial Intelligence',
        'Computer Vision',
        'Theory of Computation',
      ],
    },
  ],
  // Each list is split into clusters, strongest/most-central first. The UI
  // renders clusters inline, separated by a middot, with no sub-headings.
  SKILLS: {
    LANGUAGES: [
      ['Python', 'C++'],
      ['TypeScript', 'JavaScript'],
    ],
    // Clusters mirror the PDF: ML & AI, Full Stack Web, Cloud & Delivery.
    TECHNOLOGIES: [
      [
        'TensorFlow',
        'TFX',
        'Vizier',
        'Letta (personas & memory blocks)',
        'Claude Code',
        'MCP integration',
      ],
      [
        'FastAPI',
        'Node.js',
        'gRPC',
        'React',
        'Astro',
        'Electron',
        'SQL',
        'PostgreSQL',
        'Supabase',
      ],
      [
        'AWS',
        'GCP',
        'GitHub Actions',
        'CI/CD',
        'Vercel',
        'ToDesktop',
        'Jest',
        'Cypress',
      ],
    ],
    SPOKEN: [['English 🇺🇸', 'Español 🇲🇽', '한국어 🇰🇷']],
  },
  AWARDS: [],
};

export default content;
