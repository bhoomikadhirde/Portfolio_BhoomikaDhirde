/**
 * Single source of truth for ALL text on the site.
 * Both the Professional and the Magical modes read from here; never duplicate copy elsewhere.
 *
 * Privacy: the phone number is intentionally NOT stored here and must never be displayed.
 * Entries marked `todo: true` are placeholders waiting for Bhoomika's own words.
 */
import type {
  AboutContent,
  BeyondCodeItem,
  ChapterId,
  ChapterMeta,
  Collectible,
  EducationEntry,
  ExperienceEntry,
  Identity,
  Project,
  ProjectId,
  SiteMeta,
  Skill,
  SkillGroup,
  TodoText,
} from './types';

export const site: SiteMeta = {
  title: 'Bhoomika Rajesh Dhirde | IT Student, Full-Stack and AI Projects',
  description: 'Portfolio of Bhoomika Rajesh Dhirde, a final-year B.Tech Information Technology student building full-stack web apps and AI projects.',
  coverTitle: "Welcome to Bhoomika Rajesh Dhirde's Portfolio",
};

export const identity: Identity = {
  fullName: 'Bhoomika Rajesh Dhirde',
  shortName: 'Bhoomika Dhirde',
  firstName: 'Bhoomika',
  tagline: 'Information Technology student building full-stack and AI projects',
  role: 'Final-year B.Tech Information Technology student',
  location: 'Nagpur, Maharashtra, India',
  email: 'bhoomikadhirde@gmail.com',
  linkedin: 'https://linkedin.com/in/BhoomikaDhirde',
  github: 'https://github.com/bhoomikadhirde',
  // Bhoomika chose to publish her uploaded resume as is (it includes her phone number).
  resumePath: '/docs/BRD_Resume.pdf',
  resumeFileName: 'Bhoomika_Dhirde_Resume.pdf',
  portraitPath: '/img/portrait.webp',
  portraitAlt: 'Watercolor portrait of Bhoomika Dhirde smiling, in a navy blazer',
};

export const about: AboutContent = {
  // Draft written from the resume facts. TODO: Bhoomika to review or replace with her own words.
  bio: [
    {
      text: "I'm a final-year B.Tech Information Technology student at Yeshwantrao Chavan College of Engineering, Nagpur. I like building things end to end: interfaces people enjoy using, backed by systems that actually do the work.",
      todo: true,
    },
    {
      text: 'My recent projects range from a responsive e-commerce web app to a retrieval-augmented chatbot, an explainable glaucoma detection model and Doc-Saab, a full-stack AI platform that speeds up patient triage.',
      todo: true,
    },
  ],
  hobbies: [
    { text: 'TODO: hobby one', todo: true },
    { text: 'TODO: hobby two', todo: true },
    { text: 'TODO: hobby three', todo: true },
  ],
  funFacts: [
    { text: 'TODO: fun fact one', todo: true },
    { text: 'TODO: fun fact two', todo: true },
    { text: 'TODO: fun fact three', todo: true },
  ],
  lookingFor: {
    // TODO: confirm (internship vs. full-time, roles, start date).
    text: 'Open to software engineering and AI/ML opportunities where I can build useful products with a strong team.',
    todo: true,
  },
};

export const education: readonly EducationEntry[] = [
  {
    id: 'btech',
    qualification: 'B.Tech',
    field: 'Information Technology',
    institution: 'Yeshwantrao Chavan College of Engineering (YCCE)',
    location: 'Nagpur, Maharashtra',
    period: '2023 - 2027',
    detail: 'CGPA 7.97',
  },
  {
    id: 'hsc',
    qualification: '12th HSC (State Board)',
    field: 'Science',
    institution: 'Somalwar Nikalas Junior College',
    location: 'Nagpur',
    period: '2022 - 2023',
  },
  {
    id: 'ssc',
    qualification: '10th SSC (State Board)',
    institution: 'Somalwar Nikalas High School',
    location: 'Nagpur',
    period: '2020 - 2021',
  },
];

export const experience: readonly ExperienceEntry[] = [
  {
    id: 'internpe',
    role: 'Web Development Intern',
    organization: 'InternPe',
    location: 'Remote (Jaipur)',
    period: 'June 2025 - July 2025',
    highlights: [
      'Built a responsive e-commerce web app (HTML, CSS, JavaScript) with advanced UI components and interactive modals.',
      'Implemented client-side management with LocalStorage: shopping cart, user authentication, session tracking, coupon processing and a simulated checkout.',
      'Collaborated with a team on real projects.',
    ],
    link: { label: 'Live project', url: 'https://heavenfashion.vercel.app' },
  },
];

