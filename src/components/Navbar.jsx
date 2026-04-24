import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { siteContent } from '../data/content';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {siteContent.brand.logoText}
          </motion.span>
        </Link>
        
        <div className="nav-links desktop-only">
          {siteContent.navigation.map((link, index) => (
            <Link 
              key={index} 
              to={link.path} 
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {link.label}
              </motion.span>
            </Link>
          ))}
        </div>
        
        <button className="mobile-toggle hide-desktop" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          className="mobile-menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {siteContent.navigation.map((link, index) => (
            <Link 
              key={index} 
              to={link.path} 
              className="mobile-link"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      )}
      
      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          padding: 24px 0;
          z-index: 1000;
          transition: var(--transition-smooth);
        }
        
        .navbar.scrolled {
          padding: 16px 0;
          background-color: rgba(250, 249, 246, 0.9);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border-color);
        }
        
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo {
          font-family: var(--font-serif);
          font-size: 24px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-primary);
        }
        
        .nav-links {
          display: flex;
          gap: 32px;
        }
        
        .nav-link {
          font-size: 14px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
        }
        
        .nav-link:hover, .nav-link.active {
          color: var(--text-primary);
        }
        
        .mobile-link {
          display: block;
          padding: 16px;
          text-align: center;
          font-size: 18px;
          border-bottom: 1px solid var(--border-color);
        }
        
        .hide-desktop { display: none; }
        
        @media (max-width: 768px) {
          .desktop-only { display: none; }
          .hide-desktop { display: block; }
          
          .mobile-menu {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: var(--bg-primary);
            padding-bottom: 20px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.05);
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
