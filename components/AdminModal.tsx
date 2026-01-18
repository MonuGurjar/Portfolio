import React, { useState, useEffect } from 'react';
import { X, Lock, Cpu, Terminal } from 'lucide-react';
import { AppData } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: AppData;
  onUpdate: (newData: AppData) => void;
}

const AdminModal: React.FC<AdminModalProps> = ({ isOpen, onClose, data, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'skills' | 'projects'>('profile');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passKey, setPassKey] = useState('');
  const [authError, setAuthError] = useState('');
  const [profileForm, setProfileForm] = useState(data.profile);

  useEffect(() => {
    setProfileForm(data.profile);
    setAuthError('');
    setPassKey('');
  }, [isOpen, activeTab, data.profile]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passKey === 'qaz') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('ERROR: INVALID PERMISSIONS');
    }
  };

  const handleSaveProfile = () => {
    onUpdate({ ...data, profile: profileForm });
    alert("SYSTEM: Profile Synchronized Successfully.");
  };

  const InputStyle = "w-full p-4 rounded-2xl glass-panel !bg-white/5 text-white placeholder:text-slate-600 outline-none focus:border-cyan-500 transition-all font-light text-sm";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-[40px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, rotateX: 5 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.95, rotateX: 5 }}
            className="glass-panel w-full max-w-2xl rounded-[3rem] overflow-hidden max-h-[85vh] flex flex-col border border-white/20 shadow-[0_0_80px_rgba(0,0,0,0.8)]"
          >
            {/* Control Header */}
            <div className="flex justify-between items-center p-8 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 glass-panel rounded-xl flex items-center justify-center text-cyan-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-black text-white tracking-tight flex flex-col">
                  <span>SYSTEM OVERRIDE</span>
                  <span className="text-[9px] text-cyan-500 font-mono tracking-[0.2em]">ADMIN_KERNEL_V4</span>
                </h2>
              </div>
              <button onClick={onClose} className="p-3 glass-panel hover:bg-white/10 rounded-full transition-all">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="flex-1 overflow-hidden flex flex-col">
                {!isAuthenticated ? (
                    <div className="p-12 flex flex-col items-center justify-center h-full space-y-8">
                        <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 5, repeat: Infinity }} className="w-20 h-20 glass-panel rounded-[1.5rem] flex items-center justify-center text-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.15)] border-cyan-500/20">
                            <Lock className="w-8 h-8" />
                        </motion.div>
                        <form onSubmit={handleLogin} className="w-full max-w-xs space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-500 ml-2">Kernel Passkey</label>
                                <input 
                                    type="password" 
                                    placeholder="••••"
                                    value={passKey}
                                    onChange={(e) => setPassKey(e.target.value)}
                                    className="w-full p-4 rounded-2xl glass-panel text-center text-xl tracking-[1em] text-white outline-none focus:border-cyan-500 transition-all font-mono"
                                    autoFocus
                                />
                            </div>
                            {authError && <p className="text-red-400 text-[9px] text-center font-black uppercase tracking-widest animate-pulse">{authError}</p>}
                            <button className="w-full py-4 bg-white text-black rounded-2xl font-black transition-all shadow-lg uppercase tracking-widest text-[10px] hover:bg-cyan-400 hover:text-white">
                                Authenticate Access
                            </button>
                        </form>
                    </div>
                ) : (
                    <>
                        <div className="flex overflow-x-auto p-4 gap-2 bg-white/5 backdrop-blur-md">
                        {(['profile', 'skills', 'projects'] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-[0.15em] transition-all whitespace-nowrap border ${
                                    activeTab === tab ? 'bg-white text-black border-white' : 'glass-panel text-slate-400 hover:text-white border-transparent'
                                }`}
                            >
                                {tab} Control
                            </button>
                        ))}
                        </div>

                        <div className="p-10 overflow-y-auto flex-1 custom-scrollbar">
                            {activeTab === 'profile' && (
                                <motion.div initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 max-w-lg mx-auto">
                                    <div className="space-y-5">
                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-2">Identity Mapping</label>
                                            <input type="text" className={InputStyle} value={profileForm.name} onChange={(e) => setProfileForm({...profileForm, name: e.target.value})} />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-2">Kernel Role</label>
                                            <input type="text" className={InputStyle} value={profileForm.role} onChange={(e) => setProfileForm({...profileForm, role: e.target.value})} />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-2">Core Bio Data</label>
                                            <textarea rows={5} className={InputStyle} value={profileForm.bio} onChange={(e) => setProfileForm({...profileForm, bio: e.target.value})} />
                                        </div>
                                        <button onClick={handleSaveProfile} className="w-full py-5 bg-cyan-600 text-white rounded-[2rem] font-black uppercase tracking-[0.15em] text-xs hover:bg-cyan-500 transition-all shadow-xl">Deploy System Update</button>
                                    </div>
                                </motion.div>
                            )}
                            
                            {activeTab !== 'profile' && (
                                <div className="flex flex-col items-center justify-center py-24 space-y-3 opacity-30">
                                    <Terminal className="w-10 h-10 text-slate-500" />
                                    <p className="text-[9px] font-black uppercase tracking-[0.6em] text-slate-500">Subsystem Pending...</p>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AdminModal;