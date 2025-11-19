
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from './Icons';

const Footer: React.FC = () => {
  const navLinks = ['Home', 'About', 'Projects', 'Contact'];
  return (
    <footer className="bg-light-bg dark:bg-dark-bg border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-600 dark:text-gray-400">&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All Rights Reserved.</p>
          </div>
          
          <div className="flex space-x-6">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary transition-transform hover:scale-110"><GitHubIcon className="w-6 h-6"/></a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary transition-transform hover:scale-110"><LinkedInIcon className="w-6 h-6"/></a>
            <a href={PERSONAL_INFO.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary transition-transform hover:scale-110"><TwitterIcon className="w-6 h-6"/></a>
          </div>

          <div className="flex space-x-6">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-gray-600 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
