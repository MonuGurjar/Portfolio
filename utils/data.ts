import { AppData } from '../types';

export const INITIAL_DATA: AppData = {
  profile: {
    name: "Monu",
    role: "B.Tech CSE Student",
    bio: "Passionate B.Tech Computer Science student with a strong foundation in Python and Web Development. Skilled in leveraging AI tools like Copilot and building data-driven applications with NumPy and Pandas. Constantly solving problems and learning new technologies.",
    social: {
      github: "https://github.com/MonuGurjar",
      linkedin: "https://linkedin.com",
      email: "Monu.Gurjar@aol.com",
      instagram: "https://instagram.com/m0nugurjar",
      facebook: "https://facebook.com/m0nugurjar",
      whatsapp: "https://wa.me/917375891283",
      telegram: "https://t.me/He_Wh0Remains",
      snapchat: "https://snapchat.com/add/m0nu_gurjar",
      pinterest: "https://pinterest.com/m0nugurjar"
    }
  },
  skills: [
    { id: '1', name: 'Python', category: 'Language', level: 90 },
    { id: '2', name: 'TypeScript/JS', category: 'Language', level: 85 },
    { id: '3', name: 'NumPy', category: 'Library', level: 80 },
    { id: '4', name: 'Pandas', category: 'Library', level: 80 },
    { id: '5', name: 'TensorFlow', category: 'Library', level: 65 },
    { id: '6', name: 'PyTorch', category: 'Library', level: 60 },
    { id: '7', name: 'React', category: 'Library', level: 85 },
    { id: '8', name: 'GitHub Copilot', category: 'Tool', level: 95 },
    { id: '9', name: 'Prompt Engineering', category: 'Tool', level: 90 },
    { id: '10', name: 'Problem Solving', category: 'Soft Skill', level: 90 },
  ],
  projects: [
    {
      id: '1',
      title: 'Russia Study Counselling Platform',
      description: 'Solved the complexity of international university applications. A comprehensive platform featuring university comparisons, automated document guidance, and application tracking.',
      tags: ['React', 'Python', 'Web Dev'],
      image: 'https://picsum.photos/seed/russia/600/400',
      link: 'https://med-russia.vercel.app/',
      github: 'https://github.com/MonuGurjar/MedRussia'
    },
    {
      id: '2',
      title: 'AI Data Analyzer',
      description: 'Automates complex dataset visualization using Pandas and NumPy. Features AI-assisted insight generation to help users understand data trends instantly.',
      tags: ['Python', 'Pandas', 'Data Science'],
      image: 'https://picsum.photos/seed/data/600/400'
    }
  ],
  certificates: [
    {
      id: '1',
      title: 'Frontend Developer Professional',
      issuer: 'Meta / Coursera',
      date: '2023-11-15',
    },
    {
      id: '2',
      title: 'GitHub Copilot Certified',
      issuer: 'GitHub',
      date: '01-01-2026',
    }
  ],
  education: [
    {
      id: '1',
      institution: 'Sharda University',
      degree: 'B.Tech CSE',
      year: '2023 - 2028',
      description: 'Currently Pursuing'
    },
    {
      id: '2',
      institution: 'Shiv Jyoti School',
      degree: 'Higher Secondary (12th)',
      year: '2022',
      description: 'Completed'
    },
    {
      id: '3',
      institution: "St. Peter's Sr. Sec. School, Bharatpur",
      degree: 'Secondary (10th)',
      year: '2020',
      description: 'Completed'
    }
  ]
};

const STORAGE_KEY = 'portfolio_kv_store_v1';
const SIMULATED_LATENCY = 800; // ms

// Simulate an async KV Store fetch
export const loadData = async (): Promise<AppData> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, SIMULATED_LATENCY));
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : INITIAL_DATA;
  } catch (e) {
    console.error("KV Read Error", e);
    return INITIAL_DATA;
  }
};

// Simulate an async KV Store write
export const saveData = async (data: AppData): Promise<boolean> => {
  // Optimistic update in local storage, but async interface
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error("KV Write Error", e);
    return false;
  }
};