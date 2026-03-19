import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import {
  CheckCircle, ShieldCheck, FileText, ChevronRight, Shield,
  Clock, XCircle, Eye, Zap, Users, TrendingUp, Building2,
  Stethoscope, Car, Layers, ArrowRight, Sparkles, Activity,
  Award, Target, Twitter, Linkedin, Github, Mail, AlertTriangle, Plus, Check
} from 'lucide-react';
import { Footer } from '../components/ui/modem-animated-footer';
import { AnimatedGridPattern } from '../components/ui/animated-grid-pattern';
import { cn } from '../lib/utils';
import Navbar from '../components/layout/Navbar';

/* ─── ANIMATION VARIANTS ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const slideRight = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const slideLeft = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.93 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } }
};

/* ─── ANIMATED COUNTER ─── */
const AnimatedStat = ({ end, suffix = '', prefix = '', label, duration = 2.5 }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const isNumber = typeof end === 'number';
  const CountUpComponent = typeof CountUp === 'function' ? CountUp : null;

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-black text-slate-950 mb-1">
        {isNumber ? (
          <>
            {prefix}
            {inView && CountUpComponent
              ? <CountUpComponent end={end} duration={duration} separator="," />
              : <span>{end}</span>}
            {suffix}
          </>
        ) : (
          <span className="text-2xl md:text-3xl lg:text-4xl whitespace-nowrap">{end}</span>
        )}
      </div>
      <div className="text-sm font-black text-slate-400 uppercase tracking-widest">{label}</div>
    </div>
  );
};

