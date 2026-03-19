import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, LayoutDashboard, FileStack, Users, Settings, 
  LogOut, BarChart2, ChevronRight, Plus, HelpCircle, 
  UserCircle, Search, Target, Zap, Activity, Bell,
  ShieldCheck, AlertTriangle, FileSearch, Globe, ArrowRight, Scan, Fingerprint,
  ChevronLeft, Layout
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('CREATE_AUDIT');
  const [activeSidebar, setActiveSidebar] = useState('LOBBY');
  const [isCollapsed, setIsCollapsed] = useState(false);

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const sidebarGroups = [
    {
      title: "MAIN MENU",
      items: [
        { id: 'LOBBY', icon: <LayoutDashboard size={18} />, label: 'LOBBY' },
        { id: 'STATS', icon: <BarChart2 size={18} />, label: 'STATS' },
        { id: 'CLAIMS', icon: <FileStack size={18} />, label: 'CLAIMS' },
        { id: 'NETWORK', icon: <Globe size={18} />, label: 'NETWORK' },
        { id: 'HISTORY', icon: <FileSearch size={18} />, label: 'HISTORY' },
      ]
    },
    {
      title: "SUPPORT",
      items: [
        { id: 'HELP', icon: <HelpCircle size={18} />, label: 'HELP CENTER' },
        { id: 'SETTINGS', icon: <Settings size={18} />, label: 'SETTINGS' },
      ]
    }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-[#FDFDFF] text-slate-900 font-['Outfit',sans-serif] overflow-hidden">
      {/* Sidebar - Refractive White / Collapsible */}
      <motion.aside 
        animate={{ width: isCollapsed ? 88 : 300 }}
        className="bg-white border-r border-slate-100 flex flex-col z-50 shadow-[10px_0_40px_rgba(0,0,0,0.02)] overflow-hidden relative sticky top-0 h-screen"
      >
        <div className={`flex items-center transition-all duration-500 ${isCollapsed ? 'justify-center p-6 pt-10' : 'p-10 pb-12'}`}>
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.div 
                key="expanded-logo"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-4 whitespace-nowrap w-full"
              >
                <div className="size-13 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(37,99,235,0.25)] shrink-0 border border-blue-400/20">
                  <Shield size={26} className="text-white drop-shadow-sm" />
                </div>
                <div className="flex flex-col gap-0">
                  <span className="text-2xl font-black tracking-tighter uppercase block leading-none text-slate-900">ClaimShield</span>
                  <span className="text-[9px] font-black text-blue-600/60 uppercase tracking-[0.4em] block mt-1">INTEL_NODE_V1.2</span>
                </div>
              </motion.div>
            )}
            {isCollapsed && (
              <motion.div 
                key="collapsed-logo"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center justify-center w-full"
              >
                <div className="size-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200/50 border border-blue-400/20">
                  <Shield size={24} className="text-white" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tactical Collapse Toggle */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3.5 top-36 size-7 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all shadow-md z-50 active:scale-90 group/toggle"
        >
          <ChevronLeft size={16} className={`transition-transform duration-500 group-hover/toggle:scale-110 ${isCollapsed ? 'rotate-180' : ''}`} />
        </button>
        
        <div className={`flex-1 overflow-y-auto scrollbar-hide transition-all duration-500 ${isCollapsed ? 'px-4 space-y-10 pt-4' : 'px-6 space-y-16'}`}>
          {sidebarGroups.map((group) => (
            <div key={group.title}>
              {!isCollapsed ? (
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-8 pl-6 opacity-80 mt-2 transition-all">{group.title}</h3>
              ) : (
                <div className="h-px bg-slate-100 mb-8 mx-2 opacity-100" />
              )}
              <div className={isCollapsed ? "space-y-8" : "space-y-5"}>
                {group.items.map((item) => {
                  const isActive = activeSidebar === item.id;
                  return (
                    <motion.button 
                      key={item.id}
                      onClick={() => setActiveSidebar(item.id)}
                      className={`w-full flex items-center transition-all duration-400 relative group truncate ${isCollapsed ? 'justify-center p-4' : 'gap-5 px-7 py-5.5'} rounded-[26px] text-[13px] tracking-wide ${
                        isActive 
                        ? 'text-blue-700' 
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50/50'
                      }`}
                    >
                      {isActive && (
                        <motion.div 
                          layoutId="sidebar-pill"
                          className="absolute inset-0 bg-blue-50/80 rounded-[26px] border border-blue-100/50 shadow-[0_4px_25px_rgba(37,99,235,0.08)]"
                        />
                      )}
                      <span className={`relative z-10 transition-all duration-400 shrink-0 ${isActive ? 'text-blue-600 scale-110' : 'text-slate-400 group-hover:text-slate-600 group-hover:scale-105'}`}>
                        {item.icon}
                      </span>
                      {!isCollapsed && (
                        <motion.span 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className={`relative z-10 uppercase tracking-[0.1em] whitespace-nowrap ${isActive ? 'font-black' : 'font-bold text-slate-500/80'}`}
                        >
                          {item.label}
                        </motion.span>
                      )}
                      {isActive && !isCollapsed && (
                         <motion.div 
                           layoutId="active-indicator"
                           className="ml-auto relative z-10 w-1.5 h-7 bg-blue-600 rounded-full shadow-[0_0_12px_rgba(37,99,235,0.8)]" 
                         />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        
        {/* User Identity HUD */}
        <div className="mt-auto p-4 border-t border-slate-50">
           <AnimatePresence mode="wait">
             {!isCollapsed ? (
               <motion.div 
                 key="expanded-user"
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: 10 }}
                 className="p-3.5 rounded-[30px] bg-slate-50/50 border border-slate-100 flex items-center gap-4 hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:bg-white transition-all duration-500 group"
               >
                  <div className="relative shrink-0">
                    {user?.avatar ? (
                      <img src={user.avatar} className="size-12 rounded-2xl border-2 border-white shadow-md object-cover group-hover:scale-105 transition-transform" alt="Avatar" />
                    ) : (
                      <div className="size-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200 group-hover:rotate-6 transition-transform">
                         {user?.username?.charAt(0) || 'I'}
                      </div>
                    )}
                    <div className="absolute -bottom-1 -right-1 size-4 bg-green-500 border-2 border-white rounded-full shadow-sm" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-[13px] font-black text-slate-900 truncate uppercase tracking-tight leading-none mb-1.5">{user?.username || 'Investigator'}</p>
                    <button 
                      onClick={handleLogout}
                      className="text-[9px] font-black text-slate-400 hover:text-red-600 flex items-center gap-1.5 transition-colors uppercase tracking-[0.2em]"
                    >
                      Sign_Out <LogOut size={9} />
                    </button>
                  </div>
               </motion.div>
             ) : (
               <motion.button
                 key="collapsed-user"
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 onClick={handleLogout}
                 className="mx-auto size-11 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all active:scale-95 border border-slate-200/50"
               >
                 <LogOut size={18} />
               </motion.button>
             )}
           </AnimatePresence>
        </div>
      </motion.aside>

      {/* Main Mission Control */}
      <motion.main 
        animate={{ marginLeft: isCollapsed ? 88 : 300 }}
        className="flex-1 min-h-screen flex flex-col relative overflow-hidden"
      >
        {/* Global Toolbar */}
        <header className="px-12 h-24 flex items-center justify-between z-10 bg-white/40 backdrop-blur-xl border-b border-slate-100">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <div className="flex items-center gap-3 mb-1.5">
                <div className="size-2.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_12px_rgba(59,130,246,0.6)]" />
                <h1 className="text-2xl font-black tracking-tighter uppercase text-slate-900 leading-none">
                  {activeSidebar === 'LOBBY' ? 'Initialize_Audit' : activeSidebar}
                </h1>
              </div>
              <div className="flex items-center gap-3 bg-slate-50/80 px-4 py-1.5 rounded-full border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.25em] flex items-center gap-2">
                  NODE_SECURED <span className="text-blue-600 font-black flex items-center gap-1"><Fingerprint size={10} /> {user?.id?.slice(-12).toUpperCase() || 'SESSION_ACTIVE'}</span>
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-5">
             <button className="size-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-500 hover:text-slate-900 transition-all shadow-sm relative active:scale-95">
                <Bell size={20} />
                <span className="absolute top-3.5 right-3.5 size-2.5 bg-red-500 border-2 border-white rounded-full" />
             </button>
             <button className="flex items-center gap-3 bg-slate-950 text-white px-7 py-3.5 rounded-[22px] text-[13px] font-black tracking-widest hover:bg-black transition-all shadow-2xl shadow-slate-950/20 uppercase active:scale-95">
                <Plus size={18} /> NEW_INVESTIGATION
             </button>
          </div>
        </header>

        {/* Investigative Workspace */}
        <div className="flex-1 p-12 overflow-y-auto z-10 scrollbar-hide">
          <div className="max-w-6xl mx-auto w-full">
            <AnimatePresence mode="wait">
              {activeSidebar === 'LOBBY' ? (
                <motion.div 
                  key="lobby-view"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-12 gap-8"
                >
                  {/* Central Mission Module */}
                  <div className="col-span-12 lg:col-span-8">
                    <div className="bg-white rounded-[44px] border border-slate-200 shadow-[0_40px_100px_rgba(0,0,0,0.04)] overflow-hidden relative">
                      {/* Tactical Tab System */}
                      <div className="flex p-3 bg-slate-50/50 border-b border-slate-100">
                        {[
                          { id: 'CREATE_AUDIT', icon: <Plus size={16} />, label: 'NEW_AUDIT' },
                          { id: 'JOIN_AUDIT', icon: <Scan size={16} />, label: 'JOIN_NODE' }
                        ].map(tab => (
                          <button 
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-[28px] text-[11px] font-black tracking-[0.2em] transition-all relative ${
                              activeTab === tab.id 
                              ? 'text-white' 
                              : 'text-slate-400 hover:text-slate-600'
                            }`}
                          >
                            {activeTab === tab.id && (
                              <motion.div 
                                layoutId="audit-tab"
                                className="absolute inset-0 bg-blue-600 rounded-[28px] shadow-xl shadow-blue-200"
                              />
                            )}
                            <span className="relative z-10">{tab.icon}</span>
                            <span className="relative z-10 uppercase">{tab.label}</span>
                          </button>
                        ))}
                      </div>

                      <div className="px-16 py-12">
                         <div className="text-center mb-16 px-4">
                           <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-blue-50/50 rounded-full mb-8 border border-blue-100 shadow-[0_2px_10px_rgba(37,99,235,0.05)]">
                             <Zap size={14} className="text-blue-600 fill-blue-600 animate-pulse" />
                             <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em]">High_Priority_Triage_Active</span>
                           </div>
                           <h2 className="text-5xl font-black tracking-tighter uppercase text-slate-900 leading-[0.9] mb-7">LIVE_FRAUD_AUDIT</h2>
                           <p className="text-slate-400 text-[13px] font-bold uppercase tracking-[0.25em] max-w-lg mx-auto leading-relaxed opacity-80">System scan parameters for deep forensic analysis.</p>
                         </div>

                         <div className="max-w-xl mx-auto space-y-10">
                           {/* Investigator Info */}
                           <div className="flex flex-col gap-2.5 group">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-2">
                               <UserCircle size={14} className="text-blue-500" /> INVESTIGATOR_IDENT
                             </label>
                             <div className="w-full px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-[24px] font-black text-slate-900 flex items-center justify-between group-hover:border-blue-100 transition-all duration-300">
                               <span className="text-lg tracking-tight">{user?.username || 'Somesh Tiwari'}</span>
                               <Shield size={20} className="text-blue-600 opacity-20" />
                             </div>
                           </div>
 
                           {/* Param Grid */}
                           <div className="grid grid-cols-2 gap-8">
                              <div className="flex flex-col gap-2.5 group">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-2">
                                  <Activity size={14} className="text-blue-500" /> AUDIT_LOGIC
                                </label>
                                <div className="relative">
                                  <select className="w-full px-7 py-5 bg-slate-50 border-2 border-slate-100 rounded-[24px] font-black text-slate-900 appearance-none focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all cursor-pointer text-[13px] uppercase tracking-wider group-hover:border-blue-100">
                                    <option>RANDOM_TRIAGE</option>
                                    <option>DUPLICATE_PATT</option>
                                    <option>X_OVER_BILLING</option>
                                  </select>
                                  <ChevronRight className="absolute right-7 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none" size={16} />
                                </div>
                              </div>
                              <div className="flex flex-col gap-2.5 group">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-2">
                                  <ShieldCheck size={14} className="text-blue-500" /> SCAN_DEPTH
                                </label>
                                <div className="relative">
                                  <select className="w-full px-7 py-5 bg-slate-50 border-2 border-slate-100 rounded-[24px] font-black text-slate-900 appearance-none focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all cursor-pointer text-[13px] uppercase tracking-wider group-hover:border-blue-100">
                                    <option>STANDARD_V1</option>
                                    <option>DEEP_FORENSIC</option>
                                    <option>NUCLEAR_X_RAY</option>
                                  </select>
                                  <ChevronRight className="absolute right-7 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none" size={16} />
                                </div>
                              </div>
                           </div>

                           <motion.button 
                             whileHover={{ scale: 1.015, y: -4 }}
                             whileTap={{ scale: 0.985 }}
                             className="w-full flex items-center justify-center gap-5 bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8 rounded-[32px] font-black text-xl tracking-[0.15em] shadow-[0_25px_50px_rgba(37,99,235,0.25)] transition-all group overflow-hidden relative active:shadow-inner border border-blue-400/20"
                           >
                             <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                             <Target size={28} className="group-hover:rotate-[360deg] transition-transform duration-1000" />
                             <span className="relative z-10">LAUNCH_LIVE_AUDIT_SYSTEM</span>
                             <ArrowRight size={26} className="group-hover:translate-x-2 transition-transform duration-500" />
                           </motion.button>
                         </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Status Panel */}
                  <div className="col-span-12 lg:col-span-4 h-full">
                    <div className="bg-white rounded-[44px] border border-slate-200 p-12 shadow-[0_40px_100px_rgba(0,0,0,0.04)] relative overflow-hidden h-full flex flex-col items-center justify-center text-center group">
                       <div className="size-56 bg-blue-50/50 rounded-full border border-blue-100 flex items-center justify-center relative mb-10 group-hover:scale-105 transition-transform duration-700">
                          <div className="absolute inset-4 bg-blue-100/30 rounded-full border border-blue-200 animate-pulse" />
                          <div className="absolute inset-[30px] bg-blue-200/20 rounded-full border border-blue-300/30" />
                          <Target size={64} className="text-blue-600 relative z-10 drop-shadow-lg" />
                       </div>
                       <h4 className="text-[13px] font-black tracking-[0.4em] uppercase text-slate-900 mb-4 px-4 leading-snug">SCAN_ENGINE_IDLE</h4>
                       <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] leading-relaxed max-w-[200px] opacity-80">System waiting for investigative parameters to initialize triangulation.</p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="coming-soon"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="max-w-4xl mx-auto w-full pt-10"
                >
                  <div className="bg-white rounded-[44px] border border-slate-200 shadow-2xl shadow-slate-200/30 p-24 text-center relative overflow-hidden group">
                     {/* Decorative Mesh */}
                     <div className="absolute top-0 right-0 size-64 bg-blue-50 rounded-full blur-[100px] opacity-40 group-hover:scale-150 transition-transform duration-1000" />
                     
                     <div className="relative z-10 space-y-12">
                       <div className="size-32 bg-slate-950 rounded-[40px] flex items-center justify-center mx-auto shadow-2xl shadow-slate-950/20 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                          <Layout size={48} className="text-white" />
                       </div>
                       
                       <div className="space-y-4">
                         <div className="inline-flex items-center gap-2.5 px-5 py-2 bg-slate-950 text-white rounded-full shadow-lg shadow-slate-900/10">
                            <Zap size={11} className="fill-blue-400 text-blue-400" />
                            <span className="text-[9px] font-black uppercase tracking-[0.3em]">Module_Dev_Sync_Active</span>
                         </div>
                         <h2 className="text-6xl font-black tracking-tighter uppercase text-slate-900 leading-none">{activeSidebar}_WORKSPACE</h2>
                       </div>
                       
                       <div className="space-y-8">
                         <p className="text-slate-400 text-base font-bold uppercase tracking-[0.15em] max-w-sm mx-auto leading-relaxed">System integration for this department is currently scaling.</p>
                         <div className="flex items-center justify-center gap-4">
                            <div className="h-px w-10 bg-gradient-to-r from-transparent to-slate-200" />
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.5em] animate-pulse">COMING_SOON</span>
                            <div className="h-px w-10 bg-gradient-to-l from-transparent to-slate-200" />
                         </div>
                       </div>

                       <button 
                         onClick={() => setActiveSidebar('LOBBY')}
                         className="h-16 px-10 bg-slate-100 rounded-[24px] text-slate-900 font-black text-[13px] tracking-widest uppercase hover:bg-slate-200 transition-all active:scale-95"
                       >
                         Return to Lobby_Node
                       </button>
                     </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.main>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}} />
    </div>
  );
};

export default Dashboard;