/** Chronological order. The pirate voyage follows this order; Doc-Saab is the finale. */
export const projects: readonly Project[] = [
  {
    id: 'heaven-fashion',
    name: 'Heaven Fashion',
    period: 'June - July 2025',
    summary: 'A responsive e-commerce web app built during the InternPe internship.',
    highlights: [
      'Responsive storefront with advanced UI components and interactive modals.',
      'Shopping cart, user authentication, session tracking and coupon processing, all managed client-side with LocalStorage.',
      'Simulated checkout flow from cart to order confirmation.',
    ],
    metrics: [],
    tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    live: { label: 'Live demo', url: 'https://heavenfashion.vercel.app' },
    repo: { label: 'GitHub', url: 'https://github.com/bhoomikadhirde/E-Commerce-WebPage' },
    image: '/img/projects/heaven-fashion/cover.webp',
    imageAlt: 'Screenshot of the Heaven Fashion storefront',
  },
  {
    id: 'rag-chatbot',
    name: 'C++ RAG Chatbot',
    period: 'Feb 2026',
    summary: 'A retrieval-augmented chatbot for querying domain-specific knowledge bases.',
    highlights: [
      'NLP pipeline indexes 200-character text chunks into a FAISS vector database and retrieves the top 3 contextual matches.',
      'Streamlit UI with caching to avoid redundant database initialisation and speed up queries.',
    ],
    metrics: [
      { value: 'Top 3', label: 'contextual matches retrieved per query' },
      { value: '200', label: 'character chunks indexed in FAISS' },
    ],
    tech: ['Python', 'LangChain', 'HuggingFace Embeddings', 'FAISS', 'Streamlit'],
    live: {
      label: 'Live demo',
      url: 'https://chatbotapp-bhoomikadhirde.streamlit.app',
      note: 'Free Streamlit app: it may take a moment to wake up.',
    },
    repo: { label: 'GitHub', url: 'https://github.com/bhoomikadhirde/C--ChatBotStreamlit' },
    image: '/img/projects/rag-chatbot/cover.webp',
    imageAlt: 'Screenshot of the C++ RAG Chatbot Streamlit interface',
  },
  {
    id: 'glaucoma-detection',
    name: 'Glaucoma Detection System',
    period: 'May 2026',
    summary: 'AI-based glaucoma detection on retinal fundus images, with explainable heatmaps.',
    highlights: [
      'Transfer learning on EfficientNet-V2 with CLAHE preprocessing and data augmentation.',
      'Grad-CAM explainable-AI heatmaps for model transparency and clinical interpretability.',
    ],
    metrics: [
      { value: '93%', label: 'accuracy' },
      { value: '96.57%', label: 'specificity' },
      { value: '88.50%', label: 'sensitivity' },
    ],
    tech: ['EfficientNet-V2', 'Transfer Learning', 'CLAHE', 'Grad-CAM'],
    live: null,
    // TODO: add the repository URL when it is public.
    repo: { label: 'GitHub', url: null, note: 'Repository coming soon' },
    image: '/img/projects/glaucoma-detection/cover.webp',
    imageAlt: 'Retinal fundus image with a Grad-CAM heatmap overlay',
  },
  {
    id: 'doc-saab',
    name: 'Doc-Saab',
    period: 'July 2026',
    summary: 'A full-stack AI healthcare platform that automates patient triage.',
    highlights: [
      'Automated patient triage, reducing clinical intake time by 40%.',
      'Secure OCR pipeline with Tesseract.js extracts medical history with 95% accuracy, cutting manual data entry by over 60%.',
      "Groq's Llama 3 LLM generates diagnostic summaries to speed up pre-consultation assessment.",
    ],
    metrics: [
      { value: '40%', label: 'less clinical intake time' },
      { value: '95%', label: 'OCR extraction accuracy' },
      { value: '60%+', label: 'less manual data entry' },
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Tesseract.js', 'Groq (Llama 3)'],
    live: { label: 'Live demo', url: 'https://docshaab.vercel.app' },
    repo: { label: 'GitHub', url: 'https://github.com/bhoomikadhirde/DOC-SHAAB' },
    image: '/img/projects/doc-saab/cover.webp',
    imageAlt: 'Screenshot of the Doc-Saab patient triage dashboard',
  },
  {
    id: 'bespoke-atelier',
    name: 'Bespoke Atelier - Tailor Management System',
    summary:
      'A full-stack Tailor Management & CRM platform with an AI voice/NLP assistant, 7-stage garment production pipeline, and automated billing.',
    highlights: [
      'Architected a React 19, TypeScript, Tailwind CSS, and Node.js/Express REST platform with role-based access control (RBAC) across Admin, Tailor, and Customer personas, real-time revenue analytics, client profile sync, and JSON-backed persistence.',
      'Built an AI-powered voice and NLP workflow assistant integrating the Google Gemini API (@google/genai) with structured JSON intent parsing and the Web Speech API for hands-free measurement updates, order creation, and client lookups backed by an offline regex fallback parser.',
      'Engineered an end-to-end 7-stage garment production pipeline and automated billing engine with an interactive SVG fitting mannequin (12+ body parameters), immutable order-level measurement snapshots, itemized invoicing (PAID/PARTIAL/UNPAID), event-triggered SMS/Email template alerts, and a companion Spring Boot / Spring Security + MySQL 8 schema.',
    ],
    metrics: [
      { value: '7-Stage', label: 'garment production pipeline' },
      { value: '12+', label: 'interactive mannequin parameters' },
    ],
    tech: [
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'Google Gemini API',
      'Web Speech API',
      'Java Spring Boot',
      'Spring Security',
      'MySQL 8',
    ],
    live: { label: 'Live demo', url: 'https://bespokeatelier.onrender.com/' },
    repo: { label: 'GitHub', url: 'https://github.com/bhoomikadhirde/Tailor-Management-System' },
    image: '/img/projects/bespoke-atelier/cover.webp',
    imageAlt: 'Screenshot of the Bespoke Atelier Tailor Management System',
  },
  {
    id: 'hospital-management',
    name: 'Hospital Management System',
    summary:
      'A Java Swing & MySQL desktop reception and ward management platform automating patient admissions, bed occupancy, and real-time billing.',
    highlights: [
      'End-to-End Patient & Bed Lifecycle Automation: Built complete admission-to-discharge workflows syncing room occupancy (Occupied / Available) in MySQL to prevent double-booking and keep ward availability accurate.',
      'Real-Time Billing & Secure Record Updates: Implemented parameterized PreparedStatement lookups and updates cross-referencing room pricing against patient deposits to compute pending dues on the fly.',
      'Unified Front-Desk Command Center: Designed a centralized reception portal connecting live searchable room inventories, staff directories, department contacts, and ambulance availability/location tracking via dynamic JTable views powered by JDBC and ResultSet2xml.',
    ],
    metrics: [],
    tech: ['Java', 'Java Swing', 'AWT', 'JDBC', 'MySQL', 'IntelliJ IDEA', 'OOP'],
    live: null,
    repo: { label: 'GitHub', url: 'https://github.com/bhoomikadhirde/Hospital_Management_System' },
    image: '/img/projects/hospital-management/cover.webp',
    imageAlt: 'Screenshot of the Hospital Management System desktop portal',
  },
  {
    id: 'flappy-bird',
    name: 'Flappy Bird Game',
    summary:
      'A 60 FPS Pygame Flappy Bird reinforcement learning environment with a PyTorch Deep Q-Network and a pure-NumPy MLP fallback.',
    highlights: [
      'Zero-Dependency-Lock RL Brain: Built a Deep Q-Network in PyTorch with Experience Replay and Target Networks, plus a from-scratch pure-NumPy MLP with manual backpropagation that activates automatically if PyTorch is not installed.',
      'Custom Physics Engine Turned Gym Environment: Created a 60 FPS Flappy Bird engine in Pygame from the ground up with a reset() / step() RL loop, condensed 4-feature spatial state encoding, and shaped rewards for rapid policy convergence.',
      'Train Headless, Watch Live: Added an SDL dummy-driver headless pipeline for multi-thousand-episode training with automatic best-model checkpointing, paired with an argparse CLI to switch between Human Play, Untrained Chaos, and Trained Autonomous AI modes.',
    ],
    metrics: [
      { value: '60 FPS', label: 'custom Pygame physics engine' },
      { value: '4-Feature', label: 'condensed spatial state encoding' },
    ],
    tech: [
      'Python',
      'PyTorch',
      'NumPy',
      'Pygame',
      'Deep Q-Network (DQN)',
      'Reinforcement Learning',
      'Experience Replay',
      'Target Networks',
      'OOP',
      'CLI (argparse)',
    ],
    live: null,
    repo: { label: 'GitHub', url: 'https://github.com/bhoomikadhirde/Flappy-Bird-Game' },
    image: '/img/projects/flappy-bird/cover.webp',
    imageAlt: 'Screenshot of the Flappy Bird reinforcement learning simulation',
  },
  {
    id: 'snake-game',
    name: 'Snake Game',
    summary:
      'A dual-engine Reinforcement Learning Snake simulation (Tabular Q-Learning & PyTorch DQN) with live human-to-AI handoff.',
    highlights: [
      'Dual-Engine RL Architecture (Tabular to Deep RL): Switches between a lightweight zero-DL tabular Q-Learning agent and a PyTorch Deep Q-Network equipped with a 100K experience replay buffer, frozen target network, and automatic CPU/GPU device selection.',
      'Interactive Human-AI Sandbox: Built a custom 60 FPS Pygame simulation with a live HUD where users can play manually or press A/H mid-game to hand control to the trained AI and watch real-time decision-making.',
      'Fast Headless Training & Checkpointing: Includes an argparse CLI trainer with headless rendering bypass, rolling Avg(50) score metrics, throughput (ep/s) tracking, and automatic .pkl/.pth model persistence scaling to 2,000+ episodes.',
    ],
    metrics: [
      { value: '100K', label: 'experience replay buffer (DQN)' },
      { value: '2,000+', label: 'headless training episodes' },
    ],
    tech: ['Python', 'PyTorch (Deep Q-Network)', 'NumPy', 'Pygame', 'Q-Learning', 'Argparse', 'Pickle'],
    live: null,
    repo: { label: 'GitHub', url: 'https://github.com/bhoomikadhirde/Snake-Game-Ai' },
    image: '/img/projects/snake-game/cover.webp',
    imageAlt: 'Screenshot of the Snake Game AI simulation',
  },
];

export const skillGroups: readonly SkillGroup[] = [
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web' },
  { id: 'ai-data', label: 'AI and data' },
  { id: 'databases', label: 'Databases' },
  { id: 'core', label: 'Core concepts' },
  { id: 'tools', label: 'Tools' },
];

/**
 * `usedIn` is derived from each project's stack (and Vercel/GitHub from its links).
 * TODO: Bhoomika to confirm. `usedIn` drives the potion cards, the quest filter and the cauldron brews in the Skills chapter.
 */
export const skills: readonly Skill[] = [
  { name: 'Java', group: 'languages', usedIn: ['bespoke-atelier', 'hospital-management'] },
  { name: 'Python', group: 'languages', usedIn: ['rag-chatbot', 'glaucoma-detection', 'flappy-bird', 'snake-game'] },
  { name: 'C', group: 'languages', usedIn: [] },
  { name: 'JavaScript', group: 'languages', usedIn: ['heaven-fashion'] },
  { name: 'TypeScript', group: 'languages', usedIn: ['doc-saab', 'bespoke-atelier'] },
  { name: 'SQL', group: 'languages', usedIn: ['bespoke-atelier', 'hospital-management'] },
  { name: 'HTML', group: 'languages', usedIn: ['heaven-fashion'] },
  { name: 'CSS', group: 'languages', usedIn: ['heaven-fashion'] },

  { name: 'React.js', group: 'web', usedIn: ['doc-saab', 'bespoke-atelier'] },
  { name: 'Node.js', group: 'web', usedIn: ['doc-saab', 'bespoke-atelier'] },
  { name: 'Express.js', group: 'web', usedIn: ['bespoke-atelier'] },
  { name: 'Tailwind CSS', group: 'web', usedIn: ['bespoke-atelier'] },
  { name: 'Spring Boot', group: 'web', usedIn: ['bespoke-atelier'] },

  { name: 'LangChain', group: 'ai-data', usedIn: ['rag-chatbot'] },
  { name: 'FAISS', group: 'ai-data', usedIn: ['rag-chatbot'] },
  { name: 'HuggingFace Embeddings', group: 'ai-data', usedIn: ['rag-chatbot'] },
  { name: 'EfficientNet-V2', group: 'ai-data', usedIn: ['glaucoma-detection'] },
  { name: 'Streamlit', group: 'ai-data', usedIn: ['rag-chatbot'] },
  { name: 'Google Gemini API', group: 'ai-data', usedIn: ['bespoke-atelier'] },
  { name: 'PyTorch', group: 'ai-data', usedIn: ['flappy-bird', 'snake-game'] },
  { name: 'NumPy', group: 'ai-data', usedIn: ['flappy-bird', 'snake-game'] },

  { name: 'MySQL', group: 'databases', usedIn: ['bespoke-atelier', 'hospital-management'] },
  { name: 'MongoDB', group: 'databases', usedIn: [] },

  { name: 'Data Structures and Algorithms', group: 'core', usedIn: [] },
  { name: 'Object-Oriented Programming', group: 'core', usedIn: ['hospital-management', 'flappy-bird'] },

  {
    name: 'Git',
    group: 'tools',
    usedIn: ['heaven-fashion', 'rag-chatbot', 'doc-saab', 'bespoke-atelier', 'hospital-management', 'flappy-bird', 'snake-game'],
  },
  {
    name: 'GitHub',
    group: 'tools',
    usedIn: ['heaven-fashion', 'rag-chatbot', 'doc-saab', 'bespoke-atelier', 'hospital-management', 'flappy-bird', 'snake-game'],
  },
  { name: 'Vercel', group: 'tools', usedIn: ['heaven-fashion', 'doc-saab'] },
  { name: 'Pygame', group: 'tools', usedIn: ['flappy-bird', 'snake-game'] },
  { name: 'Java Swing', group: 'tools', usedIn: ['hospital-management'] },
  { name: 'VS Code', group: 'tools', usedIn: [] },
];

/** Garden chapter. Adding an item here adds a flower automatically. */
export const beyondCode: readonly BeyondCodeItem[] = [
  {
    id: 'cert-oracle-agentic-ai',
    kind: 'certificate',
    title: 'Oracle Foundation Associate Agentic AI Badge & Certification',
    detail:
      'Completed Oracle certification in AI agent concepts, designing agents using LangChain and the OpenAI Agent Stack, implementing Model Context Protocol (MCP), and building agentic AI solutions using Oracle Cloud Infrastructure (OCI) Enterprise AI Platform and Oracle AI Database.',
  },
  {
    id: 'cert-deloitte-data-analytics',
    kind: 'certificate',
    title: 'Deloitte Data Analytics Job Simulation',
    detail:
      "Completed Deloitte's job simulation in data analysis and forensic technology, developing a Tableau dashboard and leveraging Excel for data classification, analysis, and data-driven business insights.",
  },
  {
    id: 'cert-ms-networking-cloud',
    kind: 'certificate',
    title: 'Introduction to Networking and Cloud Computing',
    detail:
      "Completed Microsoft's Introduction to Networking and Cloud Computing course, gaining foundational knowledge of computer networking, network protocols, security, virtualization, Microsoft Azure, and cloud infrastructure.",
  },
  {
    id: 'cert-infosys-dsa-java',
    kind: 'certificate',
    title: 'Data Structures and Algorithms using Java',
    detail:
      "Completed Infosys Springboard's Data Structures and Algorithms using Java course, gaining practical knowledge of arrays, linked lists, stacks, queues, trees, graphs, sorting, searching, algorithm analysis, and problem-solving techniques.",
  },
  {
    id: 'cert-ycce-programming-club',
    kind: 'certificate',
    title: 'Programming Club Certification',
    detail:
      'Completed the Programmers Club Coding Series (Weeks 1-12) conducted by the Department of Information Technology in Yeshwantrao Chavan College of Engineering and improved programming and problem-solving skills.',
  },
  {
    id: 'hack-prarambh',
    kind: 'hackathon',
    title: 'Prarambh Hackathon',
    detail: 'Participated in Prarambh Hackathon by Engineering India.',
  },
  {
    id: 'hack-adobe',
    kind: 'hackathon',
    title: 'Adobe Hackathon',
    detail: 'Participated in the Adobe Hackathon by L&T.',
  },
  {
    id: 'hack-createch',
    kind: 'hackathon',
    title: 'Createch Hackathon',
    detail: 'Participated in the Createch Hackathon.',
  },
  {
    id: 'work-google-android-fest',
    kind: 'workshop',
    title: 'Google Android Campus Fest',
    detail: 'Workshop for developers, organised by Google.',
  },
];

/** UI copy shared by both modes. */
export const ui = {
  downloadResume: 'Download Resume',
  contactMe: 'Contact',
  tryMagical: 'Try the magical version',
  switchToProfessional: 'Switch to Professional',
  backToCover: 'Back to the cover',
  contactIntro: "Whether it's an opportunity, a project or a question about my work, I'd love to hear from you. I usually reply within a couple of days.",
  form: {
    name: 'Your name',
    email: 'Your email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending...',
    success: 'Thank you! Your message is on its way. I will get back to you soon.',
    error: 'Sorry, the message could not be sent. Please try again, or email me directly.',
    notConfigured: 'The contact form is not connected yet. Please email me directly in the meantime.',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address.',
      message: 'Please write a message of at least 10 characters.',
    },
  },
  magicalPlaceholder: {
    title: 'The book is still being bound',
    body: 'The magical storybook is under construction. In the meantime, the Professional portfolio has everything.',
  },
  coverTitleParts: {
    lead: 'Welcome to',
    name: 'Bhoomika Rajesh Dhirde’s',
    tail: 'Portfolio',
  },
  controls: {
    label: 'Book controls',
    skipIntro: 'Skip intro',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    muteLabel: 'Mute sound',
    unmuteLabel: 'Turn sound on',
    backToBook: 'Back to book',
  },
} as const;

