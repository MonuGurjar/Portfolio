import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  Brain, 
  Terminal, 
  UserCog, 
  ExternalLink,
  Instagram,
  Send,
  Sparkles,
  Menu,
  Award,
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { loadData, saveData, INITIAL_DATA } from './utils/data';
import AdminModal from './components/AdminModal';
import DownloadCVButton from './components/DownloadCVButton';
import { AppData, Skill, Project, Certificate } from './types';

// --- Layout Components ---

const SectionWrapper: React.FC<{ children: React.ReactNode, id: string }> = ({ children, id }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, scale: 0.99 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: "-100px" }}
    animate={{ y: [0, -10, 0] }}
    transition={{ 
      opacity: { duration: 1 },
      y: { duration: 12, repeat: Infinity, ease: "easeInOut", delay: Math.random() * 5 } 
    }}
    className="relative z-10"
  >
    {children}
  </motion.section>
);

const SkillModule: React.FC<{ title: string, icon: any, skills: Skill[], color: string }> = ({ title, icon: Icon, skills, color }) => (
  <div className="glass-panel glass-panel-hover p-8 rounded-[2rem] transition-all duration-500 group">
    <div className={`w-12 h-12 rounded-xl bg-${color}-500/10 flex items-center justify-center text-${color}-400 mb-6 border border-${color}-500/20 group-hover:scale-105 group-hover:bg-${color}-500/20 transition-all duration-500`}>
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold mb-6 text-white tracking-tight text-glow">{title}</h3>
    <div className="space-y-5">
      {skills.map(skill => (
        <div key={skill.id}>
          <div className="flex justify-between text-[9px] font-black uppercase tracking-[0.2em] mb-1.5 text-slate-400 group-hover:text-white transition-colors">
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>
          <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              transition={{ duration: 2, ease: "circOut" }}
              className={`h-full bg-gradient-to-r from-transparent via-${color}-500/50 to-${color}-400`}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProjectCell: React.FC<{ project: Project }> = ({ project }) => (
  <motion.div 
    whileHover={{ y: -6, scale: 1.005 }}
    className="glass-panel glass-panel-hover rounded-[2.5rem] overflow-hidden group transition-all duration-500"
  >
    <div className="h-64 relative overflow-hidden bg-slate-950/60">
      <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-60 transition-all duration-1000 group-hover:scale-105 group-hover:opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#010409] via-transparent to-transparent opacity-60" />
      <div className="absolute top-6 left-6 flex flex-wrap gap-2">
        {project.tags.map(tag => (
          <span key={tag} className="px-3 py-1.5 glass-panel rounded-full text-[8px] font-black uppercase tracking-[0.1em] text-white/90 shadow-2xl backdrop-blur-3xl">{tag}</span>
        ))}
      </div>
    </div>
    <div className="p-8">
      <h3 className="text-2xl font-black mb-3 text-white group-hover:text-cyan-400 transition-colors duration-500 text-glow">{project.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-8 font-light line-clamp-2">{project.description}</p>
      <div className="flex gap-3">
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex-1 py-4 bg-white text-[#010409] rounded-2xl font-black text-[10px] uppercase tracking-widest text-center hover:bg-cyan-400 hover:text-white transition-all duration-500 shadow-[0_10px_30px_rgba(255,255,255,0.1)]">Execute Project</a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-4 glass-panel rounded-2xl text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-500"><Github className="w-5 h-5" /></a>
        )}
      </div>
    </div>
  </motion.div>
);

const CertificateCard: React.FC<{ certificate: Certificate }> = ({ certificate }) => (
  <motion.div 
    whileHover={{ y: -4, scale: 1.01 }}
    className="glass-panel p-6 rounded-3xl flex items-center gap-6 group glass-panel-hover"
  >
    <div className="w-16 h-16 rounded-2xl glass-panel p-1 shrink-0 overflow-hidden flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-cyan-500/30 transition-colors">
      {certificate.logo ? (
        <img src={certificate.logo} alt={certificate.issuer} className="w-full h-full object-contain" />
      ) : (
        <Award className="w-8 h-8 text-cyan-400 opacity-50" />
      )}
    </div>
    <div className="flex-1 min-w-0">
      <h3 className="text-lg font-bold text-white mb-1 truncate group-hover:text-cyan-400 transition-colors">{certificate.title}</h3>
      <div className="flex items-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest font-black">
        <span>{certificate.issuer}</span>
        <span className="w-1 h-1 bg-white/20 rounded-full" />
        <span>{certificate.date}</span>
      </div>
    </div>
    {certificate.link && (
      <a href={certificate.link} target="_blank" rel="noopener noreferrer" className="p-3 glass-panel rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all">
        <ExternalLink className="w-4 h-4" />
      </a>
    )}
  </motion.div>
);

const SocialCell: React.FC<{ href: string | undefined, icon: any, label: string }> = ({ href, icon: Icon, label }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="glass-panel p-6 rounded-[2rem] flex flex-col items-center gap-3 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
    <Icon className="w-6 h-6 text-cyan-400 group-hover:scale-105 transition-transform" />
    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-white">{label}</span>
  </a>
);

function App() {
  const [data, setData] = useState<AppData | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const initData = async () => {
      try {
        const fetchedData = await loadData();
        setData(fetchedData);
      } catch (error) {
        setData(INITIAL_DATA);
      } finally {
        setTimeout(() => setIsLoading(false), 1200);
      }
    };
    initData();
  }, []);

  useEffect(() => {
    if (data && !isLoading) {
      saveData(data);
    }
  }, [data, isLoading]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = ['home', 'about', 'skills', 'projects', 'certificates', 'contact'];
      const scrollPos = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.getElementById(href.substring(1));
      if (element) {
        window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
        setMobileMenuOpen(false);
      }
    }
  };

  if (isLoading || !data) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#010409] flex flex-col items-center justify-center">
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} className="w-20 h-20 relative flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-cyan-500 rounded-full animate-ping opacity-10" />
          <div className="w-12 h-12 border-2 border-t-cyan-500 border-white/5 rounded-full animate-spin" />
        </motion.div>
        <p className="mt-8 text-cyan-400 font-mono tracking-[0.3em] text-[10px] uppercase animate-pulse">Syncing interface...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      
      {/* Dynamic Nebula Background */}
      <div className="fixed inset-0 pointer-events-none z-[-5]">
        <motion.div 
          animate={{ x: [0, 60, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-5%] left-[-5%] w-[50%] h-[50%] bg-cyan-900/10 rounded-full blur-[140px]" 
        />
        <motion.div 
          animate={{ x: [0, -80, 0], y: [0, 40, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[140px]" 
        />
      </div>

      {/* Floating Header */}
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 transition-all duration-700 ${scrolled ? 'top-2' : 'top-6'}`}>
        <div className={`flex items-center justify-between transition-all duration-700 rounded-[2rem] ${scrolled ? 'glass-panel px-8 py-3' : 'bg-transparent px-2'}`}>
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="group flex items-center gap-2.5">
             <div className="w-8 h-8 glass-panel rounded-lg flex items-center justify-center group-hover:border-cyan-500 transition-colors">
               <span className="font-black text-cyan-400 text-sm">M</span>
             </div>
             <span className="text-lg font-black tracking-tight text-white group-hover:text-cyan-400 transition-colors uppercase">
               {data.profile.name}
             </span>
          </a>
          
          <div className="hidden md:flex items-center gap-0.5">
            {['Home', 'About', 'Skills', 'Projects', 'Certificates', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, `#${item.toLowerCase()}`)}
                className={`px-5 py-2 text-[9px] font-black uppercase tracking-[0.2em] transition-all rounded-full relative group ${activeSection === item.toLowerCase() ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <motion.div layoutId="nav-pill" className="absolute inset-0 glass-panel !bg-white/5 rounded-full -z-10" />
                )}
              </a>
            ))}
            <div className="ml-4 pl-4 border-l border-white/5 flex items-center gap-2">
                <DownloadCVButton data={data} variant="icon" />
                <button onClick={() => setIsAdminOpen(true)} className="p-2 glass-panel rounded-full text-slate-400 hover:text-cyan-400 transition-all"><UserCog className="w-3.5 h-3.5" /></button>
            </div>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2.5 glass-panel rounded-xl text-slate-200"><Menu className="w-5 h-5" /></button>
        </div>
      </nav>

      <AdminModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} data={data} onUpdate={setData} />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative px-6">
        <div className="max-w-4xl w-full text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass-panel text-cyan-400 text-[9px] font-black uppercase tracking-[0.3em] mb-10"
          >
            <Sparkles className="w-3 h-3 animate-pulse" /> Available for Hire
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-[6.5rem] font-black leading-[0.95] mb-8 tracking-tighter"
          >
            <span className="block text-white opacity-10">PYTHON</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-500 text-reflect">ENGINEER.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-slate-400 text-base md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          >
            {data.profile.role} specializing in data-driven systems and high-performance interfaces.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-5"
          >
            <a href="#projects" className="px-10 py-5 bg-white text-[#010409] rounded-2xl font-black text-[9px] uppercase tracking-[0.2em] transition-all hover:scale-105 hover:bg-cyan-400 hover:text-white shadow-xl shadow-white/5">Explore Archive</a>
            <DownloadCVButton data={data} variant="primary" className="rounded-2xl !px-10 !py-5 !bg-transparent glass-panel !text-[9px] !font-black !uppercase !tracking-[0.2em]" />
          </motion.div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-5xl mx-auto px-6 space-y-32 pb-48">
        
        {/* Biography Section */}
        <SectionWrapper id="about">
          <div className="glass-panel p-10 md:p-14 rounded-[3rem] flex flex-col md:flex-row gap-12 items-center glass-panel-hover">
            <div className="w-44 h-44 md:w-56 md:h-56 rounded-[2rem] glass-panel p-1.5 shrink-0 relative group">
               <div className="w-full h-full rounded-[1.8rem] overflow-hidden">
                 <img src={data.profile.avatar} alt="Profile" className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" />
               </div>
               <div className="absolute inset-0 rounded-[2rem] border border-white/10 pointer-events-none" />
            </div>
            <div className="flex-1">
               <div className="flex items-center gap-3 mb-6">
                 <div className="h-[1.5px] w-10 bg-cyan-500" />
                 <span className="text-cyan-400 text-[9px] font-black uppercase tracking-[0.4em]">Identity Profile</span>
               </div>
              <h2 className="text-4xl font-black mb-6 text-white tracking-tighter">The Visionary.</h2>
              <p className="text-base text-slate-400 leading-relaxed mb-10 font-light">{data.profile.bio}</p>
              <div className="grid grid-cols-2 gap-3">
                 {['Data Analysis', 'Web Logic', 'ML Systems', 'React UI'].map(tag => (
                   <div key={tag} className="glass-panel p-3.5 rounded-xl flex items-center gap-2.5 group">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 group-hover:scale-125 transition-transform" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-slate-300 group-hover:text-white">{tag}</span>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* Skill Repository */}
        <SectionWrapper id="skills">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 text-white tracking-tighter">Skill Repository</h2>
            <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.4em]">Hardware & Software Stack</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SkillModule title="Linguistic" icon={Terminal} skills={data.skills.filter(s => s.category === 'Language')} color="cyan" />
            <SkillModule title="Intelligence" icon={Brain} skills={data.skills.filter(s => s.category === 'Library')} color="purple" />
            <SkillModule title="Infrastructure" icon={Code2} skills={data.skills.filter(s => s.category === 'Tool' || s.category === 'Soft Skill')} color="blue" />
          </div>
        </SectionWrapper>

        {/* Project Archive */}
        <SectionWrapper id="projects">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-black mb-2 text-white tracking-tighter">Archive 01</h2>
              <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.4em]">Validated System Deployments</p>
            </div>
            <a href={data.profile.social.github} target="_blank" rel="noopener noreferrer" className="px-6 py-3 glass-panel rounded-full text-[9px] font-black uppercase tracking-widest text-cyan-400 hover:bg-cyan-500 hover:text-white transition-all">
              Request Full Access
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.projects.map((project) => (
              <ProjectCell key={project.id} project={project} />
            ))}
          </div>
        </SectionWrapper>

        {/* Certificates Section */}
        <SectionWrapper id="certificates">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4 text-white tracking-tighter">Certifications</h2>
            <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.4em]">Validated Expertise</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.certificates.map((cert) => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        </SectionWrapper>

        {/* Contact Module - Compacted */}
        <SectionWrapper id="contact">
          <div className="glass-panel rounded-[3rem] p-8 md:p-12 relative overflow-hidden text-center group max-w-4xl mx-auto border border-white/5">
            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-cyan-500/5 blur-[100px] -z-10 group-hover:bg-cyan-500/10 transition-colors duration-1000" />
            <h2 className="text-3xl md:text-5xl font-black mb-8 text-white tracking-tighter text-reflect uppercase">Transmit Signal</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
               <SocialCell href={`mailto:${data.profile.social.email}`} icon={Mail} label="Email" />
               <SocialCell href={data.profile.social.linkedin} icon={Linkedin} label="Network" />
               <SocialCell href={data.profile.social.instagram} icon={Instagram} label="Social" />
               <SocialCell href={data.profile.social.github} icon={Github} label="Code" />
            </div>
            <form className="max-w-xl mx-auto space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <input type="text" placeholder="Designation Name" className="w-full glass-panel !bg-white/5 p-4 rounded-xl outline-none focus:border-cyan-500 focus:bg-white/10 transition-all font-light text-sm border-white/5" />
                 <input type="email" placeholder="Return Address" className="w-full glass-panel !bg-white/5 p-4 rounded-xl outline-none focus:border-cyan-500 focus:bg-white/10 transition-all font-light text-sm border-white/5" />
               </div>
               <textarea rows={3} placeholder="Transmission Content" className="w-full glass-panel !bg-white/5 p-4 rounded-xl outline-none focus:border-cyan-500 focus:bg-white/10 transition-all font-light text-sm resize-none border-white/5" />
               <button className="w-full py-4 bg-white text-[#010409] rounded-xl font-black text-sm hover:bg-cyan-400 hover:text-white transition-all duration-500 shadow-xl uppercase tracking-[0.15em]">Send Transmission</button>
            </form>
          </div>
        </SectionWrapper>

      </div>

      <footer className="py-12 border-t border-white/5 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-3xl -z-10" />
        <p className="text-slate-600 text-[8px] font-black uppercase tracking-[0.6em] text-glow">
          Hardware Verified &bull; Monu &bull; 2026 Space Ops
        </p>
      </footer>
    </div>
  );
}

export default App;