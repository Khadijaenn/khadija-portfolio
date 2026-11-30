import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X, FileText, Copy, Check, Building2,
  BrainCircuit, Database, Eye, Users, FileSearch, Sparkles, Code2, Workflow
} from "lucide-react";
import "./styles.css";

const EMAIL = "kennaifer@gmail.com";
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Hello Khadija")}`;
const GITHUB = "https://github.com/Khadijaenn";
const LINKEDIN = "https://www.linkedin.com/in/khadija-ennaifer/";
const CV_EN = "cv-en.pdf"; // CV files live in /public
const CV_FR = "cv-fr.pdf";

const projects = [
  {
    number: "01",
    type: "CURRENT FOCUS · GENERATIVE AI",
    title: "RAG for Aviation Maintenance",
    description: "Designing a RAG system that returns traceable, source-cited answers from large, heterogeneous aviation maintenance documentation, with retrieval strategies compared using information-retrieval metrics.",
    tags: ["RAG", "LLMs", "NLP", "Information Retrieval", "Python"],
    note: "MSc thesis internship · Airbus · 2026",
    icon: BrainCircuit,
    featured: true,
    details: {
      problem: "Maintenance documentation is large, varied in format and constantly updated. Finding the right passage quickly, and being able to trust and trace the answer, is hard.",
      approach: ["Retrieval-Augmented Generation (RAG) that returns traceable, source-cited answers", "Alternative retrieval strategies compared using information-retrieval metrics", "Generated answers evaluated on relevance, faithfulness and usefulness", "Design-science approach combined with experimental evaluation"],
      results: [],
      disclaimer: "Described at a high level. Details of this work are internal to Airbus and not shared publicly."
    }
  },
  {
    number: "02",
    type: "DOCUMENT INTELLIGENCE",
    title: "Invoice Intelligence",
    description: "A fully on-premise invoice extraction pipeline: OCR plus a locally hosted, fine-tuned LLaMA model returning structured JSON, with a Flask app for manual review. Used on real client invoices.",
    tags: ["PaddleOCR", "Tesseract", "EasyOCR", "LLaMA", "Flask"],
    note: "Welyne · 2025",
    repo: "https://github.com/Khadijaenn/Invoice-Extraction-Project",
    icon: FileSearch,
    details: {
      problem: "Invoices come in many layouts and contain sensitive financial data, so extraction had to be accurate and run without any external API.",
      approach: ["PDF, JPG and PNG inputs: OCR (PaddleOCR, Tesseract, EasyOCR) and text preprocessing", "A locally hosted, fine-tuned LLaMA model returns structured JSON with 6 fields: seller, buyer, total amount, currency, addresses and IBAN", "Regex fallback layer and batch processing for robustness", "Fully on-premise architecture, with no external API, to protect clients' financial data", "Flask web app (Bootstrap) with upload, SQLite / PostgreSQL storage and a manual review and correction interface"],
      results: ["Used on real client invoices"]
    }
  },
  {
    number: "03",
    type: "BUSINESS INTELLIGENCE",
    title: "Snowflake Monitoring & Cost Optimisation",
    description: "A monitoring tool for Snowflake administrators: a data model and a 4-page Power BI dashboard that exposed the costliest queries and warehouses, helping cut the Snowflake budget by about 30%.",
    tags: ["Snowflake", "SQL", "Power BI", "DAX", "Stored Procedures"],
    note: "BI4YOU · 2024–2025",
    repo: "https://github.com/Khadijaenn/Khadijaenn-performance-analyzation-in-Snowflake",
    icon: Database,
    details: {
      problem: "Give administrators visibility on usage, performance and cost of their Snowflake environment, and a way to reduce spending.",
      approach: ["SQL views on SNOWFLAKE.ACCOUNT_USAGE and a data model", "4-page Power BI dashboard (DAX) with filters by period, user, warehouse and status, shipped with a reusable .pbit template", "Identified the slowest and costliest queries and warehouses, then optimised them with administrators: query rewrites, warehouse sizing, auto-suspend, clustering and resource monitors", "Managed access and tracked usage for 10 users: roles, permissions, query duration and credits", "Automated monitoring with stored procedures, documented the tool, and built an interface centralising the reports"],
      results: ["Snowflake budget reduced by about 30%"]
    }
  },
  {
    number: "04",
    type: "BI · PREDICTIVE MODELS",
    title: "Engineering Document Delivery Tracking",
    description: "A BI solution consolidating about 5,200 engineering documents into a MySQL data warehouse, with an 8-page Power BI dashboard and predictive models for delivery status and delays.",
    tags: ["MySQL", "Python", "Power BI", "XGBoost", "scikit-learn"],
    note: "Systra Dubai · End-of-studies internship · 2024",
    icon: Workflow,
    details: {
      problem: "Project and department managers needed one reliable view of document deliveries, scattered across several Excel sources.",
      approach: ["Consolidated 3 Excel sources (TIDP, Schedule, EDMS) into a MySQL data warehouse (Kimball model) through an automated Python ETL (pandas, SQLAlchemy)", "8-page Power BI dashboard: average delay, schedule performance index (SPI), progress, and submitted, approved and late documents", "Predictive models following CRISP-DM, deployed behind an authenticated web interface"],
      results: ["Delivery status classification: XGBoost reached 84.7% accuracy vs 79.9% for logistic regression", "Delay prediction: Random Forest reached a MAE of 3.96 days vs 5.43 for linear regression"],
      disclaimer: "End-of-studies internship at Systra Dubai. The code and data are not public."
    }
  },
  {
    number: "05",
    type: "UNSUPERVISED LEARNING",
    title: "Airline Customer Segmentation",
    description: "Segmented an airline's customer base into 6 behavioural and value-based profiles, then proposed a tailored marketing strategy for each to improve retention and loyalty.",
    tags: ["K-Means", "HDBSCAN", "GMM", "Autoencoders", "Streamlit"],
    note: "Group project · 2026",
    repo: "https://github.com/barbara-sousa-franco/Data-Mining-Project",
    demo: "https://data-mining-project-sqywcswdyuxvbewkvh7uvu.streamlit.app/Value_Based_Segmentation",
    icon: Users,
    details: {
      problem: "Understand an airline's customers well enough to target retention and loyalty actions, instead of treating everyone the same.",
      approach: ["Two perspectives on the customer: value-based and behavioural", "Preprocessing: outlier handling (DBSCAN, capping), feature engineering, scaling", "Compared K-Means, Hierarchical, Mean-Shift, HDBSCAN, GMM, SOM and Autoencoders", "Merged the best solutions into final customer segments and profiled them", "Personalised marketing strategy for each segment", "Streamlit dashboard to explore the results"],
      results: ["6 customer segments, from \"Jet Lag Legends\" (loyal, high-value) to \"Ghost Passengers\" (at risk of churn)", "K-Means, SOM and Autoencoders gave the best balance of separation, stability and interpretability"]
    }
  },
  {
    number: "06",
    type: "COMPUTER VISION",
    title: "WikiArt — Painting Classification",
    description: "A deep-learning workflow to classify paintings by artist, from preprocessing and a baseline to transfer learning with DenseNet-121, EfficientNet and Vision Transformer.",
    tags: ["TensorFlow", "DenseNet-121", "EfficientNet", "ViT"],
    note: "Group project · NOVA IMS · 2026",
    repo: "https://github.com/mohammadjalali/novaims_deeplearning_project",
    icon: Eye,
    details: {
      problem: "Recognise the artist behind a painting from its image.",
      approach: ["Preprocessing and a baseline model", "Transfer learning with DenseNet-121, EfficientNet and Vision Transformer (ViT)", "Reusable evaluation utilities (training curves, confusion matrix, classification report) packaged as a Python module"],
      results: []
    }
  },
  {
    number: "07",
    type: "INTERNAL AI TOOL",
    title: "AiSYSTance — Bridge Design Assistant",
    description: "An internal AI tool that recommends solutions to bridge engineers. I worked on the AI algorithm and built the web interface cataloguing past projects, with search and filters.",
    tags: ["Python", "MySQL", "ETL", "HTML / CSS / JS"],
    note: "Systra Dubai · Summer 2023",
    icon: Sparkles,
    details: {
      problem: "Past bridge projects were stored as unstructured files, which made it hard for engineers to reuse earlier solutions.",
      approach: ["ETL pipeline (collection, extraction, cleaning, transformation) loading unstructured data (Excel, PDF, plans) on thousands of bridges into a MySQL database", "Worked on the AI algorithm recommending solutions to engineers", "Built the web interface with search and filters cataloguing past projects"],
      results: [],
      disclaimer: "Internal tool built during a summer internship at Systra Dubai. The code and data are not public."
    }
  },
  {
    number: "08",
    type: "BI · CONSTRUCTION",
    title: "BIM Quality Control Dashboard",
    description: "Evaluated eLODy, a BIM model quality-control solution connected to Autodesk Construction Cloud, and designed a Power BI dashboard on 273,000 BIM objects and 3.26 million checks.",
    tags: ["Power BI", "BIM", "Autodesk Construction Cloud"],
    note: "Systra Dubai · 2024",
    icon: Building2,
    details: {
      problem: "Track the quality and compliance of BIM models and decide which corrective actions to prioritise.",
      approach: ["Evaluated eLODy, a BIM model quality-control solution connected to Autodesk Construction Cloud", "Designed a 3-page Power BI dashboard on 273,000 BIM objects and 3.26 million checks", "Dashboard built to track compliance and prioritise corrective actions"],
      results: [],
      disclaimer: "Work done during an internship at Systra Dubai. The code and data are not public."
    }
  }
];