/** Words that appear on the pages of the magical book. */
export const book = {
  // TODO(Bhoomika): confirm this matches what you say in the intro video (it is shown as the caption).
  greeting: 'Hello, I’m Bhoomika Dhirde. Welcome to my world.',
  introPlaceholder: 'Bhoomika’s illustrated intro will stand here.',
  intro: {
    videoLabel: 'Animated introduction: Bhoomika smiles, waves and says hello.',
    play: 'Play the introduction',
    pause: 'Pause the introduction',
    replay: 'Play the introduction again',
  },
  invitation: {
    title: 'Once upon a portfolio…',
    body: 'Inside this book are seven little worlds: a dressing table full of secrets, a forest of milestones, a voyage of projects, a study of skills, a secret garden, a royal scroll and a sky of lanterns. A fairy will show you the way.',
    turn: 'Turn the page',
  },
  contents: {
    title: 'Contents',
    subtitle: 'Choose a world, and the fairy will lead the way.',
    keepsakes: 'Keepsakes found',
    keepsakesHint: 'Seven keepsakes are hidden in these pages.',
    back: 'Back to the first page',
  },
  chapterDoor: {
    chapterWord: 'Chapter',
    stepInside: 'Step inside…',
  },
  chapterShell: {
    ribbon: 'Contents',
    backToContents: 'Back to contents',
  },
} as const;

