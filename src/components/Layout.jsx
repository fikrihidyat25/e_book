import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Search, BookOpen, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navbar Container - Floating Pill */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <header className="bg-[#008BDC]/70 backdrop-blur-xl border border-white/20 text-white shadow-2xl rounded-full w-full max-w-6xl relative overflow-hidden pointer-events-auto">

          <div className="px-6 py-3 relative z-10">
            <div className="flex justify-between items-center">
              {/* Logo */}
              <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer mr-6">
                <BookOpen className="w-7 h-7 text-[#FFC107]" />
                <Link to="/" className="font-bold text-xl tracking-tight hidden sm:block">Perpus.org</Link>
              </div>

              {/* Desktop Menu */}
              <nav className="hidden lg:flex items-center gap-2 mx-4">
                <Link to="/" className={`px-5 py-1.5 rounded-full font-medium transition-all duration-300 ${
                  isActive('/') ? 'liquid-glass-active' : 'hover:text-[#FFC107]'
                }`}>Beranda</Link>
                <Link to="/kategori" className={`px-5 py-1.5 rounded-full font-medium transition-all duration-300 ${
                  isActive('/kategori') ? 'liquid-glass-active' : 'hover:text-[#FFC107]'
                }`}>Kategori</Link>
                <Link to="/paket" className={`px-5 py-1.5 rounded-full font-medium transition-all duration-300 ${
                  isActive('/paket') ? 'liquid-glass-active' : 'hover:text-[#FFC107]'
                }`}>Paket</Link>
              </nav>

              {/* Search and Login/Profile (Desktop) */}
              <div className="hidden md:flex items-center gap-4 ml-auto">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Cari buku..." 
                    className="pl-10 pr-4 py-2 rounded-full text-slate-900 bg-white/90 border-none focus:bg-white focus:ring-2 focus:ring-[#FFC107] focus:outline-none w-56 lg:w-64 transition-all shadow-inner text-sm"
                  />
                  <Search className="w-4 h-4 text-slate-500 absolute left-4 top-2.5" />
                </div>
                {user ? (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#FFC107] flex items-center justify-center text-black font-bold text-sm shadow-md">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium hidden lg:block max-w-[100px] truncate">{user.name}</span>
                    <button
                      onClick={() => { logout(); navigate('/'); }}
                      className="text-white/70 hover:text-red-300 transition-colors p-1"
                      title="Keluar"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/login" 
                    className="bg-[#FFC107] hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-full transition-transform hover:scale-105 shadow-md text-sm whitespace-nowrap"
                  >
                    Login
                  </Link>
                )}
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden flex items-center ml-auto">
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-white hover:text-[#FFC107] focus:outline-none p-1"
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </header>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-20 left-4 right-4 bg-[#008BDC]/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden pointer-events-auto border border-white/20">
            <div className="px-4 py-4 space-y-2 flex flex-col">
              <Link to="/" className="block px-4 py-3 rounded-xl font-medium hover:bg-blue-800 transition-colors text-white" onClick={() => setIsMenuOpen(false)}>Beranda</Link>
              <Link to="/kategori" className="block px-4 py-3 rounded-xl font-medium hover:bg-blue-800 transition-colors text-white" onClick={() => setIsMenuOpen(false)}>Kategori</Link>
              <Link to="/paket" className="block px-4 py-3 rounded-xl font-medium hover:bg-blue-800 transition-colors text-white" onClick={() => setIsMenuOpen(false)}>Paket</Link>
              
              <div className="mt-4 pt-4 border-t border-blue-600">
                <div className="relative mb-4">
                  <input 
                    type="text" 
                    placeholder="Cari buku..." 
                    className="pl-10 pr-4 py-3 w-full rounded-full text-slate-900 bg-white border-none focus:ring-2 focus:ring-[#FFC107] focus:outline-none"
                  />
                  <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
                </div>
                {user ? (
                  <button
                    onClick={() => { logout(); setIsMenuOpen(false); navigate('/'); }}
                    className="block text-center w-full bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-3 rounded-full transition-colors"
                  >
                    Keluar ({user.name})
                  </button>
                ) : (
                  <Link 
                    to="/login" 
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-center w-full bg-[#FFC107] hover:bg-yellow-500 text-black font-semibold px-4 py-3 rounded-full transition-colors"
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-slate-50 pt-28 pb-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-6 h-6 text-[#FFC107]" />
              <span className="font-bold text-xl text-white">Perpus.org</span>
            </div>
            <p className="text-slate-400 max-w-sm">
              Membaca jendela dunia. Temukan ribuan koleksi buku berkualitas dalam genggaman Anda. Mulai petualangan literasimu hari ini.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Tautan</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-white transition-colors">Beranda</Link></li>
              <li><Link to="/kategori" className="hover:text-white transition-colors">Kategori</Link></li>
              <li><Link to="/paket" className="hover:text-white transition-colors">Paket Langganan</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Bantuan</h3>
            <ul className="space-y-2">
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/kontak" className="hover:text-white transition-colors">Hubungi Kami</Link></li>
              <li><Link to="/syarat-ketentuan" className="hover:text-white transition-colors">Syarat & Ketentuan</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} tiara cantik hak milik tiara.
        </div>
      </footer>
    </div>
  );
}