const experiences = [
  { date: "OCT 2026 — PRESENT", role: "Data Science & AI Intern", company: "Airbus · Lisbon, Portugal · MSc thesis internship (NOVA IMS)",
    bullets: ["Designing a Retrieval-Augmented Generation (RAG) system that returns traceable, source-cited answers from large, heterogeneous aviation maintenance documentation.", "Comparing alternative retrieval strategies using information retrieval metrics, and evaluating generated answers on relevance, faithfulness and usefulness."],
    skills: "Python · LLMs · RAG · NLP" },
  { date: "JUN 2025 — DEC 2025", role: "Data Scientist, AI (Fixed-term contract)", company: "Welyne · Tunisia (remote from Portugal)",
    bullets: ["Designed and deployed an automated invoice extraction system: OCR (PaddleOCR, Tesseract, EasyOCR), then a locally hosted, fine-tuned LLaMA model returning structured JSON with 6 fields (seller, buyer, total amount, currency, addresses, IBAN).", "Added a regex fallback layer and batch processing, with a fully on-premise architecture (no external API) to protect the confidentiality of clients' financial data.", "Built a Flask web application with invoice upload, SQLite / PostgreSQL storage and a manual review and correction interface, used on real client invoices."],
    skills: "Python · LLM fine-tuning · NLP · OCR · Flask" },
  { date: "JUN 2024 — MAY 2025", role: "BI & Data Consultant (Permanent contract)", company: "BI4YOU · Tunisia",
    bullets: ["Designed end to end a Snowflake monitoring tool for administrators: SQL views, a data model and a 4-page Power BI dashboard (DAX), shipped with a reusable .pbit template.", "Cut the Snowflake budget by about 30% by identifying the slowest and costliest queries and warehouses, then optimising them with administrators.", "Managed access and tracked usage for 10 users, automated monitoring with stored procedures, and built an interface centralising Power BI reports and cost and performance analyses."],
    skills: "Snowflake · SQL · Power BI · DAX · Query optimisation · Stored procedures" },
  { date: "FEB 2024 — JUN 2024", role: "Business Intelligence Intern (End-of-studies internship)", company: "Systra Dubai · United Arab Emirates",
    bullets: ["Built a BI solution to track engineering document deliveries: consolidated 3 Excel sources (about 5,200 documents) into a MySQL data warehouse (Kimball model) through an automated Python ETL.", "Delivered an 8-page Power BI dashboard for project and department managers (delays, SPI, progress, late documents).", "Developed predictive models (CRISP-DM): XGBoost classification reached 84.7% accuracy vs 79.9% for logistic regression; Random Forest delay prediction reached a MAE of 3.96 days vs 5.43 for linear regression. Deployed behind an authenticated web interface.", "Evaluated eLODy, a BIM quality-control solution, and designed a Power BI dashboard on 273,000 BIM objects and 3.26 million checks."],
    skills: "Python · MySQL · ETL · Power BI · XGBoost · scikit-learn" },
  { date: "MAY 2023 — AUG 2023", role: "Business Intelligence Intern (Summer internship)", company: "Systra Dubai · United Arab Emirates",
    bullets: ["Built an ETL pipeline loading unstructured data (Excel, PDF, plans) on thousands of bridges into a MySQL database.", "Contributed to AiSYSTance, an internal AI tool recommending solutions to bridge engineers: worked on the AI algorithm and built the web interface (search and filters) cataloguing past projects.", "Built Power BI dashboards (DAX) for the department head showing live bridge project status and team workload."],
    skills: "Python · MySQL · ETL · Power BI · DAX · HTML / CSS / JavaScript" },
  { date: "2023 — 2025", role: "Volunteer Instructor, English & Computer Science", company: "Seif Center · Tunisia", bullets: [] }
];

