import { memo, useCallback, useMemo } from "react";
import "./Products.css";

// Memoized feature item component to prevent re-renders
const FeatureItem = memo(({ feature, index }) => (
  <div className="feature-item">
    <span className="check-mark" aria-hidden="true">✓</span>
    <span>{feature}</span>
  </div>
));

FeatureItem.displayName = 'FeatureItem';

// Memoized product card component
const ProductCard = memo(({ product, onBuyNow }) => {
  const handleClick = useCallback(() => {
    onBuyNow(product.name);
  }, [product.name, onBuyNow]);

  return (
    <div 
      className={`product-card ${product.popular ? 'popular' : ''}`}
      itemScope
      itemType="https://schema.org/Product"
    >
      {product.popular && (
        <div className="popular-badge" aria-label="Most popular plan">
          <span>🔥 Most Popular</span>
        </div>
      )}
      
      <div className="card-icon" style={{ background: `${product.color}15` }}>
        <span 
          style={{ color: product.color }} 
          aria-hidden="true"
          role="img"
        >
          {product.icon}
        </span>
      </div>
      
      <h3 className="product-name" itemProp="name">{product.name}</h3>
      
      <div className="price-container" itemProp="offers" itemScope itemType="https://schema.org/Offer">
        <span className="price" itemProp="price" content={product.price.replace('₹', '')}>
          {product.price}
        </span>
        <meta itemProp="priceCurrency" content="INR" />
        <span className="original-price">{product.originalPrice}</span>
        <span className="duration">/month</span>
      </div>
      
      <div className="features-list" itemProp="description">
        {product.features.map((feature, index) => (
          <FeatureItem key={index} feature={feature} index={index} />
        ))}
      </div>
      
      <button 
        className={`buy-btn ${product.popular ? 'popular-btn' : ''}`}
        style={{ 
          borderColor: product.color,
          color: product.popular ? 'white' : product.color,
          background: product.popular ? product.color : 'transparent'
        }}
        onClick={handleClick}
        aria-label={`Buy ${product.name} plan`}
      >
        Buy Now →
      </button>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default function Products() {
  const products = useMemo(() => [
    {
      id: 1,
      name: "Starter Plan",
      price: "₹999",
      originalPrice: "₹1,999",
      features: [
        "Basic SEO Optimization",
        "Social Media Management",
        "Monthly Analytics Report",
        "Email Support",
        "1 Social Account"
      ],
      popular: false,
      icon: "🚀",
      color: "#ff6b4a",
      seoDescription: "Perfect for small businesses starting their digital marketing journey"
    },
    {
      id: 2,
      name: "Professional Plan",
      price: "₹2,499",
      originalPrice: "₹4,999",
      features: [
        "Advanced SEO Strategy",
        "Social Media Marketing",
        "Weekly Analytics Reports",
        "Priority Support",
        "3 Social Accounts",
        "Content Calendar",
        "Ad Campaign Management"
      ],
      popular: true,
      icon: "⚡",
      color: "#ff6b4a",
      seoDescription: "Ideal for growing businesses looking to scale their online presence"
    },
    {
      id: 3,
      name: "Enterprise Plan",
      price: "₹4,999",
      originalPrice: "₹9,999",
      features: [
        "Complete SEO Solution",
        "Full Social Media Suite",
        "Real-time Analytics Dashboard",
        "24/7 Dedicated Support",
        "Unlimited Social Accounts",
        "Custom Strategy Development",
        "API Access",
        "White Label Reports"
      ],
      popular: false,
      icon: "👑",
      color: "#ff6b4a",
      seoDescription: "Comprehensive solution for large enterprises and agencies"
    }
  ], []);

  const handleBuyNow = useCallback((planName) => {
    // Track conversion with analytics (if you have GA4 or similar)
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'begin_checkout', {
        currency: 'INR',
        value: planName.includes('Starter') ? 999 : planName.includes('Professional') ? 2499 : 4999,
        items: [{ item_name: planName }]
      });
    }
    
    // Store the selected plan for retargeting
    localStorage.setItem('selectedPlan', planName);
    
    // Open contact form or redirect to checkout
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Pre-fill the plan in contact form
      const planInput = document.querySelector('#plan-input');
      if (planInput) planInput.value = planName;
    } else {
      // Fallback alert
      alert(`Thank you for choosing ${planName}! Our team will contact you shortly.`);
    }
  }, []);

  // Generate JSON-LD structured data for SEO
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": products.map((product, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Product",
        "name": product.name,
        "description": product.seoDescription,
        "offers": {
          "@type": "Offer",
          "price": product.price.replace('₹', ''),
          "priceCurrency": "INR",
          "availability": "https://schema.org/OnlineOnly"
        }
      }
    }))
  }), [products]);

  return (
    <>
      {/* Add JSON-LD structured data for better SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <section id="products" className="products-section" aria-label="Our Pricing Plans">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Pricing Plans</span>
            <h1>Choose Your Perfect Plan</h1>
            <p>Select the best package that suits your business needs</p>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onBuyNow={handleBuyNow}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}