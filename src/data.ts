import cert01 from './assets/certs/cert-01.jpg';
import cert02 from './assets/certs/cert-02.jpg';
import cert03 from './assets/certs/cert-03.jpg';
import cert04 from './assets/certs/cert-04.jpg';
import cert05 from './assets/certs/cert-05.jpg';
import cert06 from './assets/certs/cert-06.jpg';
import cert07 from './assets/certs/cert-07.jpg';
import cert08 from './assets/certs/cert-08.jpg';

export const LINKS = {
  github: 'https://github.com/saketh-varma06',
  linkedin: 'https://www.linkedin.com/in/saketh-varma-kandakatla-906a2b32b/',
  instagram: 'https://www.instagram.com/_saketh_varma_18',
  resume: 'https://drive.google.com/file/d/1wStzC8xqbTN-3XVHbj4d74ngRF5Oo4gL/view?usp=drivesdk',
  email: 'sakethkandakatla404@gmail.com',
  phoneDisplay: '+91-91820-43404',
  phoneHref: 'tel:+919182043404',
  portrait: 'https://sakethvarmaportfolio.netlify.app/profile.jpg',
};

export const SECTIONS = [
  { id: 'home', label: 'Home', index: '00' },
  { id: 'about', label: 'About', index: '01' },
  { id: 'skills', label: 'Skills', index: '02' },
  { id: 'projects', label: 'Projects', index: '03' },
  { id: 'certifications', label: 'Certificates', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'resume', label: 'Resume', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
] as const;

export const SKILL_GROUPS = [
  { title: 'Languages', note: 'The core vocabulary', skills: ['C / C++', 'Python', 'JavaScript'] },
  { title: 'Build', note: 'Interfaces & services', skills: ['HTML / CSS', 'Node.js', 'Express.js'] },
  { title: 'Data', note: 'Query & analysis', skills: ['Data Analytics', 'SQL / PL/SQL'] },
  { title: 'Workflow', note: 'Tools of the trade', skills: ['Git / GitHub', 'VS Code'] },
];

export const PROJECTS = [
  {
    id: 'wealth', num: 'P.01', name: 'AI Wealth Planner', kind: 'Finance application',
    tech: ['React.js', 'Node.js', 'HTML', 'CSS', 'JavaScript'],
    desc: 'Built an AI-powered wealth planning application to manage income, expenses, savings, and financial goals with personalized financial insights.',
    features: ['Income, expense & savings management', 'Financial goal tracking', 'Personalized financial insights'],
    contribution: 'Designed and built the application experience around everyday money decisions — what comes in, what goes out, and what it is building toward.',
    github: 'https://github.com/saketh-varma06/AI-Wealth-Plan',
    live: 'https://ai-wealth-plan-saketh.netlify.app/dashboard',
    motif: 'chart' as const,
  },
  {
    id: 'csv', num: 'P.02', name: 'CSV Summary Generator', kind: 'Data tool',
    tech: ['Python', 'Flask', 'NumPy', 'Matplotlib'],
    desc: 'Designed a Flask-based web application to analyze CSV files and provide clear statistical summaries, automating data preprocessing and validation.',
    features: ['CSV file analysis', 'Clear statistical summaries', 'Automated preprocessing & validation'],
    contribution: 'Turned a raw spreadsheet into an answer: upload a CSV, get a clean statistical summary without manual cleanup.',
    github: 'https://github.com/saketh-varma06/P17_CSV_Summary_Generator',
    live: 'https://csv-summary-generator.onrender.com/',
    motif: 'grid' as const,
  },
  {
    id: 'placement', num: 'P.03', name: 'Placement Intelligence System', kind: 'ML system',
    tech: ['Python', 'Streamlit', 'Pandas', 'Scikit-learn'],
    desc: 'Engineered a Streamlit-based system that analyzes student profiles and predicts placement readiness using machine learning and PDF parsing.',
    features: ['Student profile analysis', 'ML placement-readiness prediction', 'PDF parsing'],
    contribution: 'Connected document parsing to a prediction model, so a student profile becomes a readiness signal instead of a static file.',
    github: 'https://github.com/saketh-varma06/placement-intelligence-system',
    live: 'https://placement-intelligence-system-saketh.streamlit.app/',
    motif: 'radar' as const,
  },
];

export const CERTS = [
  { name: 'CS250 : Python for Data Science', tag: 'Data Science', url: 'https://drive.google.com/file/d/1US3WbAYZNqS_B5Epg_JvmV-79FG16iZ1/view?usp=drivesdk' , img: cert01 },
  { name: 'Oracle Agentic AI Certified Foundations Associate', tag: 'Oracle', url: 'https://drive.google.com/file/d/1ajpSoTce5pf-5D78Hz2ecb9W1Nzu2Jf4/view?usp=drivesdk' , img: cert02 },
  { name: 'Google Certified – Intro to Git and GitHub', tag: 'Google', url: 'https://drive.google.com/file/d/1OLmdkXCIqYo-iPgcmGhMmmEreKIHsa1w/view?usp=drivesdk' , img: cert03 },
  { name: 'Adobe India Hackathon Participation', tag: 'Hackathon', url: 'https://drive.google.com/file/d/1B4O64wv1eYehqUWtuHD9YQgTs3wBIh66/view?usp=drivesdk' , img: cert04 },
  { name: 'Adobe Certified – Gen AI Content Creation', tag: 'Adobe', url: 'https://drive.google.com/file/d/1Kr6AVgzDN2pDRCthbMTJ_EJJ-GTOAySD/view?usp=drivesdk' , img: cert05 },
  { name: 'SRU AWS GenAI Internal Challenge 2025', tag: 'AWS · SRU', url: 'https://drive.google.com/file/d/1ycx2kr-0wnsUKIfeAolOlyD6SWp9pv2E/view?usp=drivesdk' , img: cert06 },
  { name: 'Smart India Hackathon 2025', tag: 'Hackathon', url: 'https://drive.google.com/file/d/1p1gEFzd6NPlF2QAQBBMDITlykb1ZdzF8/view?usp=drivesdk' , img: cert07 },
  { name: 'Infosys Springboard – Prompt Engineering', tag: 'Infosys', url: 'https://drive.google.com/file/d/1FHFRblEdVoGn_SwbG83jB56kRsgC84qL/view?usp=drivesdk' , img: cert08 },
];

export const EDUCATION = [
  { level: 'B.Tech in Computer Science', place: 'SR University', years: '2024 – 2028', current: true },
  { level: 'Intermediate', place: 'Narayana IIT Academy', years: '2022 – 2024', current: false },
  { level: 'Secondary Education', place: "ST. Theresa's High School", years: '2017 – 2022', current: false },
  { level: 'Primary Education', place: "ST. Theresa's High School", years: '2012 – 2017', current: false },
];
