import { useState } from 'react';
import { navItems } from '../../../data/profile';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  /**
   * Smooth-scrolls to a section and closes the mobile menu, so navigation
   * stays decoupled from routing.
   */
  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  /**
   * Fixed header. Its blur and background opacity are driven by the scroll
   * listener in the Home page. Inline nav on md+ screens, a toggled menu on
   * mobile.
   */
  return (
    <header
      id="main-header"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 backdrop-blur-sm bg-black/80"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center justify-between" aria-label="Main">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-xl font-bold font-['Inter'] text-[#D8ECF8] cursor-pointer"
          >
            Theekshana Gimhan
          </button>

          {/* Desktop navigation */}
          <ul className="hidden md:flex items-center space-x-8 font-['Inter']">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="text-white/80 hover:text-[#D8ECF8] transition-colors duration-300 cursor-pointer relative group"
                >
                  {item.label}
                  {/* Decorative underline animation on hover */}
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#D8ECF8] to-transparent group-hover:w-full transition-all duration-300"></div>
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden text-white/80 hover:text-[#D8ECF8] transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <i className={`ph ${menuOpen ? 'ph-x' : 'ph-list'} text-2xl`}></i>
          </button>
        </nav>

        {/* Mobile navigation */}
        {menuOpen && (
          <ul id="mobile-menu" className="md:hidden mt-4 pb-2 space-y-1 font-['Inter']">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="w-full text-left py-3 text-white/80 hover:text-[#D8ECF8] border-b border-white/5 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
