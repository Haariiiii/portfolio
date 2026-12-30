// Centralized Portfolio Data for Harigovind P
// Edit content, links, metrics, and certifications easily from this single file.

export const personalInfo = {
  name: "Harigovind P",
  title: "Data Science & Machine Learning",
  headline: "Computer Science & Engineering Graduate",
  bio: "Computer Science & Engineering graduate building practical AI/ML systems across Computer Vision (YOLO11), RAG/Generative AI, and data analytics.",
  location: "Kasaragod, Kerala, India",
  email: "harigovindp004@gmail.com",
  social: {
    github: "https://github.com/Haariiiii",
    linkedin: "https://www.linkedin.com/in/harigovindp2004/",
    emailLink: "mailto:harigovindp004@gmail.com"
  },
  resumePath: "/resume.pdf", // Place your updated resume.pdf in the public/ folder
  profileImage: "/profile.png", // Profile image path in public folder
  formspreeEndpoint: "https://formsubmit.co/ajax/harigovindp004@gmail.com" // Direct email delivery to harigovindp004@gmail.com
};

export const skillCategories = [
  {
    name: "Programming & Tools",
    icon: "Code2",
    skills: ["Python", "C", "SQL", "Git", "GitHub", "Linux"]
  },
  {
    name: "Data Science & BI",
    icon: "BarChart3",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn", "SMOTE", "Power BI"]
  },
  {
    name: "ML, Vision & Gen AI",
    icon: "BrainCircuit",
    skills: ["PyTorch", "TensorFlow", "YOLO11", "OpenCV", "RAG", "NLP", "Groq API", "Streamlit", "PyMuPDF"]
  }
];