/** The seven chapters (plus the secret finale), in reading order. */
export const chapters: Readonly<Record<ChapterId, ChapterMeta>> = {
  about: { number: 1, label: 'About Me', title: 'The Dressing Table', hint: 'Polaroids, a diary and a few secrets' },
  forest: { number: 2, label: 'My Journey', title: 'Whispers of My Journey', hint: 'A woodland walk through the milestones' },
  pirate: { number: 3, label: 'Projects', title: 'The Treasure Voyage', hint: 'Set sail for eight islands' },
  wizard: { number: 4, label: 'Skills', title: 'The Enchanted Study', hint: 'Potions, spells and a crystal orb' },
  garden: { number: 5, label: 'Beyond Code', title: 'The Secret Garden', hint: 'Where the lilies bloom' },
  resume: { number: 6, label: 'Resume', title: 'The Royal Scroll', hint: 'Break the seal' },
  contact: { number: 7, label: 'Contact', title: 'The Lantern Night', hint: 'Send a lantern my way' },
  finale: { number: 8, label: 'The Last Page', title: 'A Secret Page', hint: 'Only for keepsake finders' },
};

/** Chapters listed on the contents page (the finale stays secret). */
export const contentsOrder: readonly ChapterId[] = ['about', 'forest', 'pirate', 'wizard', 'garden', 'resume', 'contact'];

