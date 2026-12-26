export const profile = {
  name: 'Jessen Ramadeksa Allen',
  role: 'AI Prompter and Computer Science Graduate',
  email: 'jessenallenn@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jessenallen/',
  about:
    'AI Prompter and Computer Science graduate passionate about generative AI, creative technology, and digital innovation, with a background in web development, machine learning, and NLP.',
};

export const education = {
  institution: 'Universitas Lampung',
  degree: 'Bachelor of Computer Science',
  dates: 'Aug 2022 – Mar 2026',
  gpa: '3.74',
  highlights: [
    'Co-authored a paper on Transformer-based NLP for black campaign detection, corresponding author (under review, SINTA 2 journal)',
    '3rd place, university poetry reading competition (2026)',
    'Contributed to a Village Profile Book registered with the Indonesian Copyright Office (2025)',
    'Project manager of an e-learning web app for the CS Project Showcase (2025)',
    'Brand Ambassador, English Society Unila (2024)',
  ],
};

export const experience = [
  {
    company: 'Vidio',
    logo: 'vidio.png',
    role: 'AI Prompter, Product AI',
    dates: 'Aug 2026 – Present',
    location: 'Central Jakarta, on-site',
    details: [
      'Develop and refine AI prompts for image, video, audio, captions, and social media creative assets.',
      'Generate AI visuals using Nano Banana Pro, Nano Banana 2.1, Nano Banana 3 & Seedream 5 Pro & AI videos using Seedance 2.0 Fast, Seedance 2.5, Omni Flash 1.1, Omni Flash 1.2 and Veo 3.1 Fast.',
      'Create creative alternatives and visual references based on briefs while maintaining character, visual, and campaign consistency.',
      'Collaborate with creative, editing, social media, and production teams to develop AI-driven content and short-form video concepts.',
      'Iterate and quality-check AI outputs for visual coherence, typography, anatomy, facial consistency, and brand alignment.',
      'Document prompts, tools, settings, and outputs to support efficient and reproducible AI workflows.',
    ],
  },
  {
    company: 'Emtek (PT Elang Mahkota Teknologi Tbk)',
    logo: 'emtek.png',
    role: 'Social Media Creative & Strategist',
    dates: 'Aug 2026 – Present',
    location: 'Central Jakarta, hybrid',
    socialLink: 'https://www.instagram.com/elevorastudios_official?dlrf=NGVpaXJ5anltNTN1&utm_source=qr',
    details: [
      'Developed and led Elevora’s social media strategy, content roadmap, and creative direction from the ground up, generating 483.7K+ views and reaching 93K+ unique viewers within 30 days.',
      'Initiated and managed creative content collaborations with @da_cintaofficial and national broadcasters, including Indosiar and Mentari TV, achieving up to 123K+ views on a single post.',
      'Managed end-to-end content production, from ideation, visual storytelling, and copywriting to publishing and audience engagement.',
      'Monitored content performance and audience insights to evaluate results and refine social media strategies.',
    ],
  },
  {
    company: 'Berbingkai Studio',
    logo: 'berbingkai.png',
    role: 'Photo Editor',
    dates: 'Sep 2025 – Jun 2026',
    location: 'Freelance, remote',
    details: [
      'Retouched and enhanced photos through color correction, color grading, lighting adjustments, and image sharpening.',
      'Delivered high-quality edited images that met client requirements while maintaining visual consistency and attention to detail.',
      'Managed multiple editing projects efficiently, ensuring timely delivery and client satisfaction.',
      'Designed engaging social media feed content aligned with brand identity and visual guidelines.',
    ],
  },
  {
    company: 'PT Bukit Asam Tbk',
    logo: 'bukitasam.png',
    role: 'Application Development & Services/EIS',
    dates: 'Jun – Aug 2025',
    location: 'Internship, South Sumatra',
    details: [
      'Developed the frontend of the CISEA Dewatering Pump Module using Angular 10.2.3 and Node.js 14 to deliver a responsive and user-friendly interface.',
      'Implemented key features, including a real-time dashboard, device monitoring, alarm management, and remote command control.',
      'Integrated RESTful APIs to display real-time operational data and ensure accurate system monitoring.',
      'Collaborated with the EIS team using the Agile Prototyping methodology to develop and continuously improve application features.',
    ],
  },
  {
    company: 'Universitas Lampung',
    logo: 'unila.png',
    role: 'Head Assistant Lecturer, Information Systems Analysis and Design',
    dates: 'Feb – Jun 2025',
    location: 'Part-time',
    details: [
      'Coordinated the Teaching Assistant team for the Information Systems Analysis and Design course, ensuring effective communication and smooth practical sessions.',
      'Mentored and guided students through 16 practical sessions covering systems analysis, UML, and information systems design.',
      'Developed practical modules, evaluated assignments, and provided constructive feedback to support student learning and academic performance.',
    ],
  },
  {
    company: 'UKM-U ESo Unila',
    logo: 'eso.png',
    role: 'Staff Public Relations & Content Creator',
    dates: 'Aug 2023 – Dec 2024',
    location: '',
    details: [
      'Worked as a copywriter, crafting clear and persuasive social media messages.',
      'Created educational content, including articles, scripts, and visual materials that simplify complex concepts.',
      'Produced teasers, event documentation, video recaps, and live reports, and maintained connections with alumni.',
    ],
  },
];

