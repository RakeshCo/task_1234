import { memo, useCallback, useMemo } from "react";
import "./Services.css";

// Memoized service card component to prevent unnecessary re-renders
const ServiceCard = memo(({ service, onLearnMore }) => {
  const handleClick = useCallback(() => {
    onLearnMore(service.title);
  }, [service.title, onLearnMore]);

  return (
    <div 
      className="service-card"
      itemScope
      itemType="https://schema.org/Service"
    >
      <div className="card-icon" aria-hidden="true" role="img">
        {service.icon}
      </div>
      <h3 itemProp="name">{service.title}</h3>
      <p itemProp="description">{service.description}</p>
      <button 
        onClick={handleClick}
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More →
      </button>
    </div>
  );
});

ServiceCard.displayName = 'ServiceCard';

export default function Services() {
  const services = useMemo(() => [
    { 
      id: 1, 
      title: "Digital Marketing Strategy", 
      icon: "📊", 
      description: "Data-driven strategies for business growth",
      seoDescription: "Comprehensive digital marketing strategy tailored to your business goals",
      keywords: "digital marketing, strategy, business growth"
    },
    { 
      id: 2, 
      title: "SEO Optimization", 
      icon: "🔍", 
      description: "Boost your search engine rankings",
      seoDescription: "Advanced SEO techniques to improve organic visibility and search rankings",
      keywords: "SEO, search engine optimization, rankings"
    },
    { 
      id: 3, 
      title: "Social Media Marketing", 
      icon: "📱", 
      description: "Engage with your audience effectively",
      seoDescription: "Strategic social media management to build brand presence and engagement",
      keywords: "social media, marketing, engagement"
    },
    { 
      id: 4, 
      title: "Content Marketing", 
      icon: "✍️", 
      description: "Create compelling brand stories",
      seoDescription: "Content creation and strategy to connect with your target audience",
      keywords: "content marketing, storytelling, brand content"
    },
    { 
      id: 5, 
      title: "PPC Advertising", 
      icon: "💰", 
      description: "Maximize ROI with targeted ads",
      seoDescription: "Pay-per-click campaign management for maximum return on investment",
      keywords: "PPC, advertising, paid ads"
    },
    { 
      id: 6, 
      title: "Analytics & Reporting", 
      icon: "📈", 
      description: "Track and optimize performance",
      seoDescription: "Data analytics and performance reporting for informed decision making",
      keywords: "analytics, reporting, performance tracking"
    }
  ], []);

  const handleLearnMore = useCallback((serviceTitle) => {
    // Track service interest with analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'view_item', {
        currency: 'INR',
        items: [{ item_name: serviceTitle, item_category: 'service' }]
      });
    }
    
    // Store for retargeting
    localStorage.setItem('interestedService', serviceTitle);
    
    // Scroll to contact form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Optional: Pre-fill service in contact form
      const serviceInput = document.querySelector('#service-input');
      if (serviceInput) serviceInput.value = serviceTitle;
    } else {
      // Fallback
      alert(`Thank you for your interest in ${serviceTitle}! Our team will contact you shortly.`);
    }
  }, []);

  // Generate JSON-LD structured data for services
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": services.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": service.title,
        "description": service.seoDescription,
        "provider": {
          "@type": "Organization",
          "name": "Digital Marketing Agency",
          "url": typeof window !== 'undefined' ? window.location.origin : ''
        },
        "keywords": service.keywords
      }
    }))
  }), [services]);

  return (
    <>
      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <section id="services" className="services-section" aria-label="Our Services">
        <div className="container">
          <div className="section-header">
            <h1>Our Digital Marketing Services</h1>
            <p>Comprehensive solutions for your business growth</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                onLearnMore={handleLearnMore}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}