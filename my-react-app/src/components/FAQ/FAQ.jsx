import { useState, useCallback, useMemo, memo, useEffect } from "react";
import "./FAQ.css";

// Memoized FAQ item component for better performance
const FAQItem = memo(({ item, index, isOpen, onToggle }) => {
  const handleToggle = useCallback(() => {
    onToggle(index);
  }, [index, onToggle]);

  // Generate unique ID for accessibility
  const questionId = `faq-question-${item.id}`;
  const answerId = `faq-answer-${item.id}`;

  return (
    <div 
      className={`faq-item ${isOpen ? 'active' : ''}`}
      itemScope
      itemProp="mainEntity"
      itemType="https://schema.org/Question"
    >
      <div 
        className="faq-question"
        onClick={handleToggle}
        id={questionId}
        aria-expanded={isOpen}
        aria-controls={answerId}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
          }
        }}
      >
        <div className="question-content">
          <span 
            className="question-icon" 
            aria-hidden="true"
          >
            {isOpen ? '−' : '+'}
          </span>
          <h3 itemProp="name">{item.question}</h3>
        </div>
        <div className="question-arrow" aria-hidden="true">
          <svg 
            className={`arrow-icon ${isOpen ? 'rotate' : ''}`}
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M6 9L12 15L18 9" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      
      <div 
        className={`faq-answer ${isOpen ? 'show' : ''}`}
        id={answerId}
        aria-labelledby={questionId}
        role="region"
        itemScope
        itemProp="acceptedAnswer"
        itemType="https://schema.org/Answer"
      >
        <p itemProp="text">{item.answer}</p>
      </div>
    </div>
  );
});

FAQItem.displayName = 'FAQItem';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const faqData = useMemo(() => [
    {
      id: 1,
      question: "What digital marketing services do you offer?",
      answer: "We offer a comprehensive range of digital marketing services including SEO optimization, social media marketing, content marketing, PPC advertising, email marketing, and analytics reporting. Our services are tailored to meet your specific business goals and target audience.",
      category: "services",
      keywords: ["seo", "social media", "ppc", "email", "analytics"]
    },
    {
      id: 2,
      question: "How long does it take to see results?",
      answer: "Results vary depending on the service and your business goals. SEO typically shows noticeable improvements in 3-6 months, while PPC and social media campaigns can generate results within the first few weeks. We provide monthly reports to track your progress and ROI.",
      category: "timeline",
      keywords: ["results", "timeline", "roi", "tracking"]
    },
    {
      id: 3,
      question: "Do you offer custom pricing plans?",
      answer: "Yes! We understand that every business has unique needs. We offer customized pricing plans based on your specific requirements, budget, and goals. Contact us for a personalized quote tailored to your business.",
      category: "pricing",
      keywords: ["custom", "pricing", "budget", "quote"]
    },
    {
      id: 4,
      question: "How do you measure campaign success?",
      answer: "We use advanced analytics tools to track key performance indicators (KPIs) such as website traffic, conversion rates, engagement metrics, ROI, and more. You'll receive detailed monthly reports with actionable insights.",
      category: "analytics",
      keywords: ["kpi", "tracking", "reports", "metrics"]
    },
    {
      id: 5,
      question: "Can I cancel my subscription anytime?",
      answer: "Absolutely! We offer flexible subscription plans with no long-term contracts. You can cancel or modify your plan at any time with 30 days notice. No hidden fees or cancellation charges.",
      category: "policies",
      keywords: ["cancel", "subscription", "refund", "flexible"]
    },
    {
      id: 6,
      question: "What makes your agency different?",
      answer: "We combine data-driven strategies with creative excellence. Our team provides personalized attention, transparent reporting, and a results-focused approach. We're committed to your success and work as an extension of your team.",
      category: "about",
      keywords: ["unique", "different", "approach", "team"]
    }
  ], []);

  // Filter FAQ based on search
  const filteredFaqs = useMemo(() => {
    if (!searchTerm) return faqData;
    
    const term = searchTerm.toLowerCase();
    return faqData.filter(item => 
      item.question.toLowerCase().includes(term) ||
      item.answer.toLowerCase().includes(term) ||
      item.keywords.some(keyword => keyword.includes(term))
    );
  }, [faqData, searchTerm]);

  const toggleFAQ = useCallback((index) => {
    setOpenIndex(prevIndex => prevIndex === index ? null : index);
    
    // Track FAQ interaction for analytics
    if (typeof window !== 'undefined' && window.gtag && filteredFaqs[index]) {
      window.gtag('event', 'view_item', {
        items: [{ 
          item_name: filteredFaqs[index].question,
          item_category: 'faq'
        }]
      });
    }
  }, [filteredFaqs]);

  // Close FAQ on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && openIndex !== null) {
        setOpenIndex(null);
      }
    };
    
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [openIndex]);

  // Generate JSON-LD structured data for FAQ page
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  }), [faqData]);

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <section id="faq" className="faq-section" aria-label="Frequently Asked Questions">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Got Questions?</span>
            <h1>Frequently Asked Questions</h1>
            <p>Find answers to common questions about our services</p>
          </div>

          {/* Search functionality for better UX */}
          <div className="faq-search">
            <div className="search-wrapper">
              <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search frequently asked questions"
                className="faq-search-input"
              />
              {searchTerm && (
                <button 
                  className="clear-search"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
            {searchTerm && (
              <p className="search-results-count">
                Found {filteredFaqs.length} {filteredFaqs.length === 1 ? 'result' : 'results'}
              </p>
            )}
          </div>

          <div className="faq-grid">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((item, index) => (
                <FAQItem
                  key={item.id}
                  item={item}
                  index={index}
                  isOpen={openIndex === index}
                  onToggle={toggleFAQ}
                />
              ))
            ) : (
              <div className="no-results">
                <p>No questions found matching "{searchTerm}"</p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="clear-search-btn"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>

          {/* Contact CTA for unanswered questions */}
          <div className="faq-contact-cta">
            <p>Still have questions?</p>
            <a href="#contact" className="contact-btn">
              Contact Our Team →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}