const skillGroups = [
  { label: "GENERATIVE AI & NLP", items: ["LLM Fine-tuning", "RAG", "Retrieval Evaluation", "OCR", "PaddleOCR", "Tesseract", "EasyOCR"] },
  { label: "MACHINE LEARNING", items: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Deep Learning", "Computer Vision", "Clustering"] },
  { label: "DATA & BI", items: ["Python (pandas, SQLAlchemy)", "SQL", "Snowflake", "MySQL", "PostgreSQL", "ETL", "Dimensional Modeling", "Power BI / DAX"] },
  { label: "DEVELOPMENT & DEPLOYMENT", items: ["Flask", "Streamlit", "Git", "HTML / CSS / JavaScript", "Azure AI"] }
];

const education = [
  { title: "MSc Data Science & Advanced Analytics", place: "NOVA IMS · Universidade NOVA de Lisboa · Major in Data Science", date: "2025 — 2027" },
  { title: "Master's Year 1 in Business Intelligence", place: "ESEN · La Manouba, Tunisia · Evening program", date: "2024 — 2025" },
  { title: "Bachelor in Business Intelligence", place: "ESEN · La Manouba, Tunisia · Graduated “Très Bien” with the jury’s congratulations", date: "2021 — 2024" }
];

const certifications = [
  { title: "Azure AI Fundamentals", issuer: "Microsoft Certified", date: "NOV 2024", links: [["View certificate", "https://www.credly.com/badges/ebb556e7-5b37-490e-aecb-94eda511aff3/linked_in_profile"]] },
  { title: "TOEIC · 900 / 990", issuer: "Amideast Tunisia", date: "JAN 2025", links: [["View certificate", "https://www.linkedin.com/in/khadija-ennaifer/overlay/Certifications/1993648510/treasury/?profileId=ACoAADlUoMMBHmi9RXuG0ZqoUxcyIEcH5nZKjbk"]] },
  { title: "Snowflake Hands-On Essentials", issuer: "Snowflake · 3 workshops: Data Warehousing, Data Application Builders, Collaboration & Cost Estimation", date: "JUL 2024", links: [["Data Warehousing", "https://achieve.snowflake.com/01ac31e3-3f82-43ff-9bc6-47f0af9baa86"], ["Data Apps", "https://achieve.snowflake.com/f2764fc3-bf60-4574-9739-c7683d46873b"], ["Collaboration", "https://achieve.snowflake.com/e72cd4c9-e593-4b36-bb78-0a9f035b02d0"]] },
  { title: "Power Platform Fundamentals", issuer: "Microsoft Certified", date: "DEC 2023", links: [["View certificate", "https://www.credly.com/badges/78bcef87-b92a-47e2-88a5-79da90da8e10/linked_in_profile"]] },
  { title: "Google Data Analytics · 3 courses", issuer: "Google via Coursera · Foundations, Ask Questions, Prepare Data", date: "FEB — MAR 2024", links: [["Foundations", "https://www.coursera.org/account/accomplishments/records/F62QFWSAFDWG"], ["Ask Questions", "https://www.coursera.org/account/accomplishments/records/SW5Q9C5UGMW6"], ["Prepare Data", "https://www.coursera.org/account/accomplishments/records/FB4U3T5NGHFN"]] },
  { title: "Power BI & UML", issuer: "LinkedIn Learning · Power BI dashboards, Power Query, database modelling with UML", date: "2023 — 2024", links: [["Power BI", "https://www.linkedin.com/learning/certificates/ccb801d678702058a59a049d92292b50e9c11cadd71a075fc225fcaed517f609/"], ["Power Query", "https://www.linkedin.com/learning/certificates/956646a73a657dae1f0549988bd0e7ac58cf78a84a9c39743cc507c8f721902c/"], ["UML", "https://www.linkedin.com/learning/certificates/66902ac1844902e59821ef1e3379708e53f291762ab2c73f5ecc3be75abec94f/"]] }
];

const community = [
  { date: "2023 — 2025", title: "Volunteer Instructor", place: "Seif Center · Tunisia", text: "Taught English and computer science as a volunteer instructor." },
  { date: "2024", title: "Crustacean Age Prediction Hackathon", place: "Hackathon", text: "Built a Gradient Boosting model to predict crustacean age." },
  { date: "2023", title: "El Maken Hackathon · Winning team", place: "Hackathon", text: "KNN classification model combined with a BI dashboard." },
  { date: "2017", title: "Mathematics Competition", place: "National team", text: "Represented Tunisia in a mathematics competition." }
];

const recommendations = [
  {
    quote: "Khadija showed remarkable seriousness and great diligence throughout her project. She approached each task with rigour, demonstrating a real mastery of Business Intelligence concepts and an ability to propose innovative solutions to complex problems.",
    name: "Ghaith Manita", title: "Assistant Professor, ESEN Manouba", org: "Supervisor of her final-year project", date: "October 2024", translated: true
  },
  {
    quote: "Her ability to master these sophisticated tools and apply them effectively was particularly impressive. She not only demonstrated a deep understanding of the technical issues, but also proposed creative and relevant solutions.",
    name: "Mohamed Oussama Bribech", title: "Software Engineer, BI4YOU", org: "Snowflake, Power BI and Python project", date: "September 2024", translated: true
  },
  {
    quote: "Ms. Khadija exhibited exceptional proficiency and dedication. [...] She has clearly a sharp mind and very good abilities to communicate, learn quickly and progress in a positive trajectory.",
    name: "Samy Chakroun", title: "Head of Geotechnical & Underground, SYSTRA IBT", org: "Dubai", date: "August 2023", translated: false
  },
  {
    quote: "Khadija integrated perfectly into our teams and always satisfied her supervisors through her seriousness, her commitment and her ability to meet expectations. [...] A person of trust on whom the team could count.",
    name: "Aymen Cheikh Mhamed", title: "Group Chief Development Officer, Pini Group", org: "Formerly Senior Vice President, Systra Dubai", date: "", translated: true
  },
  {
    quote: "She distinguished herself through her academic excellence and her passion for data analysis and Business Intelligence. Her work has always been characterised by meticulous attention to detail and scientific rigour.",
    name: "Dr. Hamida Amdouni", title: "Assistant Professor and Director of Studies, ESEN", org: "University of La Manouba", date: "October 2024", translated: true
  }
];

const languages = [["Arabic", "C2"], ["French", "C2"], ["English", "C1"], ["Portuguese", "A1"]];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  const Icon = project.icon;
  const d = project.details;
  return (
    <motion.div className="modal-backdrop" onClick={onClose} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <motion.div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={(e)=>e.stopPropagation()} initial={{opacity:0,y:24,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:16}}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={18}/></button>
        <div className="project-top"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span><span className="project-icon"><Icon size={19}/></span></div>
        <h3>{project.title}</h3>
        <span className="modal-note">{project.note}</span>
        <h4>The problem</h4><p>{d.problem}</p>
        <h4>What I built</h4>
        <ul>{d.approach.map(a=><li key={a}>{a}</li>)}</ul>
        {d.results.length>0 && <><h4>Results</h4><ul>{d.results.map(r=><li key={r}>{r}</li>)}</ul></>}
        {d.disclaimer && <p className="modal-disclaimer">{d.disclaimer}</p>}
        <div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
        {!d.disclaimer && <div className="modal-actions"><a className="button button-primary" href={project.repo || GITHUB} target="_blank" rel="noreferrer"><Github size={16}/> {project.repo ? "View the code" : "See my GitHub"}</a>{project.demo && <a className="button button-ghost" href={project.demo} target="_blank" rel="noreferrer">Live dashboard <ArrowUpRight size={15}/></a>}</div>}
      </motion.div>
    </motion.div>
  );
}