/** One hidden keepsake per chapter (Phase 7 makes them findable). */
export const collectibles: readonly Collectible[] = [
  { id: 'heart', name: 'Heart sticker', chapter: 'about' },
  { id: 'acorn', name: 'Golden acorn', chapter: 'forest' },
  { id: 'pearl', name: 'Pearl', chapter: 'pirate' },
  { id: 'wand', name: 'Enchanted wand', chapter: 'wizard' },
  { id: 'lily', name: 'Silver lily', chapter: 'garden' },
  { id: 'quill', name: 'Golden quill', chapter: 'resume' },
  { id: 'star', name: 'Shooting star', chapter: 'contact' },
];

/** Words for Chapter 3, the treasure voyage through the projects. Project details come from `projects`. */
export const voyage = {
  scrollHint: 'Scroll to set sail',
  stage: 'The voyage: eight project islands and a treasure cave. Use the islands or the map to open each project.',
  /** Names on the map; projects keep their own names on the cards. */
  stops: {
    harbor: 'Dawn Harbour',
    'heaven-fashion': 'Market Isle',
    'hospital-management': 'Carehaven Isle',
    'rag-chatbot': 'Library Isle',
    'flappy-bird': 'Skywing Spire',
    'glaucoma-detection': 'Sunken Ruin',
    'snake-game': 'Serpent Atoll',
    'doc-saab': 'Lighthouse Isle',
    'bespoke-atelier': 'Atelier Isle',
    cave: 'Treasure Cave',
  },
  dropAnchor: 'Drop anchor',
  openIsland: 'open the treasure map',
  card: {
    kicker: 'Treasure map',
    haul: 'The haul',
    aboard: 'Tech aboard',
    close: 'Back to the voyage',
    closeLabel: 'Close the treasure map',
    screenshotMissing: 'Screenshot coming soon',
  },
  map: {
    title: 'Voyage map',
    toggle: 'Map',
    sailTo: 'Sail to',
    here: 'You are here',
  },
  compass: 'Voyage progress',
  wheel: 'Back to the book',
  rival: {
    label: 'A rival ship on the horizon. Fire the cannon!',
    line: 'Even pirates need code reviews.',
  },
  clam: {
    closed: 'A clam resting on the sea floor',
    open: 'The clam opens: a shining pearl!',
  },
  chest: {
    open: 'Open the treasure chest',
    title: 'The treasure',
    note: 'Every voyage ends with a chest of links.',
    github: 'All my code on GitHub',
    resume: 'Read the Royal Scroll (resume)',
    contact: 'Send a lantern (contact)',
  },
} as const;

