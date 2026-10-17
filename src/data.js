// All site content lives here. Edit this file only.
// Anything marked PLACEHOLDER must be replaced before you publish.

export default {
  profile: {
    name: 'Sabrian Zuhair',
    role: 'Aspiring Data Engineer — ETL pipelines, dashboards & machine learning',
    location: 'Jakarta, ID',
    avatar: '/avatar.jpg',
    badge: 'ID: 2602-BINUS',
    status: 'Open to Internships',
    statusMessage: 'Building pipelines, ask me anything!',
    toolkit: 'Python, SQL/MySQL, Pentaho PDI, Power BI, Hadoop, Spark/PySpark, Hive, pandas, matplotlib.',
    marquee: '★ Welcome to Sabrian\'s Homepage ★ Aspiring Data Engineer ★ BINUS University ★ Available for 2025/2026 Internships ★',
    education: {
      school: 'BINUS University',
      degree: 'Bachelor of Computer Science — Concentration in Database Technology',
      years: '2022 – Present (Expected 2026)'
    }
  },

  links: {
    email: 'your-email@example.com', // PLACEHOLDER
    linkedin: 'https://www.linkedin.com/in/your-linkedin-username', // PLACEHOLDER
    github: 'https://github.com/your-github-username', // PLACEHOLDER
    resume: '/resume.pdf' // PLACEHOLDER file: replace public/resume.pdf with your real resume
  },

  formspreeId: 'YOUR_FORMSPREE_ID', // PLACEHOLDER: the ID from https://formspree.io/f/<ID>

  projects: [
    {
      name: 'TransJakarta_Pipeline',
      icon: 'account_tree',
      badge: 'IEEE PAPER',
      description: 'End-to-end BRT data pipeline. MySQL ingestion, Pentaho ETL for cleaning and feature engineering, and Power BI star schema dashboard. Published as IEEE paper.',
      tags: ['MySQL', 'Pentaho PDI', 'Power BI', 'DAX'],
      links: [{ label: 'GitHub', url: 'https://github.com/your-github-username/transjakarta-pipeline' }] // PLACEHOLDER
    },
    {
      name: 'Mining_Truck_CycleTime',
      icon: 'query_stats',
      badge: 'RESEARCH',
      description: 'Machine learning comparison of MLR, Decision Tree, Random Forest, Gradient Boosting, and ANN for heavy haulage cycle time. IEEE research paper (co-author).',
      tags: ['Python', 'scikit-learn', 'pandas', 'matplotlib'],
      links: [{ label: 'Paper', url: 'https://example.com/your-ieee-paper' }] // PLACEHOLDER
    },
    {
      name: 'Kalos_Website',
      icon: 'storefront',
      badge: 'ECOMMERCE',
      description: 'Catalog-style fashion brand website connected to Tokopedia marketplace synchronization.',
      tags: ['Web', 'UI Design', 'Tokopedia API'],
      links: [{ label: 'Visit', url: 'https://example.com/kalos' }] // PLACEHOLDER
    }
  ],

  // One wizard step per entry. done: false shows the ⌛ "in progress" marker.
  experience: [
    {
      title: 'Data Engineering Intern / Aspirant',
      org: 'Open to Internships — Jakarta, ID',
      dates: 'Jan 2025 – Present',
      done: false,
      bullets: [
        'Building scalable ETL batch pipelines, automated data transformation, and scheduled job workflows.',
        'Designing dimensional star schema data marts for business analytics and automated reporting.'
      ],
      tags: ['Python', 'SQL', 'Pentaho PDI', 'Spark']
    },
    {
      title: 'Computer Science Student & Lab Lead',
      org: 'BINUS University — School of Computer Science',
      dates: '2022 – 2026',
      done: true,
      bullets: [
        'Specialized coursework in Database Systems, Data Warehousing, Big Data Technologies, and Applied ML.',
        'Led laboratory hands-on sessions covering MySQL queries, schema normalization, and data mining algorithms.'
      ],
      tags: ['MySQL', 'Power BI', 'Database Systems']
    },
    {
      title: 'Co-author, IEEE Research Paper',
      org: 'Mining Truck Cycle Time Prediction — Academic Research',
      dates: '2023 – 2024',
      done: true,
      badge: 'IEEE RESEARCH',
      bullets: ['Evaluated ML algorithms (MLR, Decision Tree, Random Forest, Gradient Boosting, ANN) predicting heavy haulage mining truck cycle times. Co-authored and published in peer-reviewed IEEE proceedings.'],
      tags: ['Python', 'scikit-learn', 'pandas', 'matplotlib']
    },
    {
      title: 'Data Engineering Project Lead',
      org: 'TransJakarta BRT Pipeline Project — BINUS University',
      dates: '2023',
      done: true,
      badge: 'IEEE PUBLICATION',
      bullets: ['Engineered end-to-end municipal bus rapid transit ETL pipeline. Implemented data cleaning and transformation in Pentaho PDI and deployed star-schema reporting in Power BI.'],
      tags: ['MySQL', 'Pentaho PDI', 'Power BI', 'DAX']
    }
  ],

  skills: {
    // level = number of filled segments in the progress bar (0–20). Leave it out to show no bar.
    tabs: [
      {
        name: 'Data Engineering',
        items: [
          { name: 'SQL / MySQL', icon: 'database', tags: ['SQL', 'Relational'], level: 18 },
          { name: 'Pentaho PDI (ETL)', icon: 'sync_alt', tags: ['ETL', 'Pipelines'], level: 16 },
          { name: 'Star Schema / Modeling', icon: 'schema', tags: ['DWH', 'Data Model'], level: 15 },
          { name: 'Power BI + DAX', icon: 'monitoring', tags: ['DAX', 'BI'], level: 14 }
        ]
      },
      { name: 'Big Data', items: ['Hadoop', 'YARN', 'Spark / PySpark', 'Hive', 'Spark MLlib'].map((name) => ({ name, icon: 'hub' })) },
      { name: 'Analytics & ML', items: ['Python', 'pandas', 'matplotlib', 'seaborn', 'scikit-learn'].map((name) => ({ name, icon: 'insights' })) },
      { name: 'Tools', items: ['Jupyter', 'Git', 'GitHub', 'VS Code', 'Linux CLI'].map((name) => ({ name, icon: 'build' })) }
    ],
    lifecycle: ['Ingestion (MySQL / Streams)', 'Transformation (Pentaho PDI)', 'Storage (Star Schema DWH)', 'Serving (Power BI / Reports)']
  },

  about: {
    note: 'Open to 2025/2026 internships & collaborations!',
    text: `========================================================
 ABOUT SABRIAN ZUHAIR
========================================================
> Role: Aspiring Data Engineer & ML Enthusiast
> Education: BINUS University (Computer Science / Data)
> Location: Jakarta, Indonesia

> SUMMARY:
  I build resilient end-to-end data pipelines, analytical
  dashboards, and predictive machine learning models.
  Passionate about clean schema architectures, automated
  ETL workflows, and data-driven insights.

> CURRENTLY:
  - Engineering high-throughput pipelines with Pentaho & PySpark
  - Optimizing dimensional star-schemas for Power BI
  - Co-authoring IEEE research on heavy-haulage cycle ML models

> CORE INTERESTS:
  Data Engineering Lifecycle, Distributed Systems, Big Data,
  SQL performance tuning, Real-time telemetry analytics.

> FUN FACT:
  Can calibrate a SQL query faster than Windows 95 boots!
--------------------------------------------------------
[STATUS]: Available for full-time & internship roles.`
  },

  nowPlaying: '♫ daft_punk_around_the_world.mid [03:42] — General MIDI Synth ♫'
};
