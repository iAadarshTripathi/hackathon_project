import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Mail, ArrowRight, UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleGoogleSuccess = async (response) => {
    try {
      const { credential } = response;
      const res = await axios.post('http://localhost:5001/api/auth/google', { credential });
      
      if (res.data.success) {
        login(res.data.user, res.data.token);
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Login Failed:', error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left: Branding panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-slate-900 p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 rotate-12 translate-x-1/2 translate-y-1/2 blur-3xl opacity-50" />
        <div className="flex items-center gap-2.5 relative z-10">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Shield size={18} className="text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-white uppercase">ClaimShield</span>
        </div>
        <div className="relative z-10">
          <div className="w-16 h-1 w-12 bg-blue-500 mb-8 rounded-full" />
          <blockquote className="text-3xl font-black text-white leading-tight mb-6 tracking-tighter uppercase">
            "Sahi" Engineering for <br />
            <span className="text-blue-400">Indestructible</span> Protection.
          </blockquote>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">— The ClaimShield Standard</p>
        </div>
        <div className="flex gap-6 text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] relative z-10">
          <span>IRDAI Compliant</span>
          <span>SOC 2 Type II</span>
          <span>98.7% Accuracy</span>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50/50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <span className="font-extrabold tracking-tight text-slate-900 uppercase">ClaimShield</span>
          </div>

          <div className="mb-12">
            <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Authorized Access</h1>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Secure investigator portal — utilize corporate identity to proceed.</p>
          </div>

          <div className="space-y-8">
            <div className="p-8 rounded-[32px] bg-white border border-slate-200 shadow-xl shadow-slate-200/50 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-blue-500/10 transition-colors" />
               <div className="relative z-10 flex flex-col items-center gap-8">
                  <div className="size-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                    <UserCircle size={40} strokeWidth={1.5} />
                  </div>
                  
                  <div className="w-full">
                    <GoogleLogin
                      onSuccess={handleGoogleSuccess}
                      onError={() => console.log('Login Failed')}
                      useOneTap
                      theme="filled_blue"
                      shape="pill"
                      width="350"
                    />
                  </div>

                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center leading-relaxed">
                    By proceeding, you acknowledge that <br /> session recording is active for audit.
                  </p>
               </div>
            </div>

            <div className="flex items-center gap-4 px-6 opacity-40">
              <div className="h-[1px] flex-1 bg-slate-200" />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secure Flow</span>
              <div className="h-[1px] flex-1 bg-slate-200" />
            </div>
          </div>

          <p className="mt-12 text-[10px] text-slate-400 text-center font-bold uppercase tracking-widest flex items-center justify-center gap-2">
            <Lock size={12} /> Indestructible SOC2 Infrastructure
          </p>
        </motion.div>
      </div>
    </div>
  );
};