/**
 * Words for Chapter 2, the woodland walk. Milestone details come from `education`, `experience` and `about`.
 */
export const journey = {
  scrollHint: 'Scroll to walk the path',
  stage: 'A woodland walk through my milestones. Each animal on the path holds one; the trail signs at the bottom walk you to any of them.',
  /** Short names on the trail signs (years read best on a timeline). */
  signs: {
    start: 'Start',
    rabbit: '2020',
    fawn: '2022',
    owl: '2023',
    fox: '2025',
    bear: 'Next',
  },
  trail: {
    label: 'Trail signs',
    walkTo: 'Walk to',
    here: 'You are here',
  },
  animals: {
    rabbit: 'The rabbit by the mossy stump',
    fawn: 'The fawn in the flower meadow',
    owl: 'The owl on the tall stump',
    fox: 'The fox by the little treehouse',
    bear: 'The bear under the big oak',
  },
  kickers: {
    rabbit: 'School days',
    fawn: 'Junior college',
    owl: 'Engineering',
    fox: 'First internship',
    bear: "What's next",
  },
  intern: {
    voyage: 'See it on the voyage',
  },
  next: {
    projects: 'Sail to my projects',
    contact: 'Send a lantern (contact)',
  },
  hedgehog: {
    label: 'A hedgehog hiding in the grass',
    kicker: 'Psst... a fun fact',
    more: 'Tap again for another',
    /**
     * Shown until `about.funFacts` has real entries (they are still TODO).
     * TODO(Bhoomika): add your own fun facts in `about.funFacts`; they replace these automatically.
     */
    fallback: [
      'My RAG chatbot reads its answers from 200-character chunks and picks the best three.',
      'Doc-Saab reads handwritten medical history with about 95% accuracy.',
      'My glaucoma model can show you where it looked, with Grad-CAM heatmaps.',
    ],
  },
  squirrel: {
    label: 'A squirrel up in the tree, holding something',
    kicker: 'A golden acorn!',
    line: 'The squirrel has been saving this one for you. Keep exploring the book.',
  },
  raccoon: {
    label: 'A raccoon peeking out of a hollow log',
    kicker: 'A spare spot',
    empty: 'This trail has room for the next milestone. Hackathons, workshops and clubs are on their way.',
  },
} as const;

/**
 * Extra milestones the raccoon holds (hackathons, workshops, clubs).
 * TODO(Bhoomika): add entries; items marked `todo` stay hidden.
 */
export const extraMilestones: readonly TodoText[] = [{ text: 'TODO: a hackathon, workshop or club', todo: true }];

/**
 * Words for Chapter 4, the enchanted study of skills. Skill names and `usedIn` come from `skills`.
 * An original school: no names, crests, spells or characters from any existing wizarding story.
 */
