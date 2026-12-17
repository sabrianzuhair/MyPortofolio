// All site content lives here. Edit this file only.
// Anything marked PLACEHOLDER must be replaced before you publish.

export default {
  profile: {
    name: 'Sabrian Zuhair',
    title: 'Web Developer & Data Analyst',
    role: 'Web developer & data analyst: websites, web apps and dashboards that turn data into decisions',
    // Roles I'm aiming for, in order of priority.
    targetRoles: ['Web / Front-End Developer', 'Full-Stack Developer', 'Data Analyst', 'UI/UX Designer', 'Business Analyst', 'Data Engineer'],
    location: 'Jakarta, ID',
    avatar: '/avatar.jpg',
    badge: 'ID: 2602-BINUS',
    status: 'Open to Internships & Freelance',
    statusMessage: 'Need a website, a web app or a dashboard? Let\'s talk!',
    toolkit: 'HTML/CSS/JavaScript, Tailwind CSS, Laravel, Supabase · SQL/MySQL, Python (pandas, scikit-learn), Power BI, Tableau.',
    marquee: '★ Welcome to Sabrian\'s Homepage ★ Websites · Web Apps · Data Dashboards ★ Now taking freelance projects ★ BINUS University ★ Open to 2026/2027 Internships ★',
    education: {
      school: 'BINUS University',
      degree: 'Bachelor of Computer Science — Concentration in Database Technology',
      years: '2024 – Present (Expected 2028)'
    }
  },

  links: {
    email: 'sabrianzuhair@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sabrian-zuhair-9021401a4',
    github: 'https://github.com/sabrianzuhair',
    resume: '/resume.pdf' // PLACEHOLDER file: replace public/resume.pdf with your real resume
  },

  formspreeId: 'mqpppyly', // https://formspree.io/f/mqpppyly

  // category = small label under the title. links: [] hides the link row.
  // repo = name of a GitHub repo. A project with repo is shown only while that repo is
  // pinned on GitHub (it gets live info from /api/pinned). Pinned repos with no entry
  // here get a card built from GitHub data. Projects without repo always show.
  projects: [
    // ── A. Web Development ──
    {
      name: 'Daily_Journal_Habit_Tracker',
      repo: 'JournalStreak',
      image: '/projects/daily-journal.webp',
      icon: 'edit_note',
      badge: 'LIVE',
      category: 'Web Development',
      description: 'Web app that combines daily journaling with habit tracking: journal entries, entry history, a calendar view, and habit streaks. Deployed on Vercel.',
      tags: ['Laravel', 'Supabase', 'Web'],
      links: [{ label: 'Live Site', url: 'https://journalstreak.vercel.app/' }]
    },
    {
      name: 'Kalos_Website',
      image: '/projects/kalos.webp',
      icon: 'storefront',
      badge: 'ECOMMERCE',
      category: 'Web Development',
      description: 'Catalog-style fashion brand website connected to Tokopedia marketplace synchronization.',
      tags: ['Web', 'UI Design', 'Tokopedia API'],
      links: [{ label: 'Live Site', url: 'https://kalos-khaki.vercel.app/' }]
    },
    {
      name: 'SpoonBite_Interactive_Site',
      image: '/projects/spoonbite.webp',
      icon: 'view_in_ar',
      badge: '3D WEB',
      category: 'Web Development',
      description: 'Interactive 3D product presentation website for SpoonBite, the edible spoon brand from my Venture Creation project, featuring an interactive spoon and packaging model.',
      tags: ['Web', '3D', 'Interactive'],
      links: [{ label: 'Live Site', url: 'https://spoonbite-3d.vercel.app/' }]
    },

    // ── B. Data Analytics, Data Mining & Machine Learning ──
    {
      name: 'Mining_Truck_CycleTime',
      image: '/projects/mining-truck.webp',
      icon: 'query_stats',
      badge: 'ICIMICIS PAPER',
      category: 'Research / Machine Learning',
      description: 'Compared MLR, Decision Tree, Random Forest, Gradient Boosting, and ANN for predicting mining truck cycle efficiency on 5,000 hauling cycles from PT Aneka Tambang (Tayan site), West Kalimantan (loading/hauling/dumping time, distance, speed, payload, road conditions). Gradient Boosting reached 77.57%, only +0.66 pp over MLR at more than 10,000x the compute cost: a study of accuracy vs. efficiency for linear and nonlinear models. Paper submitted to ICIMICIS.',
      tags: ['Python', 'scikit-learn', 'pandas', 'matplotlib'],
      links: [{ label: 'GitHub', url: 'https://github.com/sabrianzuhair/LINEAR-VS-NON-LINEAR-ON-TRUCK-CYCLING-DATA' }]
    },
    {
      name: 'Earthquake_Alert_Prediction',
      repo: 'Dashboard-on-earthquake-analysis',
      image: '/projects/earthquake.webp',
      icon: 'earthquake',
      badge: 'DATA MINING',
      category: 'Data Mining / Data Visualization',
      description: 'Analyzed which factors drive earthquake alert levels (green, yellow, orange, red) using magnitude, depth, CDI, MMI, and significance. Spearman correlation, preprocessing, dataset balancing, and XGBoost classification, with depth binned into shallow (0–70 km), intermediate (70–300 km), and deep (>300 km). Results shown in a Tableau dashboard built for non-technical audiences.',
      tags: ['Python', 'XGBoost', 'Spearman', 'Tableau'],
      links: [{ label: 'Dashboard', url: 'https://sabrianzuhair.github.io/Dashboard-on-earthquake-analysis/' }]
    },
    {
      name: 'AirVisionAI',
      repo: 'Air-Quality-Prediction-Using-Machine-Learning',
      image: '/projects/airvision.webp',
      icon: 'air',
      badge: 'ML WEB APP',
      category: 'Data Analytics / Machine Learning',
      description: 'Real-time air quality prediction for 10 Indonesian cities using live AQICN and OpenWeather data. Compares Random Forest and Linear Regression models, and shows the AQI scale, weather (temperature, wind, humidity) and an interactive city map in one dashboard.',
      tags: ['Python', 'Random Forest', 'Linear Regression', 'AQICN API', 'OpenWeather API'],
      links: [{ label: 'Live Site', url: 'https://airvision-ai.vercel.app/' }]
    },
    {
      name: 'Market_Basket_Analysis',
      icon: 'shopping_basket',
      badge: 'R / APRIORI',
      category: 'Data Mining / R Programming',
      description: 'Association rule mining on retail transactions (items.csv + transactions.csv). Cleaned missing values and negative stock, analyzed product categories, joined items to transactions, and ran Apriori (min support 0.20, confidence 0.50) to surface product pairings such as Mechanical Keyboard, Gaming Mouse, Mousepad XL, Gaming Headset, and USB Condenser Mic for cross-selling and recommendations.',
      tags: ['R', 'arules', 'Apriori', 'CSV'],
      links: [{ label: 'GitHub', url: 'https://github.com/sabrianzuhair/Data-Mining-On-Transactional-Data' }]
    },

    // ── C. Data Engineering, ETL & Business Intelligence ──
    {
      name: 'TransJakarta_Pipeline',
      image: '/projects/transjakarta.webp',
      icon: 'account_tree',
      badge: 'DATA WAREHOUSE',
      category: 'Data Engineering / Business Intelligence',
      description: 'End-to-end BRT data warehouse and ETL pipeline. Extracted and transformed 37,901 tap-in/tap-out transaction records in Pentaho PDI into a star schema: one fact table (transaction, payment card, stop, corridor, fare, route length, trip duration, peak hour) and dimension tables for passengers, stops, and routes, served through a Power BI dashboard.',
      tags: ['MySQL', 'Pentaho PDI', 'Star Schema', 'Power BI', 'DAX'],
      links: [{ label: 'Drive', url: 'https://drive.google.com/drive/folders/13KZTH_UWHAYrzfK_MqjpKI_YMDHuDMoY?usp=sharing' }]
    },
    {
      name: 'NYC_Taxi_Spark_Processing',
      image: '/projects/nyc-taxi.webp',
      icon: 'local_taxi',
      badge: 'BIG DATA',
      category: 'Big Data Processing / Team Project',
      description: 'Big data pipeline on 47M+ NYC Yellow Taxi trip records (TLC). Converted CSV to Parquet, batch-ingested into HDFS, and cleaned, transformed, and engineered features with PySpark. A Spark MLlib GBTRegressor predicts fare amount (R² 0.98, RMSE 1.49, MAE 0.48). Hourly demand, speed, and revenue analysis showed an 18:00–19:00 peak (~2.9M trips) and slowest traffic in the afternoon, leading to fleet-scheduling and surge-pricing recommendations.',
      tags: ['PySpark', 'Spark MLlib', 'HDFS', 'Parquet', 'Google Colab'],
      links: [
        { label: 'Slides', url: 'https://drive.google.com/file/d/1Ra00Ils7Z5r29qAxynv4_4VE0KqYtChg/view?usp=drive_link' },
        { label: 'Colab', url: 'https://colab.research.google.com/drive/1Lzz8vPHU5w9GQ43536sak8osTFISCB0L?usp=sharing' }
      ]
    },

    // ── D. GIS, Database & Programming ──
    {
      name: 'QGIS_Spatial_Data',
      icon: 'map',
      badge: 'GIS',
      category: 'GIS & Spatial Data',
      description: 'Managed spatial data in QGIS using GeoPackage and CityData: identified layers and geometry types, worked with X, Y, Z, and M coordinates, compared GeoPackage vs. geodatabase formats, and inspected attributes and dataset structure.',
      tags: ['QGIS', 'GeoPackage', 'Spatial Data'],
      links: [{ label: 'Drive', url: 'https://drive.google.com/drive/folders/1ERmsnl73mnNkhSFMqJicPiKLUlBl2G-5?usp=sharing' }]
    },
    {
      name: 'Database_ERD_StarSchema',
      icon: 'schema',
      badge: 'DATABASE',
      category: 'Database & SQL',
      description: 'Relational database design and SQL work for applications and analytics: ERD modeling, star schema design, data cleaning, table joins, and integrating databases with applications.',
      tags: ['SQL', 'MySQL', 'ERD', 'Star Schema'],
      links: [{ label: 'Drive', url: 'https://drive.google.com/drive/folders/13KZTH_UWHAYrzfK_MqjpKI_YMDHuDMoY?usp=sharing' }]
    },

    // ── E. Entrepreneurship ──
    {
      name: 'SpoonBite_Edible_Spoon',
      icon: 'eco',
      badge: 'VENTURE',
      category: 'Sustainable Product Innovation',
      description: 'Edible spoon product concept for Venture Creation, aimed at reducing single-use cutlery waste. Explored ingredient selection, durability, and production methods to find a material strong enough for real use.',
      tags: ['Product Development', 'Sustainability', 'Entrepreneurship'],
      links: []
    }
  ],

  // Photos in C:\\Sabrian\\Pictures_of_My_Cat (files live in public/cats/).
  cats: [
    { file: 'cat1', caption: 'Window_Inspection.jpg' },
    { file: 'cat2', caption: 'Chin_Scratches_Please.jpg' },
    { file: 'cat3', caption: 'Belly_Up_Nap.jpg' },
    { file: 'cat4', caption: 'Balcony_Snooze.jpg' },
    { file: 'cat5', caption: 'Balcony_Snooze_2.jpg' }
  ],

  // One wizard step per entry. done: false shows the ⌛ "in progress" marker.
  experience: [
    {
      title: 'Publication & Marketing — Editing Team Leader',
      org: 'HIMTI BINUS University — Jakarta, ID',
      dates: 'Oct 2025 – Jul 2026',
      done: true,
      bullets: ['Led the editing team in the Publication & Marketing division of the Computer Science Student Association (HIMTI), guiding editors in conceptualizing the division\'s publication and marketing content.'],
      tags: ['Leadership', 'Editing', 'Publication']
    },
    {
      title: 'Data Collecting Committee',
      org: 'BINUS Entrepreneurship Center (BEC) — BINUS University',
      dates: 'May 2025 – May 2026',
      done: true,
      bullets: ['Data collection volunteer managing participant attendance tracking across entrepreneurship programs.'],
      tags: ['Data Collection', 'Data Entry']
    },
    {
      title: 'Data Collecting Committee',
      org: 'BINUS Entrepreneurship Center — BINUS University',
      dates: 'Sep 2025',
      done: true,
      bullets: ['Recorded and verified student attendance to support data collection, and helped organize attendance records.'],
      tags: ['Data Collection', 'Data Entry']
    },
    {
      title: 'IT Support Committee — FYP Student Mentor',
      org: 'First Year Program, BINUS Entrepreneurship — BINUS University',
      dates: 'Jul 2025 – Aug 2025',
      done: true,
      bullets: ['Oversaw technical operations and guided incoming freshmen through campus digital platforms as an IT Support Student Mentor.'],
      tags: ['Technical Support', 'Communication']
    },
    {
      title: 'Co-author, Research Paper (ICIMICIS)',
      org: 'Mining Truck Cycle Time Prediction — Academic Research',
      dates: 'May 2026',
      done: true,
      badge: 'ICIMICIS',
      bullets: ['Evaluated ML algorithms (MLR, Decision Tree, Random Forest, Gradient Boosting, ANN) predicting heavy haulage mining truck cycle times. Co-authored the paper and submitted it to ICIMICIS.'],
      tags: ['Python', 'scikit-learn', 'pandas', 'matplotlib']
    },
    {
      title: 'Data Engineering Project Lead',
      org: 'TransJakarta BRT Pipeline Project — BINUS University',
      dates: 'May 2026',
      done: true,
      badge: 'DATA WAREHOUSE',
      bullets: ['Engineered end-to-end municipal bus rapid transit ETL pipeline. Implemented data cleaning and transformation in Pentaho PDI and deployed star-schema reporting in Power BI.'],
      tags: ['MySQL', 'Pentaho PDI', 'Power BI', 'DAX']
    }
  ],

  skills: {
    // level = self-rated skill from 1 to 10 (shown as an animated 10-block bar). Leave it out to hide the bar.
    tabs: [
      {
        name: 'Web Programming',
        items: [
          { name: 'HTML & CSS', icon: 'html', tags: ['Markup', 'Layout'], level: 8 },
          { name: 'JavaScript', icon: 'javascript', tags: ['ES6', 'DOM'], level: 7 },
          { name: 'Tailwind CSS', icon: 'palette', tags: ['Styling', 'Responsive'], level: 7 },
          { name: 'Laravel / PHP', icon: 'code', tags: ['Backend', 'MVC'], level: 6 },
          { name: 'Supabase', icon: 'cloud', tags: ['BaaS', 'Postgres'], level: 6 },
          { name: 'Vite', icon: 'bolt', tags: ['Build Tool'], level: 6 }
        ]
      },
      {
        name: 'Data Analytics & ML',
        items: [
          { name: 'Python', icon: 'terminal', tags: ['Scripting'], level: 8 },
          { name: 'pandas', icon: 'table_chart', tags: ['Wrangling'], level: 8 },
          { name: 'matplotlib / seaborn', icon: 'bar_chart', tags: ['Viz'], level: 7 },
          { name: 'scikit-learn', icon: 'insights', tags: ['Regression', 'Trees'], level: 7 },
          { name: 'XGBoost', icon: 'trending_up', tags: ['Boosting'], level: 6 },
          { name: 'R (arules)', icon: 'shopping_basket', tags: ['Apriori'], level: 6 },
          { name: 'Tableau', icon: 'dashboard', tags: ['Dashboard'], level: 6 }
        ]
      },
      {
        name: 'Data Engineering',
        items: [
          { name: 'SQL / MySQL', icon: 'database', tags: ['SQL', 'Relational'], level: 9 },
          { name: 'Pentaho PDI (ETL)', icon: 'sync_alt', tags: ['ETL', 'Pipelines'], level: 8 },
          { name: 'Star Schema / Modeling', icon: 'schema', tags: ['DWH', 'Data Model'], level: 8 },
          { name: 'Power BI + DAX', icon: 'monitoring', tags: ['DAX', 'BI'], level: 7 },
          { name: 'ERD / Normalization', icon: 'account_tree', tags: ['ERD', '3NF'], level: 8 }
        ]
      },
      {
        name: 'Big Data',
        items: [
          { name: 'Hadoop / HDFS', icon: 'hub', tags: ['Distributed', 'Storage'], level: 7 },
          { name: 'Spark / PySpark', icon: 'local_fire_department', tags: ['Processing', 'Python'], level: 7 },
          { name: 'Hive', icon: 'grid_view', tags: ['HiveQL', 'Warehouse'], level: 6 },
          { name: 'YARN', icon: 'dns', tags: ['Resources', 'Cluster'], level: 5 },
          { name: 'Spark MLlib', icon: 'model_training', tags: ['ML', 'Scale'], level: 5 },
          { name: 'Cloudera VM', icon: 'computer', tags: ['Ecosystem'], level: 6 }
        ]
      },
      {
        name: 'Tools',
        items: [
          { name: 'VS Code', icon: 'code_blocks', tags: ['Editor'], level: 8 },
          { name: 'Jupyter', icon: 'book', tags: ['Notebook'], level: 8 },
          { name: 'Git / GitHub', icon: 'merge', tags: ['Version Control'], level: 7 },
          { name: 'Linux CLI', icon: 'terminal', tags: ['Shell'], level: 6 },
          { name: 'QGIS', icon: 'map', tags: ['GIS'], level: 5 }
        ]
      }
    ]
  },

  about: {
    note: 'Open to 2026/2027 internships & freelance projects!',
    text: `========================================================
 ABOUT SABRIAN ZUHAIR
========================================================
> Role: Web Developer & Data Analyst
> Education: BINUS University (Computer Science /
  Database Technology)
> Location: Jakarta, Indonesia

> SUMMARY:
  I build websites and web apps, and I make sense of
  the data behind them. Most web services stop at how
  a site looks; I also add what it can tell you:
  sales dashboards, order recaps and Google Sheets or
  database integrations, from star schemas to
  front-ends people actually use.

> WHAT I DO:
  - Landing pages, company profiles & portfolios
  - Online stores & custom web apps (booking,
    inventory, admin panels)
  - Data dashboards & automated reports
  - UI/UX design in Figma

> OPEN TO ROLES:
  1. Web / Front-End Developer
  2. Full-Stack Developer
  3. Data Analyst
  4. UI/UX Designer
  5. Business Analyst
  6. Data Engineer

> FREELANCE:
  Taking projects for small businesses, local brands
  and students. Open Services.exe for packages.

> CURRENTLY:
  - Building web apps with Laravel & Supabase
  - Mining truck ML paper submitted to ICIMICIS
  - Earthquake alert dashboard in Tableau (XGBoost)

> FUN FACT:
  Can ship a landing page faster than Windows 95 boots!
--------------------------------------------------------
[STATUS]: Available for internships & freelance work.`
  },

  // Services.exe: freelance web & data services.
  services: {
    intro: 'Most website services stop at the design. I build the website and the data behind it: sales dashboards, order recaps and Google Sheets integration, priced for small businesses.',
    lines: [
      { name: 'Websites', icon: 'web', desc: 'Landing pages, company profiles, personal portfolios and product brand sites.', billing: 'Per project' },
      { name: 'Online Stores', icon: 'storefront', desc: 'Product catalog, checkout, payment gateway and shipping-cost integration.', billing: 'Per project' },
      { name: 'Custom Web Apps', icon: 'apps', desc: 'Booking systems, inventory, simple point-of-sale and admin panels.', billing: 'Per project' },
      { name: 'Data & Dashboards', icon: 'monitoring', desc: 'Sales dashboards, automated reports, Google Sheets and database integration.', billing: 'Per project or monthly' },
      { name: 'Maintenance & Hosting', icon: 'build', desc: 'Content updates, backups, monitoring and domain renewals.', billing: 'Monthly retainer' },
      { name: 'UI/UX Design', icon: 'design_services', desc: 'Figma design only, no coding.', billing: 'Per project' }
    ],
    packages: [
      { name: 'Starter', includes: 'One-page landing page, responsive, contact form / WhatsApp button, basic SEO', price: 'IDR 1.5–3M', duration: '5–7 days' },
      { name: 'Business', includes: '5–7 page company profile, simple CMS, Google Maps, basic SEO', price: 'IDR 3–6M', duration: '2–3 weeks' },
      { name: 'Online Store', includes: 'Catalog, cart, payment gateway, order admin', price: 'IDR 7–15M', duration: '4–6 weeks' },
      { name: 'Custom', includes: 'Web app or system built to your needs, data dashboard', price: 'From IDR 15M', duration: 'Based on scope' },
      { name: 'Maintenance', includes: 'Content updates, backups, monitoring, technical help', price: 'IDR 300K–1M / month', duration: 'Monthly' }
    ],
    terms: [
      '50% down payment to start, 50% before the site moves to your domain.',
      '2 design revision rounds and 1 round after coding. Extra rounds are billed.',
      'Domain and hosting are registered in your name, billed at the provider\'s price.',
      'Prices are estimates; the final quote follows a consultation on scope.'
    ],
    steps: [
      { name: 'Consultation', desc: 'Your goals, audience, sites you like, and budget.' },
      { name: 'Proposal & Contract', desc: 'Scope, features, timeline, price and revisions. Sign, then 50% down payment.' },
      { name: 'Design', desc: 'Wireframe, then a Figma mockup for your approval.' },
      { name: 'Development', desc: 'Built on a staging link with weekly progress updates.' },
      { name: 'Testing', desc: 'Mobile, speed, forms, links and basic SEO checks.' },
      { name: 'Launch', desc: 'Final payment, move to your domain, hand over access.' },
      { name: 'Handover & Care', desc: 'A short video/PDF guide, plus an optional monthly maintenance plan.' }
    ]
  },

  // Now_Playing.exe track is set in src/audio.js
};
