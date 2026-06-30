import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, UserPlus, Mail, Lock, User, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(null);

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegister) {
      if (!name.trim()) return showToast('Nama tidak boleh kosong!', 'error');
      if (!email.trim()) return showToast('Email tidak boleh kosong!', 'error');
      if (password.length < 4) return showToast('Kata sandi minimal 4 karakter!', 'error');

      const result = register(name, email, password);
      if (result.success) {
        showToast(result.message, 'success');
        setTimeout(() => navigate('/'), 1000);
      } else {
        showToast(result.message, 'error');
      }
    } else {
      if (!email.trim()) return showToast('Email tidak boleh kosong!', 'error');
      if (!password.trim()) return showToast('Kata sandi tidak boleh kosong!', 'error');

      const result = login(email, password);
      if (result.success) {
        showToast(result.message, 'success');
        setTimeout(() => navigate('/'), 1000);
      } else {
        showToast(result.message, 'error');
      }
    }
  };

  const switchMode = () => {
    setIsRegister(!isRegister);
    setName('');
    setEmail('');
    setPassword('');
    setToast(null);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-6 py-3 rounded-xl shadow-2xl text-white font-semibold text-sm transition-all duration-300 ${
          toast.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'
        }`}>
          {toast.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
          {toast.message}
        </div>
      )}

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 p-8" data-aos="fade-up">

        {/* Header */}
        <div className="text-center mb-8">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-300 ${
            isRegister ? 'bg-[#FFC107]/20' : 'bg-[#008BDC]/10'
          }`}>
            {isRegister
              ? <UserPlus className="w-8 h-8 text-[#FFC107]" />
              : <LogIn className="w-8 h-8 text-[#008BDC]" />
            }
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isRegister ? 'Buat Akun Baru' : 'Masuk ke Akun Anda'}
          </h1>
          <p className="text-slate-500 mt-2">
            {isRegister
              ? 'Daftar untuk mulai membaca ribuan koleksi buku!'
              : 'Selamat datang kembali! Silakan masuk untuk melanjutkan.'
            }
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name (Register only) */}
          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Lengkap</label>
              <div className="relative">
                <User className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#008BDC] focus:border-transparent focus:outline-none transition-all"
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#008BDC] focus:border-transparent focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Kata Sandi</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder={isRegister ? 'Minimal 4 karakter' : 'Masukkan kata sandi'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#008BDC] focus:border-transparent focus:outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className={`w-full py-3 px-6 rounded-xl font-bold transition-all duration-300 hover:scale-[1.02] shadow-md ${
              isRegister
                ? 'bg-[#008BDC] hover:bg-blue-600 text-white'
                : 'bg-[#FFC107] hover:bg-yellow-500 text-black'
            }`}
          >
            {isRegister ? 'Daftar Sekarang' : 'Masuk'}
          </button>
        </form>

        {/* Bottom text */}
        <p className="text-center text-sm text-slate-500 mt-6">
          {isRegister ? 'Sudah punya akun? ' : 'Belum punya akun? '}
          <button onClick={switchMode} className="text-[#008BDC] font-semibold hover:underline">
            {isRegister ? 'Masuk di sini' : 'Daftar Sekarang'}
          </button>
        </p>
      </div>
    </div>
  );
}
