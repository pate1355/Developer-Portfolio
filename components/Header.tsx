import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from './Icons';
import { PERSONAL_INFO } from '../constants';

interface HeaderProps {
  theme: string;
  onThemeSwitch: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, onThemeSwitch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = ['About', 'Projects', 'Resume', 'Blog', 'Contact'];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const scrollPosition = window.scrollY;
      const offset = 100;
      let currentActive = '';

      navLinks.forEach(link => {
        const id = link.toLowerCase();
        const section = document.getElementById(id);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop - offset && scrollPosition < sectionTop + sectionHeight - offset) {
            currentActive = id;
          }
        }
      });
      
      if ((window.innerHeight + scrollPosition) >= document.body.offsetHeight - 2) {
        currentActive = 'contact';
      }

      setActiveLink(currentActive);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="text-xl font-bold text-light-primary dark:text-dark-primary transition-colors hover:opacity-80">
          {PERSONAL_INFO.name}
        </a>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => {
            const linkId = link.toLowerCase();
            const isActive = activeLink === linkId;
            return (
              <a 
                key={link} 
                href={`#${linkId}`} 
                className={`font-medium transition-all duration-300 pb-1 border-b-2
                  ${isActive 
                    ? 'text-light-primary dark:text-dark-primary border-light-primary dark:border-dark-primary' 
                    : 'text-light-text dark:text-dark-text border-transparent hover:text-light-primary dark:hover:text-dark-primary'
                  }
                `}
              >
                {link}
              </a>
            );
          })}
        </div>
        
        <div className="flex items-center">
          <button onClick={onThemeSwitch} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors" aria-label="Toggle theme">
            {theme === 'light' ? (
              <MoonIcon className="w-6 h-6 text-light-text dark:text-dark-text" />
            ) : (
              <SunIcon className="w-6 h-6 text-light-text dark:text-dark-text" />
            )}
          </button>
          
          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 ml-2 rounded-full md:hidden hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors" aria-label="Toggle menu">
            {isMenuOpen ? (
              <CloseIcon className="w-6 h-6 text-light-text dark:text-dark-text" />
            ) : (
              <MenuIcon className="w-6 h-6 text-light-text dark:text-dark-text" />
            )}
          </button>
        </div>
      </nav>
      
      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="flex flex-col items-center space-y-4 py-6">
              {navLinks.map((link) => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="font-medium text-lg text-light-text dark:text-dark-text hover:text-light-primary dark:hover:text-dark-primary transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;