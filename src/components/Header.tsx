import { motion } from 'framer-motion';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-[#002D62] text-white shadow-lg sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-[#00AEEF] rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold">ExpertSearch</span>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-8">
            <motion.a
              href="#accueil"
              whileHover={{ y: -2 }}
              className="text-white hover:text-[#00AEEF] transition-colors font-medium"
            >
              Accueil
            </motion.a>
            <motion.a
              href="#recherche"
              whileHover={{ y: -2 }}
              className="text-white hover:text-[#00AEEF] transition-colors font-medium"
            >
              Recherche
            </motion.a>
            <motion.a
              href="#experts"
              whileHover={{ y: -2 }}
              className="text-white hover:text-[#00AEEF] transition-colors font-medium"
            >
              Experts
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              className="text-white hover:text-[#00AEEF] transition-colors font-medium"
            >
              Contact
            </motion.a>
          </nav>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#00AEEF] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 space-y-4"
          >
            <a href="#accueil" className="block text-white hover:text-[#00AEEF] transition-colors">Accueil</a>
            <a href="#recherche" className="block text-white hover:text-[#00AEEF] transition-colors">Recherche</a>
            <a href="#experts" className="block text-white hover:text-[#00AEEF] transition-colors">Experts</a>
            <a href="#contact" className="block text-white hover:text-[#00AEEF] transition-colors">Contact</a>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
