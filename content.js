// ============================================================
// Everything on the site comes from this file.
// Text fields accept simple HTML (<a>, <strong>, <em>).
// ============================================================
const CONTENT = {
  profile: {
    name: "Sabbir Ahmed",
    title: "M.Sc. student, JUST",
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
      { label: "Hugging Face", url: "https://huggingface.co/sabbbbir", icon: "huggingface" },
      { label: "Contact form", url: "contact.html", icon: "chat" },
      // { label: "Google Scholar", url: "https://scholar.google.com/citations?user=XXXX", icon: "scholar" },
    ]
  },

  // Homepage intro. Write it the way you'd introduce yourself to a professor
  // over coffee: what you care about, what you're doing now. No lists.
  intro: [
    "I'm a master's student in computer science at Jashore University of Science and Technology in Bangladesh. I'm interested in how training data shapes what a model learns, and why some ways of creating or curating that data help while others quietly hurt.",
    "Right now I'm coming at this from two sides. With <a href=\"https://scholar.google.com/citations?user=Ckkj9gQAAAAJ&hl=en\">Dr. A F M Shahab Uddin</a>, I'm testing what image-mixing augmentations like CutMix actually teach vision models. With <a href=\"https://www.nurahmed.com/\">Dr. Nur Ahmed</a> (MIT / University of Arkansas), I fine-tune large language models to read millions of tweets from U.S. universities for a social-science study. My master's thesis asks how to make that kind of fine-tuning more robust.",
    "Outside research, I teach machine learning labs to undergraduates and like building things with cameras and microcontrollers, mostly from a Linux terminal. <a href=\"likes/\">That side of me lives here</a>."
  ],

  // Visitor world map at the bottom of the homepage. Paste the address of the
  // Cloudflare Worker from visitor-counter/ here. Leave "" to hide the map.
  visitors: { endpoint: "https://sabbir-visitors.sabbbir-site.workers.dev" },

  // Set to "" to hide.
  announcement: "I'm applying for <strong>PhD positions</strong> in computer vision and multimodal learning. If my work sounds relevant to your group, <a href=\"contact.html\">please get in touch</a>.",

  // Research, newest/most important first. Shown as cards on the homepage
  // and as longer write-ups on the Research page.
  //   url: where the title links (GitHub repo, arXiv, paper). Leave "" for no link.
