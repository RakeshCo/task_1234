import { useState, useCallback, memo, useEffect } from "react";
import "./Footer.css";

// Memoized social icon component
const SocialIcon = memo(({ href, icon, label, className }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className={`social-icon ${className}`}
    aria-label={label}
    title={label}
  >
    {icon}
  </a>
));

SocialIcon.displayName = 'SocialIcon';

// Memoized footer link component
const FooterLink = memo(({ href, children, isExternal = false, badge }) => (
  <li>
    <a 
      href={href} 
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {badge && <span className="hot-badge" aria-label="Hiring now">{badge}</span>}
    </a>
  </li>
));

FooterLink.displayName = 'FooterLink';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState(null);

  const handleSubscribe = useCallback(async (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setSubscribeStatus('error');
      setTimeout(() => setSubscribeStatus(null), 3000);
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Track newsletter subscription
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'generate_lead', {
          currency: 'INR',
          value: 0,
          method: 'newsletter'
        });
      }
      
      // Store email for retargeting (in production, send to API)
      localStorage.setItem('newsletterEmail', email);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setSubscribeStatus('success');
      setEmail('');
      
      setTimeout(() => setSubscribeStatus(null), 3000);
    } catch (error) {
      setSubscribeStatus('error');
      setTimeout(() => setSubscribeStatus(null), 3000);
    } finally {
      setIsSubmitting(false);
    }
  }, [email]);

  // Generate JSON-LD structured data for footer
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ZapTech",
    "url": typeof window !== 'undefined' ? window.location.origin : '',
    "logo": `${typeof window !== 'undefined' ? window.location.origin : ''}/logo.png`,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-555-123-4567",
      "contactType": "customer service",
      "areaServed": "US",
      "availableLanguage": ["English"]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Tech Street",
      "addressLocality": "Silicon Valley",
      "addressRegion": "CA",
      "postalCode": "94025",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://facebook.com/zaptech",
      "https://twitter.com/zaptech",
      "https://linkedin.com/company/zaptech",
      "https://instagram.com/zaptech",
      "https://github.com/zaptech",
      "https://youtube.com/zaptech"
    ]
  };

  // Social media icons with proper SVG paths
  const socialIcons = [
    {
      href: "https://facebook.com/zaptech",
      className: "facebook",
      label: "Follow us on Facebook",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
        </svg>
      )
    },
    {
      href: "https://twitter.com/zaptech",
      className: "twitter",
      label: "Follow us on Twitter",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
        </svg>
      )
    },
    {
      href: "https://linkedin.com/company/zaptech",
      className: "linkedin",
      label: "Connect on LinkedIn",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
      )
    },
    {
      href: "https://instagram.com/zaptech",
      className: "instagram",
      label: "Follow us on Instagram",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
        </svg>
      )
    },
    {
      href: "https://github.com/zaptech",
      className: "github",
      label: "Star us on GitHub",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
        </svg>
      )
    },
    {
      href: "https://youtube.com/zaptech",
      className: "youtube",
      label: "Subscribe on YouTube",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/>
        </svg>
      )
    }
  ];

  // Footer links data for better maintainability
  const quickLinks = [
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Our Services" },
    { href: "/products", label: "Products" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
    { href: "/careers", label: "Careers", badge: "Hiring!" }
  ];

  const supportLinks = [
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact Us" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/returns", label: "Returns & Refunds" },
    { href: "/support", label: "24/7 Support" }
  ];

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <footer className="footer" role="contentinfo">
        <div className="footer-wave" aria-hidden="true">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                  className="wave-fill"></path>
          </svg>
        </div>
        
        <div className="footer-content">
          <div className="footer-container">
            {/* Brand Section */}
            <div className="footer-section brand-section">
              <h2 className="footer-logo" itemProp="name">Zap<span>Tech</span></h2>
              <p className="brand-description" itemProp="description">
                Empowering businesses with cutting-edge technology solutions. 
                Innovation meets excellence.
              </p>
              <div className="newsletter">
                <h4>Subscribe to Newsletter</h4>
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Email address for newsletter"
                    required
                    disabled={isSubmitting}
                  />
                  <button 
                    type="submit" 
                    className="subscribe-btn"
                    disabled={isSubmitting}
                    aria-label={isSubmitting ? "Subscribing..." : "Subscribe to newsletter"}
                  >
                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </form>
                {subscribeStatus === 'success' && (
                  <p className="subscribe-success" role="alert">✓ Subscribed successfully!</p>
                )}
                {subscribeStatus === 'error' && (
                  <p className="subscribe-error" role="alert">✗ Please enter a valid email.</p>
                )}
              </div>
            </div>

            {/* Quick Links Section */}
            <div className="footer-section">
              <h3 className="section-title">Quick Links</h3>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <FooterLink 
                    key={index}
                    href={link.href}
                    badge={link.badge}
                  >
                    {link.label}
                  </FooterLink>
                ))}
              </ul>
            </div>

            {/* Support Section */}
            <div className="footer-section">
              <h3 className="section-title">Support</h3>
              <ul className="footer-links">
                {supportLinks.map((link, index) => (
                  <FooterLink key={index} href={link.href}>
                    {link.label}
                  </FooterLink>
                ))}
              </ul>
            </div>

            {/* Contact & Social Section */}
            <div className="footer-section">
              <h3 className="section-title">Get in Touch</h3>
              <div className="contact-info" itemScope itemType="https://schema.org/PostalAddress">
                <p itemProp="streetAddress">📍 123 Tech Street, Silicon Valley, CA 94025</p>
                <p>📞 <a href="tel:+15551234567" itemProp="telephone">+1 (555) 123-4567</a></p>
                <p>✉️ <a href="mailto:hello@zaptech.com" itemProp="email">hello@zaptech.com</a></p>
              </div>
              
              <div className="social-section">
                <h4>Follow Us</h4>
                <div className="social-links">
                  {socialIcons.map((social, index) => (
                    <SocialIcon
                      key={index}
                      href={social.href}
                      className={social.className}
                      label={social.label}
                      icon={social.icon}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p className="copyright">
                © {currentYear} ZapTech. All rights reserved. | 
                <a href="/privacy"> Privacy Policy</a> | 
                <a href="/terms"> Terms of Service</a>
              </p>
              <div className="payment-methods">
                <span>Secure Payments:</span>
                <span className="payment-icon" aria-label="Credit card payment">💳</span>
                <span className="payment-icon" aria-label="Secure payment">🔒</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}