function ContactActions() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); }
    catch { const t = document.createElement("textarea"); t.value = EMAIL; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    setCopied(true); setTimeout(() => setCopied(false), 2200);
  };
  return (
    <>
      <div className="contact-email">{EMAIL}</div>
      <div className="contact-actions">
        <a className="button button-primary" href={`mailto:${EMAIL}`}>Say hello <ArrowUpRight size={16}/></a>
        <button className="button button-ghost" onClick={copy}>{copied ? <>Copied <Check size={15}/></> : <>Copy email <Copy size={15}/></>}</button>
        <a className="button button-ghost" href={GMAIL} target="_blank" rel="noreferrer">Open in Gmail <ArrowUpRight size={15}/></a>
      </div>
    </>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(null);
  const links = [["About","#about"],["Experience","#experience"],["Projects","#projects"],["Skills","#skills"],["Certifications","#certifications"]];
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="nav wrap">
        <a className="brand" href="#home">KE<span>.</span></a>
        <nav>{links.map(([l,h])=><a key={l} href={h}>{l}</a>)}</nav>
        <a className="nav-contact" href="#contact">LET'S TALK <ArrowUpRight size={14}/></a>
        <button className="menu-toggle" onClick={()=>setMenuOpen(o=>!o)} aria-label="Menu" aria-expanded={menuOpen}>{menuOpen?<X size={20}/>:<Menu size={20}/>}</button>
        {menuOpen && <div className="mobile-menu">{links.map(([l,h])=><a key={l} href={h} onClick={()=>setMenuOpen(false)}>{l}</a>)}<a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a></div>}
      </header>

      <main>
        <section className="hero wrap" id="home">
          <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
            <div className="availability"><span className="pulse" /> AVAILABLE FROM FEBRUARY 2027</div>
            <p className="hero-kicker">HELLO, I'M KHADIJA ENNAIFER</p>
            <h1>Building at the<br/><span>intersection</span> of<br/>data & intelligence<span className="dot">.</span></h1>
            <p className="hero-description">Data Scientist / ML Engineer focused on generative AI and NLP. I build AI systems from data to deployment: RAG over technical documentation, OCR + LLM pipelines, ML models and BI dashboards delivered to real teams.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a>
              <a className="button button-ghost" href="#contact">Get in touch <Mail size={15}/></a>
              <a className="button button-ghost" href={CV_EN} target="_blank" rel="noreferrer">CV · EN <FileText size={15}/></a>
              <a className="button button-ghost" href={CV_FR} target="_blank" rel="noreferrer">CV · FR</a>
              <a className="button button-icon" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
              <a className="button button-icon" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
            </div>
            <div className="hero-meta"><span><MapPin size={14}/> Lisbon, Portugal</span><span className="meta-separator">·</span><span>Arabic · French · English · Portuguese</span></div>
          </motion.div>

          <motion.div className="portrait-wrap" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}}>
            <div className="portrait-frame">
              <img className="portrait-image" src="portrait.jpg" alt="Khadija Ennaifer" />
              <div className="portrait-caption"><span className="caption-mark">✳</span><span>Curious mind.<br/>Human-centered AI.</span></div>
            </div>
            <div className="floating-chip chip-top"><BrainCircuit size={15}/> Applied AI</div>
            <div className="floating-chip chip-bottom"><Code2 size={15}/> Data Science</div>
          </motion.div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
        </section>

        <section className="about section wrap" id="about">
          <SectionHeading eyebrow="01 / A LITTLE ABOUT ME" title={<>Curiosity, meet<br/><span className="muted-title">real-world problems.</span></>} />
          <div className="about-grid">
            <p className="about-lead">I’m interested in building technology that does more than look impressive — it should solve a real problem, support people and make information more accessible.</p>
            <div className="about-body"><p>With a background in Business Intelligence and an MSc in Data Science & Advanced Analytics at NOVA IMS, I have three years of experience building AI solutions across Tunisia, Dubai and Portugal. I’m available from February 2027 for Data Scientist and ML Engineer roles.</p><p>Recently, my focus has shifted toward applied AI: combining retrieval, language models and structured data to make complex knowledge easier to use — especially in demanding operational environments.</p><div className="about-facts"><div><strong>3</strong><span>YEARS OF EXPERIENCE</span></div><div><strong>30%</strong><span>SNOWFLAKE BUDGET CUT</span></div><div><strong>4</strong><span>LANGUAGES SPOKEN</span></div></div></div>
          </div>
        </section>

        <section className="experience section wrap" id="experience">
          <SectionHeading eyebrow="02 / WHERE I'VE BEEN" title="Experience" text="A mix of data, engineering and applied problem-solving." />
          <div className="timeline">{experiences.map((item,i)=><motion.article className="timeline-item" key={item.date} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{delay:i*.05}}><div className="timeline-date">{item.date}</div><div className="timeline-marker"><span/></div><div className="timeline-content"><h3>{item.role}</h3><div className="company">{item.company}</div>{item.bullets.length>0 && <ul>{item.bullets.map(b=><li key={b}>{b}</li>)}</ul>}{item.skills && <div className="tool-chips">{item.skills.split(" · ").map(t=><span key={t}>{t}</span>)}</div>}</div></motion.article>)}</div>
        </section>

        <section className="projects section wrap" id="projects">
          <SectionHeading eyebrow="03 / PROJECTS" title="Projects I've built." text="A selection of projects where I explored, experimented and turned ideas into working solutions." />
          <div className="project-grid">{projects.map((project,i)=>{const Icon=project.icon;return <motion.article className={`project-card ${project.featured?"featured":""}`} key={project.number} role="button" tabIndex={0} onClick={()=>setActive(project)} onKeyDown={(e)=>(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),setActive(project))} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:(i%2)*.08}}><div className="project-top"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span><span className="project-icon"><Icon size={19}/></span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-bottom"><span>{project.note}</span><span className="project-arrow"><ArrowUpRight size={17}/></span></div></motion.article>})}</div>
        </section>

        <section className="education section wrap" id="education">
          <SectionHeading eyebrow="04 / EDUCATION" title="Education." text="Where I studied and what I specialised in." />
          <div className="education-list">{education.map(e=><div className="education-card" key={e.title}><div><h3>{e.title}</h3><p>{e.place}</p></div><span className="education-date">{e.date}</span></div>)}</div>
        </section>

        <section className="skills section wrap" id="skills">
          <SectionHeading eyebrow="05 / SKILLS" title="My skills." text="The technologies I work with, and the languages I speak." />
          <div className="skills-grid">{skillGroups.map(group=><div className="skill-group" key={group.label}><span className="eyebrow">{group.label}</span><div className="skill-list">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
          <div className="extras-grid">
            <div className="skill-group"><span className="eyebrow">LANGUAGES</span><ul className="plain-list">{languages.map(([l,lv])=><li key={l}><span>{l}</span><em>{lv}</em></li>)}</ul></div>
          </div>
        </section>

        <section className="certs section wrap" id="certifications">
          <SectionHeading eyebrow="06 / CERTIFICATIONS" title="Licences & certifications." text="Continuous learning across AI, cloud, data platforms and BI." />
          <div className="certs-grid">{certifications.map(c=><div className="cert-card" key={c.title}><span className="cert-date">{c.date}</span><h3>{c.title}</h3><p>{c.issuer}</p>{c.links.length>0 && <div className="cert-links">{c.links.map(([l,u])=><a key={u} href={u} target="_blank" rel="noreferrer">{l} <ArrowUpRight size={12}/></a>)}</div>}</div>)}</div>
        </section>

        <section className="community section wrap" id="community">
          <SectionHeading eyebrow="07 / BEYOND THE CODE" title="Community & achievements." text="Teaching, competing and building outside of class and work." />
          <div className="certs-grid">{community.map(c=><div className="cert-card" key={c.title}><span className="cert-date">{c.date}</span><h3>{c.title}</h3><p className="cert-place">{c.place}</p><p>{c.text}</p></div>)}</div>
        </section>

        {recommendations.length>0 && <section className="recs section wrap" id="recommendations">
          <SectionHeading eyebrow="08 / WHAT OTHERS SAY" title="Recommendations." text="In the words of people I've worked with." />
          <div className="recs-grid">{recommendations.map(r=><figure className="rec-card" key={r.name}><blockquote>“{r.quote}”</blockquote><figcaption><strong>{r.name}</strong><span>{r.title}{r.org ? ` · ${r.org}` : ""}</span>{r.date && <em>{r.date}</em>}{r.translated && <small>Translated from French</small>}</figcaption></figure>)}</div>
        </section>}

        <section className="contact section wrap" id="contact">
          <span className="eyebrow">{recommendations.length>0 ? "09" : "08"} / WHAT'S NEXT?</span>
          <h2>Have a good problem<br/>to <span>solve?</span></h2>
          <p>I’d love to connect, exchange ideas or explore how data and AI can make a difference.</p>
          <ContactActions />
          <div className="socials"><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="mailto:kennaifer@gmail.com"><Mail size={17}/> Email</a></div>
        </section>
      </main>
      <AnimatePresence>{active && <ProjectModal project={active} onClose={()=>setActive(null)} />}</AnimatePresence>
      <footer className="footer wrap"><a className="brand" href="#home">KE<span>.</span></a><span>Designed & built with curiosity.</span><span>© {new Date().getFullYear()} Khadija Ennaifer</span></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
