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
  Award,
  ChevronDown,
  Database,
  Cpu,
  GraduationCap,
  Facebook,
  Instagram,
  MessageCircle,
  Link as LinkIcon,
  Send,
  Sparkles,
  Menu,
  X,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { loadData, saveData, INITIAL_DATA } from './utils/data';
import AdminModal from './components/AdminModal';
import DownloadCVButton from './components/DownloadCVButton';
import { AppData, Skill } from './types';

function App() {
  const [data, setData] = useState<AppData | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initial Data Fetch (Connecting to KV)
  useEffect(() => {
    const initData = async () => {
      try {
        const fetchedData = await loadData();
        setData(fetchedData);
      } catch (error) {
        console.error("Failed to connect to KV", error);
        setData(INITIAL_DATA); // Fallback
      } finally {
        setIsLoading(false);
      }
    };
    initData();
  }, []);

  // Sync state changes to KV
  useEffect(() => {
    if (data && !isLoading) {
      saveData(data);
    }
  }, [data, isLoading]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler to keep URL clean
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setMobileMenuOpen(false);
      }
    }
  };

  if (isLoading || !data) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-100">
         <Loader2 className="w-10 h-10 animate-spin text-cyan-500 mb-4" />
         <p className="text-slate-400 font-mono text-sm animate-pulse">Connecting to Database...</p>
      </div>
    );
  }

  // --- Group Skills Logic ---
  const languages = data.skills.filter(s => s.category === 'Language');
  const libraries = data.skills.filter(s => s.category === 'Library');
  const tools = data.skills.filter(s => s.category === 'Tool' || s.category === 'Soft Skill');

  // --- Animation Variants (Optimized for Mobile) ---
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
        opacity: 1, 
        y: 0, 
        transition: { 
            type: "spring",
            stiffness: 50,
            damping: 20,
            mass: 0.5
        } 
    }
  };

  const containerVar: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-100 font-sans">
      
      {/* --- Ambient Background Effects (Reduced Load on Mobile) --- */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/4 w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-purple-500/10 rounded-full mix-blend-screen filter blur-[40px] md:blur-[100px] animate-blob will-change-transform" />
        <div className="absolute top-1/4 right-1/4 w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-cyan-500/10 rounded-full mix-blend-screen filter blur-[30px] md:blur-[80px] animate-blob animation-delay-2000 will-change-transform" />
        <div className="absolute -bottom-32 left-1/3 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-blue-600/10 rounded-full mix-blend-screen filter blur-[40px] md:blur-[100px] animate-blob animation-delay-4000 will-change-transform" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      {/* --- Navbar --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-white/5 py-3 shadow-lg shadow-black/5' : 'bg-transparent border-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tighter flex items-center gap-2 z-50">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 hover:brightness-110 transition-all cursor-pointer">
              {data.profile.name}<span className="text-white/50 font-light">.dev</span>
            </span>
          </a>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors relative group cursor-pointer"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <div className="flex items-center gap-2 border-l border-white/10 pl-6">
                <DownloadCVButton data={data} variant="icon" />
                <button 
                onClick={() => setIsAdminOpen(true)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all border border-white/5 hover:border-white/20 active:scale-95"
                title="Admin Panel"
                >
                <UserCog className="w-4 h-4" />
                </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3 z-50">
             <DownloadCVButton data={data} variant="icon" />
             <button 
              onClick={() => setIsAdminOpen(true)}
              className="p-2 text-slate-400 hover:text-white active:scale-90 transition-transform"
            >
              <UserCog className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="p-2 text-slate-200 active:scale-90 transition-transform"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute top-full left-0 w-full bg-slate-950/95 backdrop-blur-xl border-b border-white/10 overflow-hidden md:hidden shadow-2xl"
            >
              <div className="p-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-lg font-medium text-slate-300 hover:text-cyan-400 py-3 px-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer block"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AdminModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} data={data} onUpdate={setData} />

      {/* --- Hero Section --- */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="container mx-auto relative z-10">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
             
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold tracking-wide uppercase mb-8 backdrop-blur-sm"
            >
              <Sparkles className="w-3 h-3" />
              <span>Available for Hire</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, type: "spring", stiffness: 50 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 text-slate-100 drop-shadow-lg"
            >
              Building digital <br className="hidden md:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient">
                experiences that matter.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-base md:text-lg text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto"
            >
              I'm {data.profile.name}, a {data.profile.role}. I blend modern web technologies with AI to create intelligent, user-centric applications.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="flex flex-wrap justify-center gap-4 w-full sm:w-auto"
            >
              <a 
                href="#projects" 
                onClick={(e) => handleNavClick(e, '#projects')}
                className="px-8 py-3.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-semibold shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              >
                View Work <ArrowRight className="w-4 h-4" />
              </a>
              
              <a 
                href={data.profile.social.github}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-3.5 bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:border-cyan-500/30 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
              </a>
            </motion.div>

            <motion.a 
                href="#about"
                onClick={(e) => handleNavClick(e, '#about')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 animate-bounce cursor-pointer hidden md:block"
            >
                <ChevronDown className="w-6 h-6" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-16 md:py-24 relative overflow-hidden">
         <div className="container mx-auto px-4 md:px-6">
             <motion.div 
               initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp}
               className="glass-card rounded-2xl p-6 md:p-10 border border-white/10 bg-slate-900/40"
             >
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                    <div className="shrink-0 relative">
                        <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-xl animate-pulse"></div>
                        <img 
                            src={data.profile.avatar || "https://ui-avatars.com/api/?name=Monu&background=0f172a&color=38bdf8&size=200"} 
                            alt="Profile" 
                            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-white/10 relative z-10 shadow-2xl shadow-cyan-500/10" 
                        />
                    </div>
                    
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold text-slate-100 mb-4">About Me</h2>
                        <p className="text-slate-400 text-lg leading-relaxed mb-6">
                            {data.profile.bio}
                        </p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-3">
                             <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2 text-sm text-cyan-300">
                                <Code2 className="w-4 h-4" /> <span>Developer</span>
                             </div>
                             <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2 text-sm text-purple-300">
                                <Brain className="w-4 h-4" /> <span>AI Enthusiast</span>
                             </div>
                             <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2 text-sm text-blue-300">
                                <Terminal className="w-4 h-4" /> <span>Problem Solver</span>
                             </div>
                        </div>
                    </div>
                </div>
             </motion.div>
         </div>
      </section>

      {/* --- Grouped Skills Section --- */}
      <section id="skills" className="py-16 md:py-24 bg-slate-900/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
             <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-2">Technical Skills</h2>
                <p className="text-slate-400">The tools and technologies I use to build.</p>
             </div>
          </div>

          <motion.div 
             initial="hidden" whileInView="visible" viewport={{once: true, margin: "-50px"}} variants={containerVar}
             className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
             <SkillCard title="Languages" icon={Code2} skills={languages} color="text-cyan-400" delay={0} />
             <SkillCard title="Libraries & Frameworks" icon={Database} skills={libraries} color="text-purple-400" delay={0.1} />
             <SkillCard title="Tools & Concepts" icon={Terminal} skills={tools} color="text-blue-400" delay={0.2} />
          </motion.div>
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Featured Projects</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {data.projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 50 }}
                className="group glass-card rounded-xl overflow-hidden border border-white/10 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10 flex flex-col will-change-transform"
              >
                {/* Image Area */}
                <div className="h-56 overflow-hidden relative border-b border-white/5 bg-slate-800">
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out" 
                      loading="lazy"
                    />
                </div>

                {/* Content Area */}
                <div className="p-6 md:p-8 flex flex-col flex-1">
                   <h3 className="text-2xl font-bold text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                   
                   <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-1">
                     {project.description}
                   </p>
                   
                   <div className="space-y-6">
                       {/* Tech Stack Chips */}
                       <div className="flex flex-wrap gap-2">
                          {project.tags.map(tag => (
                              <span key={tag} className="text-xs font-medium text-slate-300 px-2.5 py-1 bg-white/5 rounded-md border border-white/10">
                                  {tag}
                              </span>
                          ))}
                       </div>

                       {/* CTA Buttons */}
                       <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                            <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-cyan-600/10 text-cyan-400 hover:bg-cyan-600 hover:text-white border border-cyan-500/20 hover:border-cyan-500 transition-all text-sm font-semibold active:scale-95">
                                Live Demo <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10 transition-all text-sm font-semibold active:scale-95">
                                Source Code <Github className="w-3.5 h-3.5" />
                            </a>
                       </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Education & Certificates Grid --- */}
      <section id="education" className="py-16 md:py-24 bg-slate-900/30">
         <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
                
                {/* Education Timeline */}
                <div>
                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-slate-100">
                        <GraduationCap className="w-6 h-6 text-cyan-400" /> Education History
                    </h3>
                    <div className="space-y-4">
                        {(data.education || []).map((edu, idx) => (
                            <motion.div 
                                key={edu.id}
                                initial={{opacity: 0, x: -20}} whileInView={{opacity: 1, x: 0}} viewport={{once: true, margin: "-50px"}} transition={{delay: idx*0.1, type: "spring"}}
                                className="glass-card p-5 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-colors flex justify-between items-center group"
                            >
                                <div>
                                    <h4 className="text-lg font-bold text-slate-200 group-hover:text-cyan-300 transition-colors">{edu.institution}</h4>
                                    <p className="text-slate-400 text-sm mt-1">{edu.degree}</p>
                                </div>
                                <div className="text-right">
                                    <span className="block text-xl font-bold text-slate-500 group-hover:text-cyan-400/80 transition-colors">{edu.year}</span>
                                    {edu.description && <span className="text-xs text-slate-600 bg-slate-900/50 px-2 py-0.5 rounded uppercase tracking-wide">{edu.description}</span>}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Certificates Grid */}
                <div>
                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-slate-100">
                        <Award className="w-6 h-6 text-purple-400" /> Certifications
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {data.certificates.map((cert, idx) => (
                            <motion.div
                                key={cert.id}
                                initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true, margin: "-50px"}} transition={{delay: idx*0.1, type: "spring"}}
                                className="glass-card p-5 rounded-xl border border-white/5 hover:border-purple-500/30 transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between h-full"
                            >
                                <div className="mb-4">
                                    <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 mb-3">
                                        <Award className="w-5 h-5" />
                                    </div>
                                    <h4 className="font-bold text-slate-200 text-sm leading-tight">{cert.title}</h4>
                                </div>
                                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                    <span className="text-xs text-slate-500">{cert.issuer}</span>
                                    <span className="text-xs font-mono text-purple-400/80">{cert.date}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
         </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-16 md:py-24 relative">
        <div className="container mx-auto px-4 md:px-6">
            <motion.div 
                initial="hidden" whileInView="visible" viewport={{once: true, margin: "-50px"}} variants={fadeInUp}
                className="max-w-4xl mx-auto text-center"
            >
                <h2 className="text-4xl font-bold mb-4 text-slate-100">Let's work together</h2>
                <p className="text-slate-400 mb-10 max-w-xl mx-auto">Have a project in mind or just want to say hi? I'm always open to discussing new projects and creative ideas.</p>

                <div className="glass-card p-1 rounded-2xl inline-flex flex-wrap justify-center gap-2 bg-slate-900/50 backdrop-blur-md">
                     <ContactLink href={`mailto:${data.profile.social.email}`} icon={Mail} label="Email Me" />
                     <ContactLink href={data.profile.social.linkedin} icon={Linkedin} label="LinkedIn" />
                     <ContactLink href={data.profile.social.github} icon={Github} label="GitHub" />
                     <ContactLink href={data.profile.social.instagram} icon={Instagram} label="Instagram" />
                </div>

                <div className="mt-16 glass-card p-8 md:p-10 rounded-2xl border border-white/10 text-left max-w-2xl mx-auto">
                    <form className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input type="text" className="w-full bg-slate-950/50 border border-white/10 rounded-lg p-3 text-base text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-600" placeholder="Name" />
                            <input type="email" className="w-full bg-slate-950/50 border border-white/10 rounded-lg p-3 text-base text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-600" placeholder="Email" />
                        </div>
                        <textarea rows={4} className="w-full bg-slate-950/50 border border-white/10 rounded-lg p-3 text-base text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-all resize-none placeholder:text-slate-600" placeholder="Tell me about your project..."></textarea>
                        <button type="button" className="w-full py-3.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-bold shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 active:scale-95">
                            Send Message <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-8 border-t border-white/5 bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4">
                <div className="text-slate-500 text-sm">
                © {new Date().getFullYear()} Monu. All rights reserved.
                </div>
            </div>
            
            <div className="flex gap-6 text-sm font-medium text-slate-400">
                <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="hover:text-white transition-colors cursor-pointer">About</a>
                <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="hover:text-white transition-colors cursor-pointer">Projects</a>
                <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="hover:text-white transition-colors cursor-pointer">Contact</a>
            </div>

            <div className="flex gap-4">
               {[
                 { icon: Github, link: data.profile.social.github },
                 { icon: Linkedin, link: data.profile.social.linkedin },
                 { icon: Mail, link: `mailto:${data.profile.social.email}` }
               ].map((item, idx) => (
                   item.link && (
                    <a key={idx} href={item.link} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors">
                        <item.icon className="w-4 h-4" />
                    </a>
                   )
               ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Helper Components ---

const SkillCard = ({ title, icon: Icon, skills, color, delay = 0 }: { title: string, icon: any, skills: Skill[], color: string, delay?: number }) => (
    <motion.div 
        variants={{hidden: {opacity: 0, y: 30}, visible: {opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 }}}} 
        className="glass-card rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-colors h-full flex flex-col will-change-transform"
    >
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
            <div className={`p-2 rounded-lg bg-white/5 ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-200">{title}</h3>
        </div>
        <div className="flex flex-col gap-3">
            {skills.map(skill => (
                <div key={skill.id} className="flex items-center justify-between group">
                    <span className="text-slate-300 font-medium text-sm group-hover:text-white transition-colors">{skill.name}</span>
                    <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                            className={`h-full rounded-full ${color.replace('text-', 'bg-')} opacity-60 group-hover:opacity-100 transition-opacity`} 
                            style={{width: `${skill.level}%`}}
                        ></div>
                    </div>
                </div>
            ))}
            {skills.length === 0 && <span className="text-slate-600 text-sm italic">No skills listed</span>}
        </div>
    </motion.div>
);

const ContactLink = ({ href, icon: Icon, label }: { href?: string, icon: any, label: string }) => {
    if (!href) return null;
    return (
        <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-transparent hover:bg-white/5 text-slate-300 hover:text-white border border-transparent hover:border-white/10 transition-all active:scale-95">
            <Icon className="w-4 h-4" />
            <span className="font-medium">{label}</span>
        </a>
    )
}

export default App;