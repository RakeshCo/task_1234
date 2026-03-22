import { useState, useEffect, useCallback, memo } from "react";
import "./Navbar.css";

// Memoized link component to prevent unnecessary re-renders
const NavLink = memo(({ href, id, children, onClick }) => (
  <li>
    <a href={href} onClick={(e) => onClick(e, id)}>
      {children}
    </a>
  </li>
));

NavLink.displayName = 'NavLink';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Optimize scroll handler with useCallback
  const handleSmoothScroll = useCallback((e, targetId) => {
    e.preventDefault();
    
    // Close menu immediately for better responsiveness
    setIsMenuOpen(false);
    
    // Use requestAnimationFrame for smoother scrolling
    requestAnimationFrame(() => {
      if (targetId === "home") {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
        return;
      }
      
      const element = document.getElementById(targetId);
      if (element) {
        // Get element position with offset for sticky navbar
        const offset = 85; // Navbar height
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  }, []);

  // Optimize toggle menu
  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
    // Prevent body scroll when menu is open
    document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
  }, [isMenuOpen]);

  // Close menu on resize (for responsive)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) {
        setIsMenuOpen(false);
        document.body.style.overflow = '';
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Handle scroll effect with passive event listener
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      if (scrolled !== isScrolled) {
        setIsScrolled(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
        document.body.style.overflow = '';
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMenuOpen]);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "products", label: "Products" },
    { id: "about", label: "About" },
    { id: "faq", label: "FAQ" },
    { id: "blog", label: "Blog" }
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div className="logo-wrapper">
          <span className="logo-icon"></span>
          <div className="logo-text">
            <span className="logo-main">Digital</span>
            <span className="logo-accent">Marketing</span>
          </div>
        </div>

        <ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
          {navItems.map(item => (
            <NavLink
              key={item.id}
              href={`#${item.id}`}
              id={item.id}
              onClick={handleSmoothScroll}
            >
              {item.label}
            </NavLink>
          ))}
          <li className="mobile-cta">
            <a
              href="#contact"
              className="nav-cta-btn mobile-cta-btn"
              onClick={(e) => handleSmoothScroll(e, "contact")}
            >
              Get In Touch →
            </a>
          </li>
        </ul>

        <div className="nav-right">
          <a
            href="#contact"
            className="nav-cta-btn"
            onClick={(e) => handleSmoothScroll(e, "contact")}
          >
            Get In Touch →
          </a>
        </div>

        <div 
          className={`hamburger ${isMenuOpen ? "active" : ""}`} 
          onClick={toggleMenu}
          aria-label="Menu"
          role="button"
          tabIndex={0}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
}