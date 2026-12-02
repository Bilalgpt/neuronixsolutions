import Image from "next/image";
import { IconCheck } from "./icons";

type Member = {
  name: string;
  role: string;
  photo: string;
  bio: string;
  highlights: string[];
  education: { degree: string; school: string }[];
  skills: string[];
};

const team: Member[] = [
  {
    name: "Usman Mushtaq",
    role: "Lead AI Engineer & Solution Architect",
    photo: "/team-usman.jpg",
    bio: "Leads AI transformation and solution architecture — turning complex business challenges into scalable, production-grade AI systems.",
    highlights: [
      "10+ years delivering enterprise-scale AI, ML & MLOps",
      "Ex-Deloitte — Analytics Competence Center",
      "Generative AI, RAG & multi-agent systems",
      "Recommendation engines, forecasting & anomaly detection",
    ],
    education: [
      {
        degree: "M.Sc Power Engineering",
        school: "Technische Universität München, Germany",
      },
    ],
    skills: [
      "LangGraph",
      "LangChain",
      "RAG",
      "GPT-4o",
      "Azure AI",
      "MLOps",
      "Recommender Systems",
      "Vector DBs",
    ],
  },
  {
    name: "Siddharth Sharma",
    role: "ML & Scientific Computing Engineer",
    photo: "/team-siddharth.jpg",
    bio: "Machine learning and scientific-computing engineer — neural networks, data-driven modelling, and high-performance computing workflows.",
    highlights: [
      "M.Sc Computer Simulation — 5+ years in Python & C++",
      "Neural networks, TensorFlow & computer vision",
      "Data-driven modelling, calibration & validation",
      "HPC workflows & production ML APIs",
    ],
    education: [
      {
        degree: "M.Sc Computer Simulation in Science",
        school: "University of Wuppertal, Germany",
      },
    ],
    skills: [
      "TensorFlow",
      "scikit-learn",
      "Python",
      "OpenCV",
      "C++",
      "MATLAB",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    name: "Syuleyman Ahmedov",
    role: "Fullstack Software Developer",
    photo: "/team-suleyman.png",
    bio: "Fullstack web developer across React, C# and Java — building modern web applications, automation workflows, and LLM-powered tools.",
    highlights: [
      "Fullstack web development — React, C# & Java",
      "Spring Boot & .NET backends with CI/CD",
      "LLM integration, RAG & offline AI assistants",
      "Automation & RPA with Power Automate & UiPath",
    ],
    education: [
      {
        degree: "B.Sc Computer Engineering (Software Engineering)",
        school: "Universität Duisburg–Essen, Germany",
      },
    ],
    skills: [
      "React",
      "Next.js",
      "C# / .NET",
      "Java",
      "Spring Boot",
      "TypeScript",
      "Docker",
      "Azure",
    ],
  },
  {
    name: "Binish Batool, PhD",
    role: "AI & Medical Imaging Scientist",
    photo: "/team-binish.jpg",
    bio: "PhD physicist building machine learning and image-reconstruction methods for medical imaging and computer vision.",
    highlights: [
      "PhD physicist — 5+ years in data science & medical imaging",
      "Ex-DKFZ & CERN (ATLAS Experiment)",
      "Deep learning for CT & SPECT reconstruction",
      "Model validation, uncertainty & interpretability (SHAP)",
    ],
    education: [
      {
        degree: "Dr. rer. nat., Experimental Particle Physics",
        school: "Universität Siegen, Germany",
      },
    ],
    skills: [
      "PyTorch",
      "Computer Vision",
      "Medical Imaging",
      "scikit-learn",
      "XGBoost",
      "SHAP",
      "C++",
      "Python",
    ],
  },
  {
    name: "Rana Umair Farooq",
    role: "Senior Android Developer",
    photo: "/team-umair.png",
    bio: "Results-driven Android developer building and shipping innovative, high-quality mobile applications for clients across industries.",
    highlights: [
      "5+ years building production Android apps",
      "Senior Android Developer — ArhamSoft (UK client)",
      "Kotlin, Java & modern Android architecture (MVVM)",
      "Payment gateway integration — Stripe & Braintree",
    ],
    education: [
      {
        degree: "MBA",
        school: "University of Central Punjab, Pakistan",
      },
    ],
    skills: [
      "Kotlin",
      "Java",
      "Android SDK",
      "Jetpack",
      "MVVM",
      "Firebase",
      "REST APIs",
      "SQLite",
    ],
  },
  {
    name: "M. Umer Hashmi",
    role: "Full-Stack Software Engineer",
    photo: "/team-umer.jpg",
    bio: "Full-stack engineer building MERN web applications with AI-integrated features — from OpenAI-powered platforms to IoT systems and interactive games.",
    highlights: [
      "Full-stack MERN development — React, Node.js, Express & MongoDB",
      "AI-integrated apps using the OpenAI API — chatbots & review analysis",
      "IoT & embedded systems with Arduino and C++",
      "Game development in Unity with C#",
    ],
    education: [
      {
        degree: "B.Sc Computer Science",
        school: "University of Central Punjab, Lahore, Pakistan",
      },
    ],
    skills: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript",
      "Python",
      "OpenAI API",
      "C++",
    ],
  },
];

export default function Team() {
  return (
    <section id="team">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Our Team</span>
          <h2>
            The engineers behind{" "}
            <span className="gradient-text">Neuronix</span>
          </h2>
          <p>
            A senior team with deep, hands-on expertise across AI, machine
            learning, and production engineering.
          </p>
        </div>

        <div className="team-grid">
          {team.map((m) => (
            <article key={m.name} className="team-card">
              <div className="team-photo-wrap">
                <Image
                  src={m.photo}
                  alt={`${m.name}, ${m.role} at Neuronix Solutions`}
                  width={360}
                  height={360}
                  className="team-photo"
                />
              </div>
              <div className="team-body">
                <div className="team-name">{m.name}</div>
                <div className="team-role">{m.role}</div>
                <p className="team-bio">{m.bio}</p>
                <ul className="team-points">
                  {m.highlights.map((h) => (
                    <li key={h}>
                      <span className="check">
                        <IconCheck size={13} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="team-edu">
                  <span className="team-edu-label">Education</span>
                  {m.education.map((e) => (
                    <div key={e.degree} className="team-edu-item">
                      <span className="team-edu-degree">{e.degree}</span>
                      <span className="team-edu-school">{e.school}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