/* ─── SECTION HEADER ─── */
const SectionHeader = ({ badge, title, subtitle }) => (
  <motion.div
    initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-150px' }}
    variants={fadeUp}
    className="text-center mb-16 max-w-4xl mx-auto"
  >
    {badge && (
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-bold mb-4 bg-slate-900/5 text-slate-900 border border-slate-900/10 uppercase tracking-[0.2em] shadow-sm backdrop-blur-md">
        <Sparkles size={11} className="text-amber-500 fill-amber-500" /> {badge}
      </span>
    )}
    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight tracking-tight drop-shadow-sm">{title}</h2>
    {subtitle && <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-bold max-w-2xl mx-auto opacity-95">{subtitle}</p>}
  </motion.div>
);

/* ─── MAIN PAGE ─── */
export const LandingPage = () => {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = React.useState(0);

  const competitors = [
    {
      name: 'Major Private Insurer', icon: <Building2 size={18} />,
      problems: ['Manual verification dependency', 'Limited transparency in decisions', 'Expensive policies, hidden terms', 'Customer complaint backlog'],
      auditId: 'CS-2026-01', vulnerability: 84, span: 'md:col-span-2'
    },
    {
      name: 'Legacy General Insurer', icon: <Car size={18} />,
      problems: ['30–60 day settlement delays', 'Customer dissatisfaction trends', 'Rule-based fraud detection only', 'No explainability layer'],
      auditId: 'CS-2026-02', vulnerability: 92, span: 'md:col-span-1'
    },
    {
      name: 'Digital-First Insurer', icon: <Layers size={18} />,
      problems: ['Claim processing bottlenecks', 'Manual inspection dependency', 'Poor real-time communication', 'High escalaion rates'],
      auditId: 'CS-2026-03', vulnerability: 68, span: 'md:col-span-1'
    },
    {
      name: 'Leading Multinational JV', icon: <TrendingUp size={18} />,
      problems: ['Complicated claim process', 'No live claim status updates', 'Manual operational bottlenecks', 'Slow investigator pipelines'],
      auditId: 'CS-2026-04', vulnerability: 75, span: 'md:col-span-2'
    },
    {
      name: 'Health Insurance Specialist', icon: <Stethoscope size={18} />,
      problems: ['Cashless claim rejections', 'Hospital coordination failures', 'Delayed reimbursement cycles', 'Opaque exclusion logic'],
      auditId: 'CS-2026-05', vulnerability: 89, span: 'md:col-span-2'
    }
  ];

  const industryProblems = [
    { icon: <Clock size={22} />, title: 'Claim Delays', desc: 'Average settlement takes 30–90 days across Indian insurers.' },
    { icon: <Users size={22} />, title: 'Poor Communication', desc: 'Policyholders are left in the dark with no real-time updates.' },
    { icon: <Eye size={22} />, title: 'Zero Clarity', desc: 'Customers never understand WHY their claims were rejected.' },
    { icon: <FileText size={22} />, title: 'Lengthy Documentation', desc: 'Redundant paperwork slows every stage of the process.' },
    { icon: <XCircle size={22} />, title: 'Unclear Rejections', desc: 'Black-box decisions erode trust and trigger IRDAI complaints.' },
    { icon: <AlertTriangle size={22} />, title: 'Slow Processing', desc: 'Manual verification costs ₹19,813 Cr - ₹22,490 Cr+ annually in fraud losses.' }
  ];

  const solutions = [
    { icon: <Zap size={22} />, title: 'Instant Risk Scoring', desc: 'XGBoost + Random Forest ensemble classifiers analyze claims in milliseconds.', tag: 'Fixes Slow Processing' },
    { icon: <Eye size={22} />, title: 'Explainable AI Decisions', desc: 'SHAP-powered plain-language reasons for every flag — no more black-box rejections.', tag: 'Fixes Unclear Rejections' },
    { icon: <Activity size={22} />, title: 'Real-Time Claim Tracking', desc: 'Live dashboard shows every claim\'s status, risk band, and progress.', tag: 'Fixes Poor Communication' },
    { icon: <FileText size={22} />, title: 'One-Click Audit Reports', desc: 'Auto-generated PDF reports with SHAP explanations and IRDAI compliance data.', tag: 'Fixes Documentation Overhead' },
    { icon: <ShieldCheck size={22} />, title: 'Human-in-the-Loop AI', desc: 'Investigators review AI recommendations, not raw data. The AI surfaces signal; humans decide.', tag: 'Fixes Manual Dependency' },
    { icon: <Award size={22} />, title: 'Customer Trust Engine', desc: 'Transparent decisions, faster settlements, and proactive communication.', tag: 'Fixes Customer Dissatisfaction' }
  ];

  const comparisonFeatures = [
    {
      metric: "Detection Speed",
      legacy: "30-90 Days (Manual)",
      claimshield: "Milliseconds (AI)",
      legacyStatus: "fail",
      csStatus: "pass"
    },
    {
      metric: "Decision Accuracy",
      legacy: "Rule-based / Subjective",
      claimshield: "98.7% Precision (ML)",
      legacyStatus: "fail",
      csStatus: "pass"
    },
    {
      metric: "Transparency",
      legacy: "Black-Box / Opaque",
      claimshield: "SHAP Explainable AI",
      legacyStatus: "fail",
      csStatus: "pass"
    },
    {
      metric: "Operational Effort",
      legacy: "High Manual Overhead",
      claimshield: "Human-in-the-Loop AI",
      legacyStatus: "fail",
      csStatus: "pass"
    },
    {
      metric: "Compliance (IRDAI)",
      legacy: "Manual Audit Trails",
      claimshield: "Auto-Generated Reports",
      legacyStatus: "fail",
      csStatus: "pass"
    }
  ];

  return (
    <div className="min-h-screen bg-blue-50/30 font-sans selection:bg-blue-500/30 relative overflow-x-hidden">
      <Navbar />

      {/* Ambient Blue Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/5 rounded-full blur-[150px]" />
        <div className="absolute top-[40%] right-[-20%] w-[30%] h-[30%] bg-blue-300/10 rounded-full blur-[100px]" />
      </div>

      {/* Global Background Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
        <AnimatedGridPattern
          width={60}
          height={60}
          numSquares={40}
          maxOpacity={0.07}
          duration={3}
          repeatDelay={1}
          className="absolute inset-0 skew-y-12"
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 z-10 overflow-hidden">
        <div className="container relative z-10 mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-blue-500 font-black text-xs uppercase tracking-widest">Insurance Tech 2.0</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8"
              >
                DETECT FRAUD <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-blue-900">
                  IN MILLISECONDS.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl md:text-2xl text-slate-600 font-medium mb-12 max-w-xl leading-relaxed"
              >
                ClaimShield uses state-of-the-art AI to protect the Indian insurance ecosystem from sophisticated fraudulent claims.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="relative z-20 flex flex-col sm:flex-row items-center gap-6 mb-20"
              >
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/dashboard')}
                  className="group relative flex items-center justify-center gap-4 bg-blue-600 text-white min-w-[320px] h-20 px-12 rounded-2xl font-black text-2xl transition-all duration-300 shadow-[0_20px_50px_rgba(37,99,235,0.35)] hover:bg-blue-700 overflow-hidden border border-blue-400/30 mx-auto sm:mx-0"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <span className="shrink-0 leading-none">Launch Live Demo</span>
                  <ArrowRight size={28} className="shrink-0 group-hover:translate-x-2 transition-transform duration-300" />
                </motion.button>
              </motion.div>
            </div>

            {/* Premium Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-blue-500/10 blur-[150px] rounded-full scale-125 animate-pulse" />
              <motion.div
                animate={{
                  y: [0, -25, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10 w-full max-w-2xl"
              >
                {/* Custom Sahi Hero Visual: Shield & Scan Interface */}
                <div className="p-12 rounded-[48px] bg-white/40 backdrop-blur-3xl border border-white/40 shadow-[0_40px_100px_rgba(37,99,235,0.12)] relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent pointer-events-none" />
                  
                  {/* Scanning Line Effect */}
                  <motion.div 
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent shadow-[0_0_20px_#3b82f6] z-20 opacity-40"
                  />

                  <div className="relative z-30 flex flex-col items-center text-center">
                    <div className="size-48 bg-blue-600 rounded-[32px] flex items-center justify-center shadow-2xl mb-12 transform group-hover:rotate-6 transition-transform duration-700 relative">
                       <ShieldCheck size={96} className="text-white drop-shadow-lg" />
                       <motion.div 
                         animate={{ scale: [1, 1.2, 1] }} 
                         transition={{ duration: 2, repeat: Infinity }}
                         className="absolute inset-0 border-4 border-white/20 rounded-[32px]" 
                       />
                    </div>
                    <h3 className="text-4xl font-black text-blue-950 uppercase tracking-tighter mb-4">IND-AI ENGINE 2.0</h3>
                    <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-10 bg-blue-50 px-6 py-2 rounded-full">Indestructible Fraud Detection</p>
                    
                    <div className="grid grid-cols-2 gap-4 w-full">
                      <div className="bg-white/60 p-6 rounded-3xl border border-blue-100 flex flex-col items-center gap-2">
                        <span className="text-blue-500 font-black text-2xl uppercase">98.7%</span>
                        <span className="text-blue-950/60 font-bold text-xs uppercase tracking-wider">Accuracy Scale</span>
                      </div>
                      <div className="bg-white/60 p-6 rounded-3xl border border-blue-100 flex flex-col items-center gap-2">
                        <span className="text-blue-500 font-black text-2xl uppercase">1.2ms</span>
                        <span className="text-blue-950/60 font-bold text-xs uppercase tracking-wider">Latency Rate</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements for added depth */}
                <motion.div 
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute -top-10 -right-10 p-6 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-blue-100 flex items-center gap-4 z-40"
                >
                  <div className="size-10 bg-green-500 rounded-full flex items-center justify-center text-white"><CheckCircle size={20} /></div>
                  <div className="flex flex-col"><span className="text-xs font-black text-blue-950 uppercase">Verified</span><span className="text-[10px] text-blue-500 font-bold">Claim ID #9822</span></div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Stats Section */}
      <section className="py-24 bg-blue-500/5 backdrop-blur-sm border-y border-blue-100 overflow-hidden relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: "Annual Fraud Losses", end: "₹19,813 Cr - ₹22,495 Cr" },
              { label: "Detection Accuracy", end: 98.7, suffix: "%" },
              { label: "Faster Than Manual", end: 14, suffix: "x" },
              { label: "Explainable Decisions", end: 100, suffix: "%" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center group">
                <AnimatedStat
                  end={stat.end}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why India's Top Insurers Are Struggling */}
      <section className="py-32 relative overflow-hidden z-10">
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Industry-Wide Pain Points"
            title="Why India's Top Insurers Are Struggling"
            subtitle="Documented operational failures across leading insurance providers — before ClaimShield."
          />

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-150px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {competitors.map((cp, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                whileHover={{ y: -5, scale: 1.01 }}
                className={cn(
                  "p-8 rounded-[32px] bg-white/60 backdrop-blur-2xl border border-slate-200/50 shadow-xl hover:shadow-2xl hover:border-red-500/20 transition-all duration-500 group relative flex flex-col justify-between",
                  cp.span
                )}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-red-500/10 transition-colors" />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 block">{cp.auditId}</span>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-red-500 transition-all duration-500">
                          {cp.icon}
                        </div>
                        <h4 className="font-black text-lg text-slate-900 uppercase tracking-tighter leading-none">{cp.name}</h4>
                      </div>
                    </div>
                    
                    {/* Vulnerability Gauge */}
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90">
                        <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-slate-100" />
                        <motion.circle 
                          cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" 
                          strokeDasharray="175.92"
                          initial={{ strokeDashoffset: 175.92 }}
                          whileInView={{ strokeDashoffset: 175.92 * (1 - cp.vulnerability / 100) }}
                          transition={{ duration: 2, delay: idx * 0.2 }}
                          className="text-red-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-[10px] font-black text-slate-900 leading-none">{cp.vulnerability}%</span>
                        <span className="text-[6px] font-bold text-slate-400 uppercase tracking-tighter">Gap</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {cp.problems.map((p, pidx) => (
                      <li key={pidx} className="flex gap-3 items-start group/item">
                        <div className="mt-1 shrink-0 p-1 rounded-md bg-red-50 group-hover/item:bg-red-500 transition-colors duration-300">
                          <AlertTriangle size={10} className="text-red-500 group-hover/item:text-white transition-colors" />
                        </div>
                        <span className="text-sm font-bold text-slate-600 leading-snug group-hover/item:text-slate-950 transition-colors italic">
                          "{p}"
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 pt-4 border-t border-slate-100">
                   <div className="flex items-center justify-between">
                     <span className="text-[10px] font-black text-red-600/60 uppercase tracking-widest flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                       Efficiency Gap Critical
                     </span>
                     <span className="text-[10px] font-black text-slate-400">AUDIT VERIFIED</span>
                   </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Background Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] -z-0 pointer-events-none" />
      </section>

      {/* ─── TECHNICAL SUPERIORITY GRID ─── */}
      <section className="py-24 relative z-10 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="ClaimShield vs. The Status Quo"
            title="The New Standard in Fraud Protection"
            subtitle="Engineered to dominate the legacy insurance landscape with 100% precision."
          />

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-150px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
          >
            {comparisonFeatures.map((feat, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative p-1 rounded-[40px] bg-gradient-to-br from-blue-400/20 to-transparent hover:from-blue-500/40 transition-all duration-500 shadow-xl overflow-hidden"
              >
                <div className="bg-white rounded-[38px] p-10 h-full flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-blue-100 transition-colors" />
                  
                  <div className="relative z-10">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-6 block">{feat.metric}</span>
                    <h3 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-8 uppercase break-words">
                      {feat.claimshield}
                    </h3>

                    <div className="flex items-center gap-2 mb-10">
                       <CheckCircle size={14} strokeWidth={3} className="text-blue-500" />
                       <span className="text-xs font-black text-blue-900/60 uppercase tracking-widest leading-none">Indestructible Result</span>
                    </div>
                  </div>

                  <div className="relative z-10 pt-6 border-t border-slate-50 flex flex-col gap-2">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Legacy Limitations</span>
                    <span className="text-lg font-bold text-slate-400 line-through decoration-slate-200">
                      {feat.legacy}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* AI Investigation Section */}
      <section id="solution" className="py-24 bg-blue-50/20 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4">
          <SectionHeader 
            badge="The ClaimShield Answer"
            title="Every Problem. One Platform."
            subtitle="ClaimShield is purpose-built to eliminate every challenge the Indian insurance industry faces."
          />

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-150px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
          >
            {solutions.map((item, idx) => (
              <motion.div 
                key={idx}
                variants={fadeUp}
                className="bg-white/90 backdrop-blur-sm p-8 rounded-[32px] border border-blue-50 shadow-xl relative group hover:border-blue-200 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-3 tracking-tight uppercase">{item.title}</h4>
                <p className="text-slate-600 font-medium text-sm leading-relaxed mb-6">{item.desc}</p>
                <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase text-blue-600 tracking-widest bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  {item.tag}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="group relative flex items-center justify-center gap-4 bg-blue-600 text-white min-w-[320px] px-16 py-8 rounded-2xl font-black text-2xl transition-all duration-500 shadow-[0_25px_60px_rgba(37,99,235,0.35)] hover:-translate-y-2 hover:bg-blue-700 active:scale-95 mx-auto"
            >
              <span className="shrink-0 leading-none">Get Started for Free</span>
              <ArrowRight size={28} className="shrink-0 group-hover:translate-x-3 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>





      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="py-24 relative z-10 overflow-hidden bg-white">
        <div className="container relative z-10 mx-auto px-4">
          <SectionHeader
            badge="Simple 5-Step Process"
            title="From Claim to Decision in Minutes"
            subtitle="ClaimShield's automated pipeline eliminates bottlenecks at every stage."
          />

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-150px' }}
            variants={staggerContainer}
            className="flex flex-wrap justify-center gap-6"
          >
            {[
              { step: "01", title: "Upload Claim Data", desc: "Structured CSV or JSON input via secure API or dashboard upload." },
              { step: "02", title: "AI Risk Scoring", desc: "Ensemble of XGBoost + Random Forest scores fraud probability in ms." },
              { step: "03", title: "SHAP Explainability", desc: "Feature importance is computed and translated to plain language." },
              { step: "04", title: "Investigator Review", desc: "Human-in-the-loop: investigator approves, escalates, or rejects." },
              { step: "05", title: "Audit Report Export", desc: "One-click PDF with full SHAP explanation for IRDAI compliance." }
            ].map((s, idx) => (
              <motion.div
                key={s.step}
                variants={fadeUp}
                className="group relative flex flex-col w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(20%-1.5rem)] bg-white/90 backdrop-blur-sm border border-slate-100 rounded-[32px] p-8 hover:border-blue-500/20 hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-black mb-10 shadow-lg">
                  {s.step}
                </div>
                <h3 className="text-xl font-black text-slate-950 mb-3 tracking-tight leading-tight">{s.title}</h3>
                <p className="text-sm font-bold text-slate-500 leading-relaxed">{s.desc}</p>
                {idx < 4 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-slate-200">
                    <ChevronRight size={32} />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 skew-y-6" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-8xl font-black text-slate-950 tracking-tighter leading-none mb-12">
            SECURING THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-400 to-slate-900">
              FUTURE.
            </span>
          </h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex flex-col sm:flex-row gap-8 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/dashboard')}
              className="group relative flex items-center justify-center gap-6 bg-blue-600 text-white min-w-[320px] h-24 px-16 rounded-2xl font-black text-2xl transition-all duration-300 shadow-[0_25px_60px_rgba(37,99,235,0.35)] hover:bg-blue-700 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="shrink-0 leading-none">Launch Live Demo</span>
              <ArrowRight size={32} className="shrink-0 group-hover:translate-x-3 transition-transform duration-300" />
            </motion.button>

            <button
              onClick={() => navigate('/technology')}
              className="group flex items-center justify-center gap-4 bg-white text-blue-900 min-w-[320px] px-16 py-8 rounded-2xl border-4 border-blue-100/50 font-black text-2xl transition-all duration-500 hover:-translate-y-2 hover:bg-blue-50 hover:border-blue-200 active:scale-95"
            >
              <span className="shrink-0 leading-none">Read the Tech Stack</span>
            </button>
          </motion.div>
        </div>
      </section>

      <Footer
        brandName="ClaimShield"
        brandDescription="AI-powered fraud detection for the Indian insurance ecosystem. AI Arena Hackathon 2026."
        socialLinks={[
          { icon: <Twitter />, href: "#", label: "Twitter" },
          { icon: <Linkedin />, href: "#", label: "LinkedIn" },
          { icon: <Github />, href: "#", label: "GitHub" },
          { icon: <Mail />, href: "#", label: "Email" },
        ]}
        navLinks={[
          { label: "The Problem", href: "#problem" },
          { label: "Our Solution", href: "#solution" },
          { label: "Technology", href: "/technology" },
          { label: "Live Demo", href: "/dashboard" },
        ]}
        creatorName="Team HackStorm"
        creatorUrl="https://github.com"
        brandIcon={<Shield className="w-11 h-11 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />}
      />
    </div>
  );
};
