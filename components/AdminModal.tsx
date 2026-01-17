import React, { useState, useEffect } from 'react';
import { X, Plus, Save, Trash2, Pencil, Lock, AlertCircle, Check, User } from 'lucide-react';
import { AppData, Skill, Project, Certificate, Education } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: AppData;
  onUpdate: (newData: AppData) => void;
}

const AdminModal: React.FC<AdminModalProps> = ({ isOpen, onClose, data, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'skills' | 'projects' | 'certificates' | 'education'>('profile');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passKey, setPassKey] = useState('');
  const [authError, setAuthError] = useState('');

  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [profileForm, setProfileForm] = useState(data.profile);
  const [newSkill, setNewSkill] = useState<Partial<Skill>>({ category: 'Language', level: 50 });
  const [newProject, setNewProject] = useState<Partial<Project>>({ tags: [] });
  const [newCert, setNewCert] = useState<Partial<Certificate>>({});
  const [newEdu, setNewEdu] = useState<Partial<Education>>({});

  useEffect(() => {
    setEditingId(null);
    setProfileForm(data.profile);
    setNewSkill({ category: 'Language', level: 50, name: '' });
    setNewProject({ tags: [], title: '', description: '', image: '' });
    setNewCert({ title: '', issuer: '', date: '' });
    setNewEdu({ institution: '', degree: '', year: '', description: '' });
    setAuthError('');
    setPassKey('');
  }, [isOpen, activeTab, data.profile]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passKey === 'qaz') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Pass Key');
    }
  };

  // --- CRUD Handlers ---
  const handleSaveProfile = () => {
    onUpdate({ ...data, profile: profileForm });
    alert("Profile updated successfully!");
  };

  const handleSaveSkill = () => {
    if (!newSkill.name) return;
    if (editingId) {
      const updatedSkills = data.skills.map(s => s.id === editingId ? { ...s, ...newSkill, id: editingId } as Skill : s);
      onUpdate({ ...data, skills: updatedSkills });
      setEditingId(null);
    } else {
      const skill: Skill = { id: Date.now().toString(), name: newSkill.name!, category: newSkill.category as any, level: newSkill.level || 50 };
      onUpdate({ ...data, skills: [...data.skills, skill] });
    }
    setNewSkill({ category: 'Language', level: 50, name: '' });
  };
  const deleteSkill = (id: string) => {
    onUpdate({ ...data, skills: data.skills.filter(s => s.id !== id) });
    if (editingId === id) setEditingId(null);
  };
  const startEditSkill = (skill: Skill) => { setNewSkill({ ...skill }); setEditingId(skill.id); };

  const handleSaveProject = () => {
    if (!newProject.title || !newProject.description) return;
    if (editingId) {
      const updatedProjects = data.projects.map(p => p.id === editingId ? { ...p, ...newProject, id: editingId } as Project : p);
      onUpdate({ ...data, projects: updatedProjects });
      setEditingId(null);
    } else {
      const project: Project = { 
        id: Date.now().toString(), title: newProject.title!, description: newProject.description!, 
        tags: newProject.tags || [], image: newProject.image || `https://picsum.photos/seed/${Date.now()}/600/400`, link: newProject.link, github: newProject.github 
      };
      onUpdate({ ...data, projects: [...data.projects, project] });
    }
    setNewProject({ tags: [], title: '', description: '', image: '', link: '', github: '' });
  };
  const deleteProject = (id: string) => {
    onUpdate({ ...data, projects: data.projects.filter(p => p.id !== id) });
    if (editingId === id) setEditingId(null);
  };
  const startEditProject = (project: Project) => { setNewProject({ ...project }); setEditingId(project.id); };

  const handleSaveCert = () => {
    if (!newCert.title || !newCert.issuer) return;
    if (editingId) {
       const updatedCerts = data.certificates.map(c => c.id === editingId ? { ...c, ...newCert, id: editingId } as Certificate : c);
       onUpdate({ ...data, certificates: updatedCerts });
       setEditingId(null);
    } else {
       const cert: Certificate = { id: Date.now().toString(), title: newCert.title!, issuer: newCert.issuer!, date: newCert.date || new Date().toISOString().split('T')[0] };
       onUpdate({ ...data, certificates: [...data.certificates, cert] });
    }
    setNewCert({ title: '', issuer: '', date: '' });
  };
  const deleteCert = (id: string) => {
    onUpdate({ ...data, certificates: data.certificates.filter(c => c.id !== id) });
    if (editingId === id) setEditingId(null);
  };
  const startEditCert = (cert: Certificate) => { setNewCert({ ...cert }); setEditingId(cert.id); };

  const handleSaveEdu = () => {
    if (!newEdu.institution || !newEdu.degree) return;
    if (editingId) {
      const updatedEdu = (data.education || []).map(e => e.id === editingId ? { ...e, ...newEdu, id: editingId } as Education : e);
      onUpdate({ ...data, education: updatedEdu });
      setEditingId(null);
    } else {
      const edu: Education = { id: Date.now().toString(), institution: newEdu.institution!, degree: newEdu.degree!, year: newEdu.year || 'Present', description: newEdu.description };
      onUpdate({ ...data, education: [...(data.education || []), edu] });
    }
    setNewEdu({ institution: '', degree: '', year: '', description: '' });
  };
  const deleteEdu = (id: string) => {
    onUpdate({ ...data, education: (data.education || []).filter(e => e.id !== id) });
    if (editingId === id) setEditingId(null);
  };
  const startEditEdu = (edu: Education) => { setNewEdu({ ...edu }); setEditingId(edu.id); };

  // --- Render Helpers ---
  const renderListItem = (title: string, subtitle: string, onEdit: () => void, onDelete: () => void) => (
    <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10 hover:border-cyan-500/30 transition-all">
        <div className="overflow-hidden">
            <h4 className="font-medium text-slate-200 truncate">{title}</h4>
            <p className="text-xs text-slate-500 truncate">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
            <button onClick={onEdit} className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-full transition-colors">
                <Pencil className="w-4 h-4" />
            </button>
            <button onClick={onDelete} className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-colors">
                <Trash2 className="w-4 h-4" />
            </button>
        </div>
    </div>
  );

  const InputStyle = "w-full p-3 rounded-lg border border-white/10 bg-black/20 text-base text-slate-200 focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all placeholder:text-slate-600";
  const ButtonStyle = (isEdit: boolean) => `w-full py-3 text-white rounded-lg flex items-center justify-center gap-2 font-semibold transition-all shadow-lg ${isEdit ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20' : 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-500/20'}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-slate-900/90 backdrop-blur-xl border border-white/10 w-full max-w-2xl rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/10 bg-white/5">
              <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
                <Lock className="w-6 h-6 text-cyan-400" />
                Admin Console
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-hidden flex flex-col">
                {!isAuthenticated ? (
                    <div className="p-8 flex flex-col items-center justify-center h-full space-y-6">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-cyan-400 border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                            <Lock className="w-8 h-8" />
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-slate-100 mb-2">System Locked</h3>
                            <p className="text-slate-500">Enter secure pass key to access database.</p>
                        </div>
                        <form onSubmit={handleLogin} className="w-full max-w-xs space-y-4">
                            <input 
                                type="password" 
                                placeholder="•••••••••"
                                value={passKey}
                                onChange={(e) => setPassKey(e.target.value)}
                                className="w-full p-3 rounded-xl border border-white/10 bg-black/40 text-center text-lg tracking-widest text-white outline-none focus:border-cyan-500 transition-all"
                                autoFocus
                            />
                            {authError && <p className="text-red-400 text-sm text-center flex items-center justify-center gap-1"><AlertCircle className="w-3 h-3"/> {authError}</p>}
                            <button 
                                type="submit"
                                className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-semibold transition-colors shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                            >
                                Authenticate
                            </button>
                        </form>
                    </div>
                ) : (
                    <>
                        <div className="flex border-b border-white/10 overflow-x-auto bg-slate-800/50 scrollbar-hide p-1 gap-1">
                        {(['profile', 'skills', 'projects', 'certificates', 'education'] as const).map((tab) => (
                            <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 px-4 py-3 font-medium capitalize whitespace-nowrap transition-all rounded-lg text-sm ${
                                activeTab === tab
                                ? 'text-white bg-cyan-600/20 border border-cyan-500/30 shadow-lg shadow-cyan-900/20'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                            }`}
                            >
                            {tab}
                            </button>
                        ))}
                        </div>

                        <div className="p-6 overflow-y-auto flex-1 bg-slate-900/50">
                            {activeTab === 'profile' && (
                                <div className="space-y-6">
                                    <div className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
                                                <User className="w-5 h-5" />
                                            </div>
                                            <h3 className="font-semibold text-slate-200">Main Profile Details</h3>
                                        </div>
                                        
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-medium text-slate-400 mb-1">Display Name</label>
                                                <input type="text" className={InputStyle} value={profileForm.name} onChange={(e) => setProfileForm({...profileForm, name: e.target.value})} />
                                            </div>
                                            
                                            <div>
                                                <label className="block text-xs font-medium text-slate-400 mb-1">Job Role / Title</label>
                                                <input type="text" className={InputStyle} value={profileForm.role} onChange={(e) => setProfileForm({...profileForm, role: e.target.value})} />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-medium text-slate-400 mb-1">Profile Image URL</label>
                                                <input 
                                                    type="text" 
                                                    placeholder="https://example.com/my-image.jpg"
                                                    className={InputStyle} 
                                                    value={profileForm.avatar || ''} 
                                                    onChange={(e) => setProfileForm({...profileForm, avatar: e.target.value})} 
                                                />
                                                <p className="text-[10px] text-slate-500 mt-1">Paste a direct link to your image (e.g. from Imgur, GitHub)</p>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-medium text-slate-400 mb-1">Bio / About Me</label>
                                                <textarea rows={5} className={InputStyle} value={profileForm.bio} onChange={(e) => setProfileForm({...profileForm, bio: e.target.value})} />
                                            </div>
                                        </div>

                                        <button onClick={handleSaveProfile} className={ButtonStyle(false)}>
                                            <Save className="w-5 h-5" /> Save Profile
                                        </button>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'skills' && (
                                <div className="space-y-6">
                                <div className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                    <div className="flex items-center justify-between">
                                         <h3 className="font-semibold text-slate-200">{editingId ? 'Edit Skill' : 'Add New Skill'}</h3>
                                         {editingId && <button onClick={() => {setEditingId(null); setNewSkill({ category: 'Language', level: 50, name: '' });}} className="text-xs text-slate-400 hover:text-white">Cancel</button>}
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" placeholder="Skill Name" className={InputStyle} value={newSkill.name || ''} onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })} />
                                    <select className={InputStyle} value={newSkill.category} onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value as any })}>
                                        <option value="Language" className="bg-slate-900">Language</option>
                                        <option value="Library" className="bg-slate-900">Library</option>
                                        <option value="Tool" className="bg-slate-900">Tool</option>
                                        <option value="Soft Skill" className="bg-slate-900">Soft Skill</option>
                                    </select>
                                    <div className="md:col-span-2 space-y-2">
                                        <div className="flex justify-between text-sm text-slate-400"><span>Proficiency</span><span>{newSkill.level}%</span></div>
                                        <input type="range" min="0" max="100" value={newSkill.level} onChange={(e) => setNewSkill({...newSkill, level: parseInt(e.target.value)})} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500" />
                                    </div>
                                    </div>
                                    <button onClick={handleSaveSkill} className={ButtonStyle(!!editingId)}>
                                    {editingId ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                    {editingId ? 'Update Skill' : 'Add Skill'}
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {data.skills.map(skill => <div key={skill.id}>{renderListItem(skill.name, `${skill.category} • ${skill.level}%`, () => startEditSkill(skill), () => deleteSkill(skill.id))}</div>)}
                                </div>
                                </div>
                            )}

                            {activeTab === 'projects' && (
                                <div className="space-y-6">
                                <div className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                    <div className="flex items-center justify-between">
                                         <h3 className="font-semibold text-slate-200">{editingId ? 'Edit Project' : 'Add New Project'}</h3>
                                         {editingId && <button onClick={() => {setEditingId(null); setNewProject({ tags: [], title: '', description: '', image: '', link: '', github: '' });}} className="text-xs text-slate-400 hover:text-white">Cancel</button>}
                                    </div>
                                    <input type="text" placeholder="Project Title" className={InputStyle} value={newProject.title || ''} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} />
                                    <textarea placeholder="Description" rows={3} className={InputStyle} value={newProject.description || ''} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <input type="text" placeholder="Live Link" className={InputStyle} value={newProject.link || ''} onChange={(e) => setNewProject({ ...newProject, link: e.target.value })} />
                                        <input type="text" placeholder="GitHub Link" className={InputStyle} value={newProject.github || ''} onChange={(e) => setNewProject({ ...newProject, github: e.target.value })} />
                                    </div>
                                    <input type="text" placeholder="Tags (comma separated)" className={InputStyle} value={newProject.tags?.join(', ') || ''} onChange={(e) => setNewProject({ ...newProject, tags: e.target.value.split(',').map(t => t.trim()) })} />
                                    <button onClick={handleSaveProject} className={ButtonStyle(!!editingId)}>
                                    {editingId ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                    {editingId ? 'Update Project' : 'Add Project'}
                                    </button>
                                </div>
                                <div className="space-y-2">
                                    {data.projects.map(proj => <div key={proj.id}>{renderListItem(proj.title, proj.tags.join(', '), () => startEditProject(proj), () => deleteProject(proj.id))}</div>)}
                                </div>
                                </div>
                            )}

                            {activeTab === 'certificates' && (
                                <div className="space-y-6">
                                <div className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                    <div className="flex items-center justify-between">
                                         <h3 className="font-semibold text-slate-200">{editingId ? 'Edit Certificate' : 'Add New Certificate'}</h3>
                                         {editingId && <button onClick={() => {setEditingId(null); setNewCert({ title: '', issuer: '', date: '' });}} className="text-xs text-slate-400 hover:text-white">Cancel</button>}
                                    </div>
                                <input type="text" placeholder="Certificate Title" className={InputStyle} value={newCert.title || ''} onChange={(e) => setNewCert({ ...newCert, title: e.target.value })} />
                                <input type="text" placeholder="Issuer" className={InputStyle} value={newCert.issuer || ''} onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })} />
                                <input type="date" className={InputStyle} value={newCert.date || ''} onChange={(e) => setNewCert({ ...newCert, date: e.target.value })} />
                                <button onClick={handleSaveCert} className={ButtonStyle(!!editingId)}>
                                {editingId ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                {editingId ? 'Update Certificate' : 'Add Certificate'}
                                </button>
                            </div>
                            <div className="space-y-2">
                                {data.certificates.map(cert => <div key={cert.id}>{renderListItem(cert.title, `${cert.issuer} • ${cert.date}`, () => startEditCert(cert), () => deleteCert(cert.id))}</div>)}
                            </div>
                            </div>
                            )}

                            {activeTab === 'education' && (
                                <div className="space-y-6">
                                <div className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                    <div className="flex items-center justify-between">
                                         <h3 className="font-semibold text-slate-200">{editingId ? 'Edit Education' : 'Add Education'}</h3>
                                         {editingId && <button onClick={() => {setEditingId(null); setNewEdu({ institution: '', degree: '', year: '', description: '' });}} className="text-xs text-slate-400 hover:text-white">Cancel</button>}
                                    </div>
                                <input type="text" placeholder="Institution" className={InputStyle} value={newEdu.institution || ''} onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })} />
                                <input type="text" placeholder="Degree" className={InputStyle} value={newEdu.degree || ''} onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })} />
                                <input type="text" placeholder="Year" className={InputStyle} value={newEdu.year || ''} onChange={(e) => setNewEdu({ ...newEdu, year: e.target.value })} />
                                <button onClick={handleSaveEdu} className={ButtonStyle(!!editingId)}>
                                    {editingId ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                    {editingId ? 'Update Education' : 'Add Education'}
                                </button>
                                </div>
                                <div className="space-y-2">
                                    {(data.education || []).map(edu => <div key={edu.id}>{renderListItem(edu.institution, `${edu.degree} • ${edu.year}`, () => startEditEdu(edu), () => deleteEdu(edu.id))}</div>)}
                                </div>
                            </div>
                            )}
                        </div>
                    </>
                )}
            </div>
            <div className="p-4 border-t border-white/5 bg-black/20">
                <p className="text-xs text-slate-500 text-center">
                    {isAuthenticated ? 'Secure connection established. Changes auto-saved.' : 'Access restricted to authorized personnel.'}
                </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AdminModal;