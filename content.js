// ============================================================
// Everything on the site comes from this file.
// Edit it to update your bio, news, papers, projects and CV.
// Text fields accept simple HTML (<a>, <strong>, <em>).
// ============================================================
const CONTENT = {
  profile: {
    name: "Sabbir Ahmed",
    title: "M.Sc. student · ML researcher",
    affiliation: "Jashore University of Science and Technology",
    location: "Jashore, Bangladesh",
    email: "sabbir.ahmed.cse19.just@gmail.com",
    photo: "assets/dp.jpg",
    cv: "assets/Sabbir_Ahmed_Academic_CV.pdf",
    links: [
      { label: "Email", url: "mailto:sabbir.ahmed.cse19.just@gmail.com", icon: "email" },
      { label: "CV", url: "assets/Sabbir_Ahmed_Academic_CV.pdf", icon: "cv" },
      { label: "GitHub", url: "https://github.com/Sabbbir", icon: "github" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/sabbbir-ahmed1925/", icon: "linkedin" },
      { label: "Kaggle", url: "https://www.kaggle.com/sabbbirr", icon: "kaggle" },
      { label: "Hugging Face", url: "https://huggingface.co/sabbbbir", icon: "huggingface" }
      // Add Google Scholar once you have a profile:
      // { label: "Google Scholar", url: "https://scholar.google.com/citations?user=XXXX", icon: "scholar" },
    ]
  },

  // Short bio on the homepage. Two or three short paragraphs is plenty.
  bio: [
    "I'm an M.Sc. student in Computer Science and Engineering at <a href=\"https://just.edu.bd/\">Jashore University of Science and Technology</a>, where I also teach machine learning labs.",
    "I study how models learn from data. At the <strong>Visual Machine Intelligence Lab</strong> with Dr. A F M Shahab Uddin, I work on image mixing augmentation and generalization. With <strong>Dr. Nur Ahmed</strong> (MIT / University of Arkansas) at the Bangladesh Computational Social Science Lab, I fine-tune and run large language models to study institutional discourse at scale. My master's thesis is on robust fine-tuning and alignment of LLMs."
  ],

  // Shown as a highlighted line under the bio. Set to "" to hide.
  announcement: "I'm looking for <strong>PhD positions</strong> in computer vision and multimodal learning. If you think we'd be a good fit, <a href=\"mailto:sabbir.ahmed.cse19.just@gmail.com\">I'd love to hear from you</a>.",

  interests: [
    "Computer vision",
    "Vision-language models",
    "Multimodal learning",
    "Data augmentation and generalization",
    "Fine-tuning and alignment of LLMs"
  ],

  // Newest first. Keep each item to one line.
  news: [
    { date: "2025", text: "Awarded the <strong>Asian Development Bank Scholarship</strong> for graduate studies." },
    { date: "2025", text: "Finished my B.Sc. in CSE at JUST and started the M.Sc. program." },
    { date: "Feb 2025", text: "Network operations internship at BdREN." },
    { date: "Oct 2024", text: "Started as a teaching assistant for ML, Data Structures and IoT labs at JUST." },
    { date: "Jul 2024", text: "Joined the Bangladesh Computational Social Science Lab as a research assistant." },
    { date: "2023", text: "Joined the Visual Machine Intelligence Lab at JUST." },
    { date: "2023", text: "Team Entergalactic reached the second round of the <strong>NASA Space Apps Challenge</strong>." },
    { date: "Aug 2022", text: "Attended the Erasmus+ MELBU Summer School at the University of Leipzig." }
  ],

  // Papers and preprints. "me" is bolded automatically in the author list.
  // links: add { label: "arXiv", url: "..." }, { label: "code", url: "..." } as they appear.
  papers: [
    {
      title: "Revisiting Image Mixing Augmentations: Inter- and Intra-Class Dynamics",
      authors: "Sabbir Ahmed, A F M Shahab Uddin",
      venue: "Working paper",
      summary: "How does the choice of what to mix change what a model learns? 273 experiments across CutMix, SaliencyMix, MixUp and PuzzleMix on CIFAR and ImageNet.",
      tag: "Vision",
      links: []
    },
    {
      title: "Institutional DEI Discourse in US Higher Education Amid Political Backlash",
      authors: "Nur Ahmed, Sabbir Ahmed",
      venue: "Working paper",
      summary: "LLM-based classification of 700K tweets from 500 U.S. universities within a 9M-tweet corpus, using fine-tuned BERTweet and Qwen models.",
      tag: "Language",
      links: []
    }
  ],
  me: "Sabbir Ahmed",

  theses: [
    {
      title: "Robust Fine-Tuning and Alignment of Large Language Models",
      kind: "M.Sc. thesis · ongoing",
      summary: "Methods for fine-tuning and aligning LLMs that stay reliable under distribution shift."
    },
    {
      title: "Guided Unsupervised Segmentation via Cross-Model Prompting",
      kind: "B.Sc. thesis · 2025",
      summary: "A zero-shot medical segmentation pipeline that uses OneFormer misclassifications as visual prompts for SegGPT to find tumors in BraTS MRI scans."
    }
  ],

  // Research positions (Research page + CV).
  research: [
    {
      role: "Research Assistant",
      org: "Bangladesh Computational Social Science Lab",
      location: "Remote",
      date: "Jul 2024 – Present",
      points: [
        "PI: Dr. Nur Ahmed (Digital Fellow, MIT; Assistant Professor, University of Arkansas).",
        "Built an LLM-based framework to study DEI discourse across 500 U.S. universities, classifying 700,000 tweets within a 9-million-tweet corpus.",
        "Fine-tuned and evaluated BERTweet and Qwen models (4B to 27B), including Qwen3.6-27B trained on 4,500 examples with generated reasoning traces.",
        "Engineered distributed 27B inference with adaptive batching and fault-tolerant worker coordination."
      ]
    },
    {
      role: "Research Assistant",
      org: "Visual Machine Intelligence Lab, JUST",
      location: "Jashore, Bangladesh",
      date: "2023 – Present",
      points: [
        "PI: Dr. A F M Shahab Uddin, Assistant Professor, JUST.",
        "Benchmarked image mixing augmentation across 273 experiments on CIFAR/ImageNet and several architectures.",
        "Designed CutMix, SaliencyMix, MixUp and PuzzleMix variants to compare intra-class and inter-class mixing.",
        "Analyzed feature representations to characterize how synthetic mixing affects generalization."
      ]
    }
  ],

  projects: [
    {
      title: "Bengali license plate recognition",
      date: "2024",
      tools: "YOLOv8 · PyTorch · Django · OpenCV",
      description: "End-to-end detection pipeline, from an annotated multi-format dataset to a LiDAR-triggered Raspberry Pi 4 deployment. 96.2% accuracy on the project dataset.",
      links: [{ label: "code", url: "https://github.com/Sabbbir/image-segmentation" }]
    },
    {
      title: "Aquaculture water-quality monitoring",
      date: "2023 – 2024",
      tools: "ESP32 · sensor arrays · dashboards",
      description: "A 36-sensor ESP32 array tracking six water parameters for saltwater-shrimp research, with a live dashboard and NVR video. A collaboration between JUST, Khulna University and the Ministry of Fisheries and Livestock.",
      links: []
    },
    {
      title: "Mars exploration in 3D (NASA Space Apps)",
      date: "2023",
      tools: "Three.js · Python",
      description: "Led Team Entergalactic to build an interactive 3D Mars app that pulls rover imagery, helicopter telemetry and weather from nine NASA APIs. Reached the second round.",
      links: [{ label: "code", url: "https://github.com/Sabbbir/nasa-space-apps" }]
    },
    {
      title: "Document-grounded chatbot",
      date: "2024",
      tools: "Ollama (Llama 3 8B) · Streamlit",
      description: "A local chatbot that answers questions from a source PDF using an open-source LLM.",
      links: [{ label: "code", url: "https://github.com/Sabbbir/ai-chatbot" }]
    }
  ],

  education: [
    {
      degree: "M.Sc. in Computer Science and Engineering",
      org: "Jashore University of Science and Technology",
      date: "2025 – 2027 (expected)",
      details: "CGPA 3.69/4.00 after the first semester. Thesis: Robust Fine-Tuning and Alignment of Large Language Models."
    },
    {
      degree: "B.Sc. in Computer Science and Engineering",
      org: "Jashore University of Science and Technology",
      date: "2025",
      details: "Thesis: Guided Unsupervised Segmentation via Cross-Model Prompting."
    }
  ],

  teaching: [
    {
      role: "Teaching Assistant",
      org: "Dept. of CSE, JUST",
      date: "Oct 2024 – Present",
      points: ["Lead labs for 200+ students in Machine Learning, Data Structures and IoT, and write course materials and assessments."]
    },
    {
      role: "Network Operations Intern",
      org: "BdREN",
      date: "Feb – Apr 2025",
      points: ["Monitored 195 networks with Wireshark and SolarWinds and handled data-center support tickets."]
    }
  ],

  awards: [
    { title: "Asian Development Bank Scholarship", org: "Graduate studies", date: "2025 – 2026" },
    { title: "National Innovation Challenge, finalist", org: "a2i and UNDP", date: "2022" },
    { title: "Erasmus+ MELBU Summer School", org: "University of Leipzig, Germany", date: "2022" },
    { title: "Reviewer", org: "IEEE COMPAS", date: "" },
    { title: "Grant proposal co-author ($215K, ADB)", org: "SPADE-AI, hyperspectral imaging methodology", date: "" }
  ],

  skills: {
    "Languages": ["Python", "R", "C/C++", "Java"],
    "ML": ["PyTorch", "Hugging Face Transformers", "OpenCV", "YOLO", "NLTK"],
    "Tools": ["Git", "Linux", "Docker", "Weights & Biases", "LaTeX", "MySQL", "Firebase"],
    "Spoken": ["English (IELTS 7.0)", "Bengali (native)"]
  }
};
