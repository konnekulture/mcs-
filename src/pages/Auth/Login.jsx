import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Coffee, Mail, Lock, LogIn, ChevronLeft, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { error: signInError } = await signIn(email, password);
      if (signInError) throw signInError;
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF0] flex flex-col items-center justify-center p-6 relative overflow-hidden">
       {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4B2C20]/5 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <Link to="/" className="inline-flex items-center text-gray-400 hover:text-[#2D1B14] mb-12 group transition-colors font-bold">
          <ChevronLeft className="h-5 w-5 mr-1 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100 flex flex-col items-center">
          <div className="bg-[#2D1B14] p-5 rounded-3xl mb-8 shadow-xl shadow-[#2D1B14]/10 border-4 border-[#FDFCF0]">
             <Coffee className="h-8 w-8 text-[#D4AF37]" />
          </div>
          
          <h1 className="text-3xl font-bold text-[#2D1B14] mb-2 text-center">Welcome Back.</h1>
          <p className="text-gray-400 mb-10 text-center font-medium">Log in to order your favorite brew.</p>

          {error && (
            <div className="w-full bg-red-50 text-red-600 p-4 rounded-2xl mb-8 flex items-start space-x-3 text-sm font-medium border border-red-100">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="w-full space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-14 pr-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Password</label>
                <button type="button" className="text-xs font-bold text-[#4B2C20] hover:text-[#D4AF37]">Forgot?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-14 pr-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-[#2D1B14] text-white py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:scale-[1.02] active:scale-100 transition-all shadow-xl shadow-[#2D1B14]/20 hover:bg-black disabled:opacity-50"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              ) : (
                <>
                  <LogIn className="h-5 w-5 text-[#D4AF37]" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-sm font-medium text-gray-400">
            New here? <Link to="/register" className="text-[#4B2C20] font-bold hover:text-[#D4AF37]">Create an account</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
