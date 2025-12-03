'use client';

import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { title: 'Home', href: '#home' },
    { title: 'Trends', href: '#trends' },
    { title: 'Showcase', href: '#showcase' },
    { title: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Hamburger Menu Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-8 left-8 z-50 p-4 rounded-full bg-white dark:bg-zinc-900 shadow-lg cursor-hover"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-zinc-900 dark:text-white" />
        ) : (
          <Menu className="w-6 h-6 text-zinc-900 dark:text-white" />
        )}
      </motion.button>

      {/* Full Screen Menu */}
      <motion.nav
        initial={{ x: '-100%' }}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed inset-0 z-40 bg-black dark:bg-white text-white dark:text-black"
      >
        <div className="flex items-center justify-center h-full">
          <ul className="space-y-8 text-center">
            {menuItems.map((item, index) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-6xl md:text-8xl font-bold hover:italic transition-all cursor-hover inline-block"
                >
                  <motion.span
                    whileHover={{ scale: 1.1, letterSpacing: '0.1em' }}
                    className="inline-block"
                  >
                    {item.title}
                  </motion.span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.nav>
    </>
  );
}
