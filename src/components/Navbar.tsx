import { Link, useLocation } from 'react-router-dom';
import { HeartPulse, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'التوعية والتعليم', path: '/education' },
    { name: 'التقييم الذكي', path: '/assessment' },
    { name: 'دليل المراكز', path: '/centers' },
    { name: 'بوابة الأطباء', path: '/doctor/login' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center bg-white/40 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-primary-600 to-primary-400 text-white p-2.5 rounded-xl shadow-lg shadow-primary-500/30">
              <HeartPulse size={24} />
            </div>
            <Link to="/" className="text-2xl font-black text-gray-900 tracking-tight">
              الدرع <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-600">الوردي</span>
            </Link>
          </div>

          <nav className="hidden lg:flex gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-bold transition-all rounded-full overflow-hidden group ${
                  location.pathname === link.path ? 'text-primary-700' : 'text-gray-600 hover:text-primary-600'
                }`}
              >
                {location.pathname === link.path && (
                   <motion.div layoutId="nav-pill" className="absolute inset-0 bg-primary-50 border border-primary-100 rounded-full -z-10" />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            ))}
          </nav>

          <button
            className="lg:hidden p-2 text-gray-600 hover:text-primary-600 transition bg-gray-50 rounded-xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="lg:hidden bg-white/90 backdrop-blur-2xl border-b border-primary-100 shadow-lg absolute w-full overflow-hidden z-40"
      >
        <div className="px-4 py-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                location.pathname === link.path
                  ? 'bg-primary-50 text-primary-600 border border-primary-100'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-primary-500'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </motion.div>
    </header>
  );
}