export const projects = [
  {
    name: 'PICKONE',
    category: 'Apps & web',
    dates: 'Dec 2026',
    image: 'pickone.png',
    description:
      'decision-making web app with weighted criteria, smart scoring, decision tree, what-if simulation, history, live charts.',
    technologies:
      'Next.js, React, TypeScript, Tailwind, Motion, Zustand, Recharts, React Flow',
    link: 'https://p1ckone.vercel.app/',
  },
  {
    name: 'Black Campaign Detection',
    category: 'AI & data',
    dates: 'Nov 2025 – Mar 2026',
    image: 'black-campaign-detection.png',
    description:
      'fine-tuned BERT classifying defamatory and misleading social media content, 2024 Indonesian election case study',
    technologies: 'Python, PyTorch, Hugging Face Transformers, NLP, BERT, RoBERTa',
    link: 'https://github.com/JessenRamadeksaAllen/Performance-Analysis-Transformer-Models-on-Black-Campaign-Detection',
  },
  {
    name: 'Employee Attrition Prediction',
    category: 'AI & data',
    dates: 'Aug – Dec 2025',
    image: 'employee-attrition.png',
    description:
      'EDA and Random Forest, deployed as a web app with dashboards and a prediction tool',
    technologies: 'Python, Scikit-learn, Pandas, NumPy',
    link: 'https://attrition-app-newest-chen.up.railway.app/',
  },
  {
    name: 'Renalist',
    category: 'Apps & web',
    dates: 'Nov – Dec 2024',
    image: 'renalist.png',
    description:
      'nutrition app for CKD patients: BMI, protein needs, low-potassium menus',
    technologies: 'Flutter, Dart, Firebase, REST API',
    link: '',
  },
  {
    name: 'NAPAS.IN',
    category: 'Apps & web',
    dates: 'May – Jun 2024',
    image: 'napasin.png',
    description: 'app to gradually and safely train breathing capacity',
    technologies: 'Android, Kotlin, Jetpack Compose',
    link: '',
  },
  {
    name: 'Wheelz',
    category: 'Apps & web',
    dates: 'Feb – Jun 2024',
    image: 'wheelz.png',
    description:
      'vehicle rental management: inventory, reservations, maintenance, customers, reports',
    technologies: 'HTML, CSS, Tailwind, JavaScript, PHP, MySQL',
    link: '',
  },
];

export const aiPrompterVideos = [
  { title: 'The Twelft Chest', thumbnail: 'thetwelftchest.png', link: 'https://www.vidio.com/watch/9772714-the-twelfth-chest-sema12ak-jessen-ramadeksa-allen' },
  { title: 'Magic 5: The Animation X Indomilk Kids', thumbnail: 'ep1.jpg', link: 'https://www.instagram.com/share/OPF86XmFh' },
  { title: 'Magic 5: The Animation X Indomilk Kids', thumbnail: 'ep2.png', link: 'https://www.instagram.com/share/M-523IbOP' },
  { title: 'Credit Title Chick N Chik', thumbnail: 'creditcnc.png', link: 'https://www.vidio.com/premier/14243/chick-n-chik' },
  { title: 'Video 05', thumbnail: '', link: '' },
  { title: 'Video 06', thumbnail: '', link: '' },
  { title: 'Video 07', thumbnail: '', link: '' },
  { title: 'Video 08', thumbnail: '', link: '' },
];

export const volunteering = [
  {
    role: 'AI Club Hangout 2.0 Facilitator',
    organization: 'BytePlus x Vidio',
    dates: 'Dec 2026',
    details:
      'guided beginners in AI video generation with Vidiogen and led creative challenges',
  },
  {
    role: 'AI Video Makers & MV Crew',
    organization: 'Vidio',
    dates: 'Oct – Nov 2026',
    details:
      '5 anniversary videos, 2 for Wadiono Cup, Vidio Awards production, event-day playback',
  },
  {
    role: 'AI Product Ambassador',
    organization: 'Vidio',
    dates: 'Oct 2026',
    details: 'introduced Vidiogen at Binus Career Connect Job Fair',
  },
];

export const skills = [
  {
    category: 'Programming',
    items: ['Python', 'Java'],
  },
  {
    category: 'Web Development',
    items: ['Angular', 'Laravel', 'Node.js', 'HTML/CSS', 'RESTful APIs'],
  },
  {
    category: 'Data Science & AI',
    items: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Transformer Models',
      'Model Evaluation',
      'AI Prompt Engineering',
    ],
  },
  {
    category: 'Generative AI Tools',
    items: [
      'Nano Banana Pro 2.1',
      'Nano Banana 3',
      'Seedream 5 Pro',
      'Seedance 2.0 Fast',
      'Seedance 2.5',
      'Omni Flash 1.1',
      'Omni Flash 1.2',
      'Veo 3.1 Fast',
    ],
  },
  {
    category: 'Data Visualization & Tools',
    items: ['Looker Studio', 'Dashboard Development', 'Docker', 'Git/GitHub'],
  },
  {
    category: 'UI/UX & Multimedia',
    items: ['Figma', 'Canva', 'Adobe Lightroom', 'Video Editing'],
  },
  {
    category: 'Social Media & Content',
    items: ['Social Media Strategy', 'Content Planning', 'Creative Direction', 'Copywriting', 'Content Creation'],
  },
];

export const certifications = ['HTML', 'Java Foundation'];
