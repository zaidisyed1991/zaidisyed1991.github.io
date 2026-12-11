// ============================================================
//  ALL HOMEPAGE CONTENT LIVES HERE. Edit this file to update the site.
//  A section whose list is empty is hidden automatically.
//  The two research pages are separate files in research/.
// ============================================================

const SITE = {
  profile: {
    name: "Syed Zaidi",
    headline: "Computer Science Researcher & Engineer",
    tagline: "Researching how intelligent agents learn, communicate, and coordinate.",
    photo: "images/profile.jpg",
    location: "San Diego, California",
    email: "szaidi@umd.edu",
    cv: "Syed_Zaidi_CV.pdf",
    links: {
      GitHub: "https://github.com/zaidisyed1991",
      LinkedIn: "https://www.linkedin.com/in/syed-zaidi-62bb80120/",
      "Google Scholar": "https://scholar.google.com/citations?user=eaznu_QAAAAJ&hl=en",
    },
  },

  bio: [
    "I am a computer science researcher interested in multi-agent reinforcement learning, inter-agent communication, and intelligent coordination. My work explores how agents learn effective representations and communicate under partial observability, with broader interests in foundation models, continual learning, and adaptive multi-agent systems.",
    "Alongside my research, I bring industry experience building and deploying software across different stages of product development. At Google, I contributed to AI-driven search optimization and Google Cloud products. As the first engineer at WiseCities, I helped take a social platform designed for older adults from prototype to launch, developing core application features, backend services, and accessible user experiences. These experiences have shaped my approach to engineering: combining technical problem-solving with an emphasis on building reliable, practical systems that address real-world needs.",
  ],

  research: [
    {
      title: "TACTIC",
      subtitle: "Task-Agnostic Contrastive pre-Training for Inter-Agent Communication",
      status: "Published · AAMAS 2025",
      wip: false,
      logo: "images/aamas-2025-logo.png",
      logoAlt: "AAMAS 2025, Detroit",
      summary: "Contrastive pre-training of a communication mechanism so that agents can “see” beyond their sight range through messages, and keep coordinating when the sight range at test time differs from training. Third author; sole undergraduate researcher; experimental pipeline, baselines, and evaluation.",
      page: "research/tactic.html",
    },
    {
      title: "SMART-MASIA",
      subtitle: "Causal and Relational Coordination in Multi-Agent Reinforcement Learning",
      status: "Honors thesis · preprint",
      wip: true,
      summary: "Self-supervised, per-agent causal encoders combined with permutation-invariant team communication, evaluated against matched baselines with a candid account of which design claims the measurements support — including the negative results.",
      page: "research/smart-masia.html",
    },
  ],

  publications: [
    {
      title: "TACTIC: Task-Agnostic Contrastive pre-Training for Inter-Agent Communication",
      authors: "Peihong Yu, Manav Mishra, **Syed Zaidi**, Pratap Tokekar",
      venue: "Proceedings of the 24th International Conference on Autonomous Agents and Multiagent Systems (AAMAS 2025). IFAAMAS.",
      year: 2025,
      note: "Third author.",
      links: [
        ["arXiv", "https://arxiv.org/abs/2501.02174"],
        ["PDF", "https://arxiv.org/pdf/2501.02174"],
        ["Project page", "research/tactic.html"],
      ],
    },
    {
      title: "SMART-MASIA: Causal and Relational Coordination in Multi-Agent Reinforcement Learning",
      authors: "**Syed Zaidi** (advisor: Pratap Tokekar)",
      venue: "Undergraduate Computer Science Honors Thesis, University of Maryland, College Park. Preprint; not peer reviewed.",
      year: 2026,
      note: "",
      links: [
        ["Thesis PDF", "SMART-MASIA.pdf"],
        ["Project page", "research/smart-masia.html"],
      ],
    },
  ],

  experience: [
    {
      role: "AI Engineer",
      org: "Leidos",
      logo: "images/logos/leidos.svg",
      logoDark: "images/logos/leidos-dark.svg",
      place: "San Diego, CA",
      period: "Jan 2026 – Present",
      bullets: [
        "Built Python AI services that integrate large language models into internal engineering workflows, automating code generation, documentation, and test creation.",
        "Built an end-to-end retrieval-augmented generation (RAG) pipeline with vector embeddings and semantic search over 15,000+ technical documents, with ingestion, chunking, and vectorization pipelines.",
        "Implemented FastAPI REST APIs and LLM-powered microservices using asynchronous processing; built prompt-engineering and automated evaluation pipelines to measure and improve LLM task accuracy.",
        "Containerized AI applications with Docker and integrated Git-based CI/CD for automated testing and deployment.",
      ],
      tags: ["Python", "LLMs", "RAG", "FastAPI", "Vector databases", "Docker", "CI/CD", "AI agents", "Weights & Biases"],
    },
    {
      role: "Research Assistant",
      org: "Robotics Algorithms & Autonomous Systems (RAAS) Lab, University of Maryland",
      logo: "images/logos/umd-seal.png",
      place: "College Park, MD",
      period: "Jan 2024 – Dec 2026",
      bullets: [
        "Co-authored TACTIC (AAMAS 2025) on inter-agent communication in multi-agent reinforcement learning.",
        "Set up SMACv2 and the QMIX-based training and evaluation pipeline, reproduced baselines, and ran experiments for TACTIC.",
        "Designed distributed PyTorch training pipelines supporting more than 5,000 experiment runs, with automated hyperparameter sweeps in Weights & Biases.",
        "Advised by Prof. Pratap Tokekar for the SMART-MASIA honors thesis.",
      ],
      tags: ["Python", "PyTorch", "MARL", "PPO", "DQN", "Weights & Biases"],
    },
    {
      role: "Software Engineer (first engineer hired)",
      org: "WiseCities",
      logo: "images/logos/wisecities.png",
      place: "Washington, DC",
      period: "Mar 2022 – Sep 2023",
      bullets: [
        "As the first engineer, built and launched core client-facing features of a social platform for older adults, taking the product from prototype to live deployment.",
        "Built real-time notifications and interactive features, and led design and implementation of a caregiver feature that lets family members help with onboarding and daily use.",
        "Designed accessible interfaces in Figma (large targets, simplified flows, screen-reader support); ran usability sessions with non-technical users and produced tutorials that helped 1,000+ seniors use the platform independently.",
        "Architected REST APIs and microservices on AWS and Azure; improved CI/CD with Jenkins, Docker, and Kubernetes.",
        "Started a mentorship initiative for five junior developers.",
      ],
      tags: ["JavaScript (ES6+)", "Java", "AWS", "Azure", "Docker", "Kubernetes", "Jenkins", "Figma", "Firebase", "Agile"],
    },
    {
      role: "Software Engineer Intern",
      org: "Google",
      logo: "images/logos/google.png",
      place: "Mountain View, CA",
      period: "May 2021 – Aug 2021",
      bullets: [
        "Owned an AI-driven search-optimization project that increased platform scalability by 20%.",
        "Designed and implemented interfaces for a Google Cloud product and refactored legacy code across three device platforms to improve load times.",
        "Expanded regression-test coverage by 30% across three device platforms.",
      ],
      tags: ["Java", "JavaScript", "Python", "React", "Google Cloud Platform", "REST APIs"],
    },
  ],

  teaching: [
    {
      role: "Teaching Assistant",
      org: "Department of Computer Science, University of Maryland",
      logo: "images/logos/umd-seal.png",
      period: "Aug 2021 – Dec 2023",
      bullets: [
        "Selected by CS faculty to assist across five undergraduate courses, from introductory to advanced.",
        "Supported more than 500 students per semester beyond lectures and office hours; wrote study guides and recorded step-by-step video tutorials.",
        "Led class sessions of up to 100 students in professors’ absences and ran four supplemental exam-review sessions per semester (a reported 15% increase in average exam scores).",
      ],
    },
  ],

  education: [
    {
      degree: "B.S. in Computer Science, University of Maryland, College Park",
      school: "College of Computer, Mathematical, and Natural Sciences",
      banner: "images/logos/umd-cs.png",
      bannerAlt: "University of Maryland Department of Computer Science",
      period: "December 2026",
      bullets: [
        "Computer Science Honors · Dean’s List, Fall 2020 – Spring 2023 (six semesters)",
        "Minors: Creative Writing; Innovation and Entrepreneurship; ACES Minor in Cybersecurity (Honors)",
        "GPA 3.505 / 4.00 overall; 3.547 / 4.00 in the Computer Science major",
        "Honors thesis: SMART-MASIA (see Research)",
      ],
    },
  ],

  leadership: [
    {
      role: "CS Department Council — Undergraduate Member",
      org: "University of Maryland",
      logo: "images/logos/umd-seal.png",
      period: "Aug 2023 – Aug 2024",
      bullets: ["Elected undergraduate representative and advisory member to the CS Department Chair, Prof. Matthias Zwicker; brought student perspectives to departmental matters. The council met once per semester."],
    },
    {
      role: "CS Department Education Committee — Undergraduate Member",
      org: "University of Maryland",
      logo: "images/logos/umd-seal.png",
      period: "Aug 2020 – Aug 2022",
      bullets: ["Elected by undergraduates to a committee led by CS Program Director Prof. David Mount, with faculty, advisors, staff, and students; contributed to discussions on program updates and development. The committee met twice per semester."],
    },
    {
      role: "I4C Student Advisory Board",
      org: "",
      logo: "images/logos/umd-seal.png",
      period: "Jan 2019 – May 2020",
      bullets: ["Helped organize computer science talks for underrepresented students."],
    },
  ],

  skills: {
    "Programming": "Python, Java, JavaScript, C, Ruby, Rust",
    "Machine learning": "PyTorch, TensorFlow, Keras, scikit-learn, CNNs, LSTMs, GANs, NLP",
    "Reinforcement learning / MARL": "Q-learning, policy-gradient methods, DQN, PPO, QMIX",
    "LLM engineering": "RAG, prompt engineering, embeddings, vector databases, FastAPI",
    "Computer vision / data": "OpenCV, object detection, image processing, Pandas, NumPy, Matplotlib",
    "Frameworks / databases": "Django, Spring, Rails, React, PostgreSQL, MySQL",
    "Testing": "JUnit, pytest, RSpec, Jest, Selenium, Playwright, Appium",
    "Systems": "Linux, macOS, Windows, Docker, Git",
  },

  credentials: [
    "CompTIA Security+ (SY0-701), July 2024",
    "IEEE Student Member",
  ],
};