//   meta: small grey line under the card.
//   page: a full project page (e.g. "dei.html"); the homepage card links there.
//   art: picture on the card (mix, discourse, align, seg). To use a real
  //        figure instead, set image: "assets/your-figure.png".
  work: [
    {
      id: "image-mixing",
      title: "What does image mixing actually teach a model?",
      paper: "Revisiting Image Mixing Augmentations: Inter- and Intra-Class Dynamics",
      teaser: "CutMix and its cousins paste pieces of one image into another. We ask whether it matters if those pieces come from the same class or a different one.",
      story: [
        "Mixing augmentations such as CutMix, MixUp, SaliencyMix and PuzzleMix are standard tricks for training image classifiers, but most of them mix images from any two classes at random. We wanted to know what changes when you control that choice: mixing two cats versus mixing a cat with a truck.",
        "Across 273 experiments on CIFAR and ImageNet with diverse architectures, we compare intra-class and inter-class variants of each method and look beyond accuracy, at the features the networks learn and how well they generalize."
      ],
      with: "<a href=\"https://scholar.google.com/citations?user=Ckkj9gQAAAAJ&hl=en\">Dr. A F M Shahab Uddin</a>, Visual Machine Intelligence Lab",
      authors: "Sabbir Ahmed, A F M Shahab Uddin",
      status: "Working paper",
      meta: "Working paper · with Dr. A F M Shahab Uddin",
      art: "mix",
      url: ""
    },
    {
      id: "discourse",
      title: "Teaching an LLM to read university tweets",
      paper: "Institutional DEI Discourse in US Higher Education Amid Political Backlash",
      teaser: "How do U.S. universities talk about diversity, and how did that shift with the politics? Ongoing research; I build the machinery that lets a language model read it all.",
      story: [
        "This project studies how universities' public messaging on diversity, equity and inclusion changed under political pressure. The raw material is a collection of public tweets from U.S. universities, far too large to read by hand.",
        "I built the labeling side: a reasoning model as teacher, a fine-tuned open model as a fast student, and a fault-tolerant fleet of free Kaggle notebooks that run it at scale. The research is ongoing; findings will come with the paper."
      ],
      with: "<a href=\"https://www.nurahmed.com/\">Dr. Nur Ahmed</a>, Bangladesh Computational Social Science Lab",
      authors: "Nur Ahmed, Sabbir Ahmed",
      status: "Ongoing research",
      meta: "Ongoing research · with Dr. Nur Ahmed",
      art: "discourse",
      page: "dei.html",
      url: "dei.html"
    },
    {
      id: "alignment",
      title: "Fine-tuning LLMs that hold up",
      paper: "Robust Fine-Tuning and Alignment of Large Language Models",
      teaser: "My master's thesis, on fine-tuning and aligning large language models so they stay reliable.",
      story: [
        "My master's thesis at JUST is on robust fine-tuning and alignment of large language models. More here once there are results to share."
      ],
      with: "M.Sc. thesis, JUST",
      status: "In progress",
      meta: "M.Sc. thesis · in progress",
      art: "align",
      url: ""
    },
    {
      id: "segmentation",
      title: "Finding tumors without labels",
      paper: "Guided Unsupervised Segmentation via Cross-Model Prompting",
      teaser: "My undergraduate thesis turned one model's mistakes into prompts for another, to segment brain tumors zero-shot.",
      story: [
        "Medical segmentation usually needs pixel-level labels that are expensive to get. In my undergraduate thesis I built a zero-shot pipeline for brain tumor segmentation on BraTS MRI scans that combines OneFormer and SegGPT, repurposing model misclassifications as visual prompts."
      ],
      with: "B.Sc. thesis, JUST, 2025",
      status: "Thesis",
      meta: "B.Sc. thesis · 2025",
      art: "seg",
      url: "https://github.com/Sabbbir/Cross-Model-Prompting"
    }
  ],

  // How many research cards to show on the homepage.
  homeWork: 3,

  projects: [
    {
      title: "Reading Bengali license plates",
      teaser: "A YOLOv8 pipeline deployed on a Raspberry Pi 4, triggered by a LiDAR sensor to keep compute time low. 96.2% accuracy on our dataset.",
      tools: "YOLOv8, PyTorch, OpenCV, Django",
      art: "plate",
      url: ""
    },
    {
      title: "Watching shrimp ponds",
      teaser: "A 36-sensor ESP32 array and a live dashboard tracking six water-quality parameters for saltwater-shrimp research at JUST and Khulna University.",
      tools: "ESP32, sensors, dashboards",
      art: "water",
      url: "https://github.com/Sabbbir/aquarium_monitoring"
    },
    {
      title: "Mars in the browser",
      teaser: "An interactive 3D Mars built on nine NASA APIs for the NASA Space Apps Challenge. My team made the second round.",
      tools: "Three.js, Python",
      art: "mars",
      url: "https://github.com/Sabbbir/Entergalactic_Mars_Explorer"
    },
    {
      title: "Chat with a PDF, locally",
      teaser: "A Streamlit chatbot that answers questions from a source PDF, built on Llama 3 8B through Ollama.",
      tools: "Ollama, Streamlit",
      art: "chat",
      url: ""
    }
  ],

  // Newest first. Only things you'd mention in conversation.
  news: [
    { date: "2025", text: "Received the <strong>Asian Development Bank Scholarship</strong> for my master's." },
    { date: "2025", text: "Finished my B.Sc. and started the M.Sc. at JUST." },
    { date: "Oct 2024", text: "Started teaching ML, Data Structures and IoT labs at JUST." },
    { date: "Jul 2024", text: "Joined Dr. Nur Ahmed's Computational Social Science Lab." },
    { date: "2023", text: "My team reached the second round of the NASA Space Apps Challenge." },
    { date: "Aug 2022", text: "Spent two weeks at the Erasmus+ summer school in Leipzig." }
  ],
  newsShown: 4,

  me: "Sabbir Ahmed"
};