export const projectsData = [
  {
    id: "pothole-lane-detection",
    title: "Road Pothole Detection & Smart Lane Analysis",
    category: "Computer Vision",
    date: "April 2026",
    featured: true,
    tagline: "Vision-based intelligent road safety assistant combining real-time pothole detection with lane departure warning.",
    description: "An AI-based road safety system trained on a combined dataset of 8,007 images using YOLO11s for pothole detection alongside custom OpenCV lane analysis (bird's-eye perspective transformation, HLS thresholding, sliding-window polynomial fitting). Delivered through a Flask backend with Server-Sent Events (SSE) live streaming to a responsive web dashboard.",
    technologies: ["Python", "YOLO11", "PyTorch", "OpenCV", "Flask", "Computer Vision"],
    highlights: [
      "Trained YOLO11s pothole detection model on a combined dataset of 8,007 images achieving 88.10% mAP@0.50 and 82.94% F1-score",
      "Implemented image preprocessing, data augmentation, confidence filtering, and false-positive rejection",
      "Lane detection and departure analysis using bird's-eye perspective transformation, HLS color thresholding, and sliding-window fitting",
      "Real-time video processing pipeline designed for dashcam & smartphone camera feeds",
      "Flask backend serving SSE streaming directly to an interactive web dashboard UI"
    ],
    results: [
      { label: "Dataset Size", value: "8,007 Images" },
      { label: "Precision", value: "84.22%" },
      { label: "Recall", value: "81.70%" },
      { label: "F1 Score", value: "82.94%" },
      { label: "mAP@0.50", value: "88.10%" },
      { label: "mAP@0.50-0.95", value: "58.62%" },
      { label: "Inference Time", value: "43.67 ms" },
      { label: "Frame Rate", value: "~22.9 FPS (GPU)" }
    ],
    spotlightMetrics: [
      { label: "Precision", value: "84.22%", accent: false },
      { label: "Recall", value: "81.70%", accent: false },
      { label: "mAP@0.50", value: "88.10%", accent: false },
      { label: "Inference", value: "~22.9 FPS", accent: true }
    ],
    architecturePanel: {
      title: "YOLO11 Detection Engine",
      status: "22.9 FPS",
      rows: [
        { label: "Object Model:", value: "YOLO11s (8,007 imgs)" },
        { label: "Lane Detection:", value: "HLS + Bird's-Eye" },
        { label: "Streaming:", value: "Flask SSE Endpoint" }
      ],
      footerLeft: "F1 Score: 82.94%",
      footerRight: "mAP@0.50: 88.10%"
    },
    githubUrl: "https://github.com/Haariiiii/Road-Pothole-Detection-And-Smart-Lane-Analysis",
    liveUrl: "https://road-pothole-detection-and-smart-la.vercel.app"
  },
  {
    id: "govconnect-ai",
    title: "GovConnect AI – RAG-Based Government Scheme Discovery",
    category: "Generative AI & RAG",
    date: "Nov 2026",
    featured: true,
    isNew: true,
    tagline: "AI-powered RAG assistant helping users discover Central and Kerala Government schemes through natural-language queries.",
    description: "An intelligent Retrieval-Augmented Generation (RAG) application built with Streamlit that enables citizens to discover and understand Central and Kerala Government schemes in plain language. Combines PyMuPDF text extraction, document chunking, and TF-IDF cosine-similarity retrieval with Groq API generation to deliver grounded answers on benefits, eligibility criteria, required documents, and application procedures with source references.",
    technologies: ["Python", "Streamlit", "Groq API", "Scikit-learn", "PyMuPDF", "RAG"],
    highlights: [
      "Built an end-to-end RAG application for discovering Central and Kerala Government schemes via natural-language queries",
      "Implemented PDF text extraction (PyMuPDF), data preprocessing, and document chunking across 599+ scheme records (9,771 chunks)",
      "Engineered TF-IDF vectorization (unigrams & bigrams, sublinear TF) with cosine similarity retrieval to surface relevant context",
      "Integrated Groq API to generate grounded, context-aware answers with source references and official links",
      "Covers scheme benefits, eligibility criteria, required documents, and step-by-step application procedures in a Streamlit UI"
    ],
    results: [
      { label: "Indexed Chunks", value: "9,771" },
      { label: "Scheme Records", value: "599+" },
      { label: "Retrieval", value: "TF-IDF + Cosine" },
      { label: "LLM Engine", value: "Groq API" },
      { label: "PDF Extraction", value: "PyMuPDF" },
      { label: "Frontend", value: "Streamlit App" }
    ],
    spotlightMetrics: [
      { label: "Chunks", value: "9,771", accent: false },
      { label: "Schemes", value: "599+", accent: false },
      { label: "Retrieval", value: "TF-IDF", accent: false },
      { label: "LLM", value: "Groq API", accent: true }
    ],
    architecturePanel: {
      title: "RAG Retrieval Pipeline",
      status: "599+ Schemes",
      rows: [
        { label: "Ingestion:", value: "PyMuPDF + Chunking" },
        { label: "Retrieval:", value: "TF-IDF + Cosine Sim." },
        { label: "Generation:", value: "Groq API" }
      ],
      footerLeft: "Chunks: 9,771",
      footerRight: "Grounded w/ Citations"
    },
    githubUrl: "https://github.com/Haariiiii/GovConnect-AI",
    liveUrl: null
  },
  {
    id: "bank-loan-project",
    title: "Bank Loan Approval & Risk Assessment System",
    category: "Data Science & ML",
    featured: false,
    tagline: "Machine learning web application evaluating bank loan applicant eligibility and risk assessment.",
    description: "An intelligent Machine Learning web application designed to evaluate loan applications, credit histories, applicant income, and risk factors to predict loan approval status instantly. Provides automated risk decision support through a clean interactive dashboard.",
    technologies: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "React", "Vercel"],
    highlights: [
      "Trained predictive machine learning models for applicant risk classification and loan eligibility scoring",
      "Evaluates key applicant attributes: income, credit score, loan amount, and debt-to-income metrics",
      "Deploys real-time risk predictions with a responsive web dashboard hosted on Vercel",
      "Automated feature engineering, missing data imputation, and model validation pipeline"
    ],
    results: [
      { label: "Live App", value: "Active Web Dashboard" },
      { label: "Model", value: "Loan Risk Classification" },
      { label: "Platform", value: "Vercel Hosted" }
    ],
    githubUrl: "https://github.com/Haariiiii",
    liveUrl: "https://bank-loan-project.vercel.app/"
  },
  {
    id: "indian-job-salary-prediction",
    title: "Indian Job Salary Prediction",
    category: "Data Science & ML",
    featured: false,
    tagline: "Machine learning regression project predicting job salaries using real-world Indian job-market data.",
    description: "A machine learning pipeline that predicts software and industry job salaries based on Indian job market attributes. Encompasses automated data cleaning, missing-value handling, frequency encoding for high-cardinality categorical features, EDA visual analyses, and multi-model regression comparison.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    highlights: [
      "Comprehensive data preprocessing & missing value imputation pipeline",
      "Feature engineering & frequency encoding for job locations, skills, and roles",
      "Exploratory Data Analysis (EDA) identifying key salary determinants in the Indian tech market",
      "Model benchmark comparing Random Forest Regressor, Linear Models, and Decision Trees",
      "Optimized regression performance evaluating RMSE and R² metrics"
    ],
    results: [
      { label: "Data Pipeline", value: "Automated Cleaning & Encoding" },
      { label: "Top Model", value: "Random Forest Regressor" },
      { label: "Evaluation", value: "R² & RMSE Benchmark" }
    ],
    githubUrl: "https://github.com/Haariiiii/indian-job-salary-prediction",
    liveUrl: null
  },
  {
    id: "sales-performance-analysis",
    title: "Multi-Year Sales Performance & Profitability Analysis",
    category: "Data Analytics & BI",
    featured: false,
    tagline: "Interactive Power BI dashboard analyzing multi-year sales performance and profitability using AdventureWorks data.",
    description: "An enterprise business intelligence dashboard built to analyze multi-year revenue, volume, and profit margins. Models data using a Star Schema architectural framework, utilizes complex DAX formulas for Year-over-Year (YoY) time intelligence calculations, and presents dynamic visual reports for executive decision-making.",
    technologies: ["Power BI", "DAX", "SQL", "Data Analysis"],
    highlights: [
      "Designed Star Schema dimensional data models separating facts and dimensions",
      "Authored custom DAX calculations for YoY growth, profit margins, and rolling metrics",
      "Built dynamic Power BI interactive reports with drill-through slicers and executive KPI cards",
      "Data extraction, cleaning, and transformation using SQL and Power Query",
      "In-depth profitability analysis across product lines and geographic territories"
    ],
    results: [
      { label: "Schema", value: "Star Schema Dimensional Model" },
      { label: "Analytics", value: "YoY & Profit Margin DAX Measures" },
      { label: "Tool", value: "Power BI Interactive Dashboard" }
    ],
    githubUrl: "https://github.com/Haariiiii/sales-profitability-analysis",
    liveUrl: null
  }
];

