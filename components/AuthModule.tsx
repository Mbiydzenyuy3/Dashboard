// /home/leila/Downloads/kith-contact-insights/components/AuthModal.tsx

import React, { useState } from "react";
import { X, Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "../components/contexts/AuthContext";

const AuthModal: React.FC = () => {
  const { closeAuthModal, login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isLogin) {
        await login(formData.email);
      } else {
        await signup(formData.email, formData.name);
      }
    } catch (error) {
      console.error("Auth error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4'>
      <div className='bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20 dark:border-slate-800'>
        <div className='p-8 relative'>
          <button
            onClick={closeAuthModal}
            className='absolute top-6 right-6 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400'
          >
            <X size={20} />
          </button>

          <div className='mb-8'>
            <h2 className='text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tight'>
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className='text-slate-500 dark:text-slate-400 font-medium'>
              {isLogin
                ? "Enter your details to access your dashboard."
                : "Start monitoring your apps in seconds."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className='space-y-4'>
            {!isLogin && (
              <div className='space-y-2'>
                <label className='text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1'>
                  Full Name
                </label>
                <div className='relative'>
                  <User
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
                    size={18}
                  />
                  <input
                    type='text'
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder='John Doe'
                    className='w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
                  />
                </div>
              </div>
            )}

            <div className='space-y-2'>
              <label className='text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1'>
                Email Address
              </label>
              <div className='relative'>
                <Mail
                  className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
                  size={18}
                />
                <input
                  type='email'
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder='john@example.com'
                  className='w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
                />
              </div>
            </div>

            <div className='space-y-2'>
              <label className='text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1'>
                Password
              </label>
              <div className='relative'>
                <Lock
                  className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
                  size={18}
                />
                <input
                  type='password'
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder='••••••••'
                  className='w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
                />
              </div>
            </div>

            <button
              type='submit'
              disabled={isLoading}
              className='w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-indigo-200 dark:shadow-none mt-6 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed'
            >
              {isLoading ? (
                <Loader2 size={18} className='animate-spin' />
              ) : (
                <>
                  {isLogin ? "Sign In" : "Create Account"}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className='mt-8 text-center'>
            <p className='text-sm text-slate-500 dark:text-slate-400 font-medium'>
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className='text-indigo-600 dark:text-indigo-400 font-bold hover:underline'
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
