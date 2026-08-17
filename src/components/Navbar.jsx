import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiMenu, HiX, HiHome, HiChat, HiPhone, HiUserCircle, HiPhotograph } from 'react-icons/hi';
import { HiBuildingStorefront, HiOutlineInformationCircle, HiSparkles, HiSun, HiMoon } from 'react-icons/hi2';
import { useTheme } from '../context/ThemeContext';

const links = [
  { label: 'Home', href: '#hero', icon: HiHome },
  { label: 'About', href: '#about', icon: HiOutlineInformationCircle },
  { label: 'Services', href: '#amenities', icon: HiSparkles },
  { label: 'Fleet', href: '#rooms', icon: HiBuildingStorefront },
  { label: 'Gallery', href: '#gallery', icon: HiPhotograph },
  { label: 'Testimonials', href: '#testimonials', icon: HiChat },
  { label: 'Contact', href: '#contact', icon: HiPhone },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = links.map(l => l.href.substring(1));
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      setActiveSection(current || '');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-4 left-0 right-0 z-50 px-4 transition-all duration-500 ${
      scrolled 
        ? 'top-3' 
        : 'top-4'
    }`}>
      <div className={`max-w-7xl mx-auto transition-all duration-500 ${
        scrolled 
          ? 'bg-white/98 dark:bg-gray-800/98 backdrop-blur-xl shadow-2xl shadow-black/10 border border-white/20 dark:border-gray-700/20' 
          : 'bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg shadow-lg shadow-black/5 border border-white/30 dark:border-gray-700/30'
      } rounded-2xl md:rounded-3xl`}>
        
        <div className="flex items-center justify-between h-16 md:h-20 px-4 sm:px-6 lg:px-8">
          <Link 
            to="/" 
            className="group flex items-center gap-3 font-heading text-xl text-olive dark:text-gold font-bold tracking-wide hover:opacity-80 transition-all duration-300"
          >
            <span className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-amber-500 text-white flex items-center justify-center text-sm font-bold shadow-lg shadow-gold/20 group-hover:scale-105 transition-transform duration-300">
              YC
              <span className="absolute inset-0 rounded-xl bg-white/20 animate-pulse"></span>
            </span>
           <span className="text-sm sm:text-base md:text-xl whitespace-nowrap font-sans tracking-wide uppercase">
  Your Cab Company
</span>
          </Link>

          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-700 dark:text-gray-300">
            {links.map((l) => {
              const Icon = l.icon;
              const isActive = activeSection === l.href.substring(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'text-gold bg-gold/10 shadow-sm'
                      : 'hover:text-gold hover:bg-gold/5'
                  }`}
                >
                  <Icon className={`text-lg transition-transform duration-300 ${
                    isActive ? 'scale-110' : 'group-hover:scale-110'
                  }`} />
                  {l.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gold rounded-full"></span>
                  )}
                </a>
              );
            })}
            
            <div className="w-px h-6 bg-gray-200 dark:bg-gray-600 mx-2" />

            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-10 h-10 rounded-xl text-gray-500 dark:text-gray-400 hover:text-gold hover:bg-gold/5 transition-all duration-300"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <HiSun className="text-lg" /> : <HiMoon className="text-lg" />}
            </button>
            
            <a
              href="/admin/login"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-gray-500 dark:text-gray-400 hover:text-gold hover:bg-gold/5 transition-all duration-300 text-xs font-medium border border-transparent hover:border-gold/20"
            >
              <HiUserCircle className="text-lg" />
              Admin
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-500 dark:text-gray-400 hover:text-gold hover:bg-gold/5 transition-all duration-300"
            >
              {theme === 'dark' ? <HiSun className="text-lg" /> : <HiMoon className="text-lg" />}
            </button>
            <button
              className="relative w-10 h-10 flex items-center justify-center rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gold/5 hover:text-gold transition-all duration-300"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? (
                <HiX size={24} />
              ) : (
                <HiMenu size={24} />
              )}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg rounded-2xl mx-4 mb-4 p-4 space-y-1 animate-slideDown border border-white/20 dark:border-gray-700/20 shadow-xl">
            {links.map((l) => {
              const Icon = l.icon;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gold hover:bg-gold/5 transition-all duration-300 group"
                >
                  <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-gold/5 group-hover:bg-gold/10 transition-colors">
                    <Icon className="text-xl text-gold" />
                  </span>
                  {l.label}
                  <span className="ml-auto text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                </a>
              );
            })}
            
            <div className="pt-3 mt-2 border-t border-gray-100 dark:border-gray-700">
              <a
                href="/admin/login"
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gold hover:bg-gold/5 transition-all duration-300"
              >
                <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-700">
                  <HiUserCircle className="text-xl" />
                </span>
                Admin Dashboard
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