export const study = {
  plate: 'The Academy of Enchanted Code',
  scrollHint: 'Scroll to explore the study',
  creatureHint: 'Follow a creature to its shelf',
  schools: {
    fire: { name: 'School of Fire', creature: 'Ember dragon', covers: 'Languages' },
    earth: { name: 'School of Earth', creature: 'Forest stag', covers: 'Web' },
    sky: { name: 'School of Sky', creature: 'Silver owl', covers: 'AI and data' },
    gold: { name: 'School of Gold', creature: 'Golden lynx', covers: 'Databases and tools' },
  },
  goToShelf: 'Go to its shelf',
  quest: {
    title: 'Choose your quest',
    all: 'Every potion',
    web: 'Web app',
    ai: 'AI project',
    data: 'Data and databases',
    note: 'Potions for this quest glow; the rest wait in the shadows.',
  },
  /** Which potions glow for each quest (skill names as in `skills`). */
  questSkills: {
    web: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Spring Boot', 'MongoDB', 'Git', 'GitHub', 'Vercel'],
    ai: ['Python', 'LangChain', 'FAISS', 'HuggingFace Embeddings', 'EfficientNet-V2', 'Streamlit', 'Google Gemini API', 'PyTorch', 'NumPy'],
    data: ['SQL', 'MySQL', 'MongoDB', 'Python', 'FAISS', 'NumPy'],
  },
  /** Invented potion labels, one per skill. */
  potions: {
    Java: 'Elixir of Objects',
    Python: 'Moonlit Brew',
    C: 'Tincture of Pointers',
    JavaScript: 'Quicksilver Script',
    TypeScript: 'Draught of True Types',
    SQL: 'Querying Cordial',
    HTML: 'Scaffold Syrup',
    CSS: 'Prism Varnish',
    'React.js': 'Reactive Rosewater',
    'Node.js': 'Ember of Servers',
    'Express.js': 'Courier Draught',
    'Tailwind CSS': 'Zephyr Weave',
    'Spring Boot': 'Clockwork Spring',
    LangChain: 'Chainlink Philtre',
    FAISS: 'Vector Dew',
    'HuggingFace Embeddings': 'Embrace Essence',
    'EfficientNet-V2': 'Owl-Eye Serum',
    Streamlit: 'Brookflow Tonic',
    'Google Gemini API': 'Twin-Star Essence',
    PyTorch: 'Ember Torch Oil',
    NumPy: 'Matrix Philtre',
    MySQL: 'Ledger Nectar',
    MongoDB: 'Leafwater Tonic',
    'Data Structures and Algorithms': 'Charm of Swift Order',
    'Object-Oriented Programming': 'Four-Pillar Draught',
    Git: 'Branchroot Bitters',
    GitHub: 'Hearthshare Elixir',
    Vercel: 'Swiftsail Spirit',
    Pygame: 'Arcade Spark',
    'Java Swing': 'Pendulum Syrup',
    'VS Code': "Scribe's Ink",
  } as Readonly<Record<string, string>>,
  usedIn: {
    one: 'Used in 1 project',
    many: 'Used in {n} projects',
    none: 'In my toolkit; not in a featured project yet',
  },
  card: {
    kicker: 'Potion',
    brewedInto: 'Brewed into',
    voyage: 'See the projects on the voyage',
    pour: 'Pour into the cauldron',
    poured: 'In the cauldron',
    close: 'Back to the shelves',
    closeLabel: 'Close the potion card',
  },
  cauldron: {
    label: 'The cauldron',
    open: 'Open the cauldron',
    hint: 'Drag two potions in, or pour them from a potion card, to see what they brew.',
    one: 'One potion in. Add another...',
    brewing: 'It bubbles, it glows... it brews',
    fizzle: 'The brew fizzles: no project uses both of these yet. Try another pair!',
    clear: 'Empty the cauldron',
    close: 'Close',
    voyage: 'Sail to it on the voyage',
    dropHere: 'Drop a potion here',
  },
  spellbook: {
    title: 'The spellbook',
    subtitle: 'Core concepts',
    prev: 'Previous page',
    next: 'Next page',
    page: 'Page {n} of {total}',
    /** Invented spells for Data Structures and Algorithms and the four pillars of OOP. */
    spells: [
      {
        name: 'The Charm of Swift Order',
        words: 'Ordo celeris!',
        concept: 'Data Structures and Algorithms',
        text: 'Arrays, linked lists, stacks, queues, trees and graphs, and the sorting and searching spells that keep them tidy and fast.',
      },
      {
        name: 'The Sealed-Vial Ward',
        words: 'Sigillum!',
        concept: 'Encapsulation',
        text: "Keeps an object's insides safe in a stoppered vial. Only a few trusted doors (its methods) may reach them.",
      },
      {
        name: 'The Veil of Plain Sight',
        words: 'Velum simplex!',
        concept: 'Abstraction',
        text: 'Shows only what matters and hides the clockwork behind a simple face.',
      },
      {
        name: 'The Heirloom Charm',
        words: 'Hereditas!',
        concept: 'Inheritance',
        text: 'A new class inherits the powers of an older one, then learns tricks of its own.',
      },
      {
        name: "The Shapeshifter's Word",
        words: 'Multiforma!',
        concept: 'Polymorphism',
        text: 'One spoken call, many forms: each object answers it in its own way.',
      },
    ],
  },
  wand: {
    label: 'An enchanted wand resting by the spellbook',
    found: 'An enchanted wand! Keep it safe; the book has more secrets.',
  },
  owl: {
    title: 'Owl post',
    label: 'An owl has a letter for you. Open it',
    cue: 'A letter for you!',
    greeting: 'Dear visitor,',
    body: 'Thank you for wandering the study. If you would like every skill on one tidy page, or want to talk about a project, the owl knows the way.',
    resume: 'Read the Royal Scroll (resume)',
    contact: 'Send a lantern (contact)',
    sign: 'Bhoomika',
  },
} as const;

/** Chapter 1: the Dressing Table (About Me). Facts come from `about`, `education` and `experience` above. */
export const dressingTable = {
  diary: {
    cover: 'Dear Diary',
    open: 'Open the diary',
    close: 'Close the diary',
    heading: 'About me',
    photoCaption: 'me, on a good day',
    sign: 'Bhoomika',
    skip: 'Show it all',
    rewrite: 'Write it again',
  },
  polaroids: {
    hint: 'Tap a polaroid to flip it over',
    flipLabel: 'Polaroid: {caption}. Flip it over',
    flipBack: 'Turn it back',
    education: { caption: 'YCCE days', title: 'Studying' },
    internship: { caption: 'First internship', title: 'Interning', note: 'Built a responsive e-commerce web app' },
    lookingFor: { caption: "What's next", title: 'Looking for' },
    hobbies: { caption: 'Off the clock', title: 'Hobbies', soon: 'My favourite hobbies are coming soon. Check back!' },
    funFact: {
      caption: 'Fun fact #{n}',
      title: 'Fun fact',
      soonCaption: 'Fun facts',
      soon: 'A few fun facts about me are on their way. Check back soon!',
    },
  },
  heart: {
    label: 'A puffy heart sticker, peeking out from under a polaroid',
    found: 'You found the heart sticker!',
  },
  next: {
    title: 'Next page',
    journey: 'Walk my journey',
    contact: 'Say hello',
  },
} as const;