export const educationData = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "LBS College of Engineering (KTU)",
    location: "Kasaragod, Kerala",
    period: "2022 – May 2026",
    status: "Completed",
    grade: "CGPA: 8.4 / 10",
    featured: true,
    icon: "GraduationCap",
    details: "Coursework in AI, Machine Learning, Data Structures & Algorithms, OOP, DBMS, OS, and Computer Networks."
  },
  {
    degree: "Advanced Program in Data Science (7-Month Intensive)",
    institution: "Illinois Tech, NSDC & Entri Elevate",
    location: "Kerala, India",
    period: "2025 – Dec 2026",
    status: "Completed",
    grade: "7-Month Intensive",
    featured: true,
    icon: "Award",
    details: "Intensive daily training covering Machine Learning, Deep Learning, Data Analysis, NLP, and Generative AI."
  },
  {
    degree: "Higher Secondary Education (HSE)",
    institution: "GHSS Bandadka",
    location: "Kasaragod, Kerala",
    period: "2020 – 2022",
    status: "Completed",
    grade: "Science Stream",
    featured: false,
    details: "Physics, Chemistry, Mathematics, and Computer Science."
  }
];

export const certificationsData = [
  {
    title: "Python Django Full Stack",
    issuer: "Linnk Academy India & ASAP Kerala",
    year: "Feb 2026",
    credential: "Reg: 2025/PYTH/145",
    verificationUrl: null
  },
  {
    title: "Power BI Course Certification",
    issuer: "Entri Elevate",
    year: "July 2026",
    credential: "ID: VWZWIRV-IHSAF",
    verificationUrl: null
  },
  {
    title: "NPTEL Online Certification",
    issuer: "NPTEL (IIT / MoE)",
    year: "2024",
    credential: "National Credential",
    verificationUrl: null
  },
  {
    title: "Python for Data Science",
    issuer: "IBM",
    year: "Apr 2023",
    credential: "IBM Credential",
    verificationUrl: null
  }
];