/** Chapter 6: the Royal Scroll (Resume). The resume itself is built from the data above; never the phone number. */
export const royalScroll = {
  intro: 'A sealed scroll waits on the desk.',
  breakSeal: 'Break the seal',
  sealLabel: 'Break the wax seal and unroll the resume',
  download: 'Download PDF',
  sections: {
    education: 'Education',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Technical skills',
  },
  links: {
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  quill: {
    label: 'A golden quill, tucked behind the books',
    found: 'You found the golden quill!',
  },
  next: {
    title: 'Next page',
    contact: 'On to Contact',
    contents: 'Back to the contents',
  },
} as const;

/** Chapter 7: the Lantern Night (Contact). Form labels and messages come from `ui.form`. */
export const lanternNight = {
  skyHint: 'Tap a lantern to send it higher',
  links: {
    email: { label: 'Email', hint: 'Write to me' },
    linkedin: { label: 'LinkedIn', hint: 'Connect' },
    github: { label: 'GitHub', hint: 'See my code' },
    resume: { label: 'Resume', hint: 'Download PDF' },
  },
  toForm: 'Write me a lantern',
  form: {
    title: 'Write on a lantern',
    hint: 'Write your message on the paper, then light it and let it go.',
    send: 'Light it and let it fly',
  },
  sent: {
    title: 'Your lantern is on its way',
    again: 'Write another lantern',
  },
  star: {
    label: 'A shooting star! Catch it',
    restingLabel: 'A fallen star is twinkling by the moon. Catch it',
    found: 'You caught a shooting star!',
  },
  end: {
    title: 'The end, for now',
    text: 'Thank you for reading my storybook.',
    contents: 'Back to the contents',
    professional: 'See the Professional portfolio',
  },
} as const;

/** Chapter 5: the Secret Garden (Beyond Code). The flowers themselves come from `beyondCode` above. */
export const garden = {
  scrollHint: 'Step through the arch',
  enter: 'Step into the garden',
  bedsTitle: 'The flowerbeds',
  intro: 'Every lily here is something I earned or learned beyond the code. Hover or tap a flower to see it bloom.',
  silverLily: {
    label: 'A glowing silver lily, half hidden behind the arch',
    found: 'A silver lily! It only blooms for curious visitors.',
  },
  beds: {
    awards: 'Certificates and awards',
    hackathons: 'Hackathons',
    workshops: 'Workshops',
    hobbies: 'Hobbies and interests',
  },
  /** Shown on a bed that has no flowers yet. */
  emptyBed: 'Seeds planted; flowers coming soon.',
  kinds: {
    achievement: 'Achievement',
    certificate: 'Certificate',
    hackathon: 'Hackathon',
    workshop: 'Workshop',
    hobby: 'Hobby',
  },
  /** Friendly text for entries that are still placeholders (never shows "TODO"). */
  budding: {
    kicker: 'Still budding',
    achievement: 'An achievement is budding here',
    certificate: 'A certificate is budding here',
    hackathon: 'A hackathon story is budding here',
    workshop: 'A workshop is budding here',
    hobby: 'A hobby is budding here',
    detail: 'Bhoomika is saving this spot for something new. Check back soon!',
  },
  flowerLabel: '{kind}: {title}. Show details',
  water: 'The fairy waters it…',
  view: 'View it',
  close: 'Close',
  birdbath: {
    label: 'The birdbath',
    count: '{n} of {total} in bloom',
    all: 'Every flower is in bloom!',
    bloomAll: 'Let them all bloom',
    splash: 'Splash the birdbath',
  },
  gate: {
    title: 'The garden gate',
    text: 'More flowers are planted every season. While they grow, the next page holds the whole story in one scroll.',
    next: 'On to the Resume',
    contact: 'Say hello',
  },
} as const;

/** Words for the keepsake hunt: the note that appears when one is found, and the contents-page seals. */
export const keepsakeHunt = {
  found: '{name} tucked into your book',
  progress: '{n} of {total} keepsakes',
  allFound: 'All seven keepsakes found! A secret page has opened.',
  openFinale: 'Open the last page',
  sealFound: '{name}, found',
  sealMissing: 'A keepsake not found yet',
  dismiss: 'Close',
} as const;

/** Words for the finale, the secret last page (opens once all seven keepsakes are found). */
export const finale = {
  heading: 'The Last Page',
  sealed: {
    title: 'This page is still sealed',
    text: 'Seven keepsakes are hidden in this book. Find them all and the last page will open.',
    progress: 'Found so far: {n} of {total}',
    back: 'Back to the contents',
  },
  lift: 'Lift the endpaper',
  // TODO: Bhoomika's own words. A warm placeholder until then.
  letter: {
    greeting: 'Dear reader,',
    paragraphs: [
      'You found every keepsake: the heart, the acorn, the pearl, the wand, the lily, the quill and the shooting star. That means you wandered through every corner of my little book, and that makes me so happy.',
      'Thank you for your time and your curiosity. If something here made you smile, or you think we could build something together, I would truly love to hear from you.',
    ],
    signOff: 'With love and a little magic,',
    signature: 'Bhoomika',
  },
  keepsakesLabel: 'Your seven keepsakes',
  links: 'Write to me',
  again: {
    button: 'Start the story again',
    confirm: 'This forgets all seven keepsakes, so you can hunt for them again. Start over?',
    yes: 'Yes, start again',
    no: 'Keep them',
  },
  contents: 'Back to the contents',
  professional: 'See the Professional portfolio',
} as const;

/** Lookup helper so chapters can resolve `usedIn` ids to names. */
export const projectById: Readonly<Record<ProjectId, Project>> = Object.fromEntries(projects.map((p) => [p.id, p])) as Record<ProjectId, Project>;
