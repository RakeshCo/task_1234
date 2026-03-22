import { useState, useCallback, useMemo, memo, useEffect } from "react";
import "./Blogs.css";

// Memoized blog card component for better performance
const BlogCard = memo(({ blog, onReadMore }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const handleReadMore = useCallback(() => {
    onReadMore(blog.id, blog.title);
  }, [blog.id, blog.title, onReadMore]);

  // Format date for schema
  const formattedDate = new Date(blog.date).toISOString();

  return (
    <article 
      className="blog-card" 
      itemScope 
      itemType="https://schema.org/BlogPosting"
    >
      <div className="blog-image">
        <img 
          src={blog.image} 
          alt={blog.title}
          loading="lazy"
          width="800"
          height="200"
          onLoad={() => setImageLoaded(true)}
          className={imageLoaded ? 'loaded' : 'loading'}
        />
        <span className="blog-category" aria-label={`Category: ${blog.category}`}>
          {blog.category}
        </span>
      </div>
      
      <div className="blog-content">
        <div className="blog-meta">
          <span className="blog-date" itemProp="datePublished" content={formattedDate}>
            📅 {blog.date}
          </span>
          <span className="blog-read-time">⏱️ {blog.readTime}</span>
        </div>
        
        <h3 className="blog-title" itemProp="headline">
          <a href={`/blog/${blog.slug || blog.id}`} itemProp="url">
            {blog.title}
          </a>
        </h3>
        
        <p className="blog-excerpt" itemProp="description">
          {blog.excerpt}
        </p>
        
        <div className="blog-footer">
          <div className="blog-author" itemProp="author" itemScope itemType="https://schema.org/Person">
            <img 
              src={blog.authorAvatar} 
              alt={blog.author}
              loading="lazy"
              width="35"
              height="35"
            />
            <span itemProp="name">{blog.author}</span>
          </div>
          <button 
            className="read-more-btn" 
            onClick={handleReadMore}
            aria-label={`Read more about ${blog.title}`}
          >
            Read More →
          </button>
        </div>
        
        <meta itemProp="image" content={blog.image} />
        <meta itemProp="mainEntityOfPage" content={`/blog/${blog.slug || blog.id}`} />
        <meta itemProp="publisher" content="Digital Marketing Agency" />
      </div>
    </article>
  );
});

BlogCard.displayName = 'BlogCard';

export default function Blogs() {
  const [visibleBlogs, setVisibleBlogs] = useState(6);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const blogs = useMemo(() => [
    {
      id: 1,
      slug: "proven-seo-strategies-boost-rankings",
      title: "10 Proven SEO Strategies to Boost Your Rankings",
      excerpt: "Discover the latest SEO techniques that will help your website climb the search engine rankings and attract more organic traffic.",
      date: "March 15, 2026",
      readTime: "8 min read",
      category: "SEO",
      image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "John Doe",
      authorAvatar: "https://randomuser.me/api/portraits/men/1.jpg",
      seoDescription: "Learn top SEO strategies to improve search rankings and organic traffic"
    },
    {
      id: 2,
      slug: "social-media-marketing-trends-2026",
      title: "Social Media Marketing Trends for 2026",
      excerpt: "Stay ahead of the curve with these emerging social media trends that will dominate the digital landscape this year.",
      date: "March 12, 2026",
      readTime: "6 min read",
      category: "Social Media",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Jane Smith",
      authorAvatar: "https://randomuser.me/api/portraits/women/1.jpg",
      seoDescription: "Latest social media marketing trends and strategies for 2026"
    },
    {
      id: 3,
      slug: "ultimate-guide-content-marketing",
      title: "The Ultimate Guide to Content Marketing",
      excerpt: "Learn how to create compelling content that resonates with your audience and drives conversions.",
      date: "March 10, 2026",
      readTime: "10 min read",
      category: "Content",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Mike Johnson",
      authorAvatar: "https://randomuser.me/api/portraits/men/2.jpg",
      seoDescription: "Complete guide to content marketing strategy and execution"
    },
    {
      id: 4,
      slug: "ppc-advertising-maximize-roi",
      title: "PPC Advertising: Maximizing Your ROI",
      excerpt: "Tips and tricks to optimize your pay-per-click campaigns and get the best return on your advertising investment.",
      date: "March 8, 2026",
      readTime: "7 min read",
      category: "PPC",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Sarah Williams",
      authorAvatar: "https://randomuser.me/api/portraits/women/2.jpg",
      seoDescription: "Optimize PPC campaigns for maximum return on investment"
    },
    {
      id: 5,
      slug: "email-marketing-automation-strategies",
      title: "Email Marketing Automation Strategies",
      excerpt: "Automate your email campaigns to nurture leads and build lasting relationships with your customers.",
      date: "March 5, 2026",
      readTime: "5 min read",
      category: "Email",
      image: "https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "David Brown",
      authorAvatar: "https://randomuser.me/api/portraits/men/3.jpg",
      seoDescription: "Email marketing automation strategies for lead nurturing"
    },
    {
      id: 6,
      slug: "analytics-data-driven-marketing",
      title: "Analytics & Data-Driven Marketing",
      excerpt: "How to use data analytics to make informed marketing decisions and improve campaign performance.",
      date: "March 3, 2026",
      readTime: "9 min read",
      category: "Analytics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Emily Davis",
      authorAvatar: "https://randomuser.me/api/portraits/women/3.jpg",
      seoDescription: "Data-driven marketing strategies and analytics implementation"
    }
  ], []);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(blogs.map(blog => blog.category))];
    return cats;
  }, [blogs]);

  // Filter blogs based on category and search
  const filteredBlogs = useMemo(() => {
    let filtered = blogs;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(blog => blog.category === selectedCategory);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(blog => 
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  }, [blogs, selectedCategory, searchQuery]);

  // Display limited blogs with load more
  const displayedBlogs = useMemo(() => {
    return filteredBlogs.slice(0, visibleBlogs);
  }, [filteredBlogs, visibleBlogs]);

  const handleReadMore = useCallback((blogId, blogTitle) => {
    // Track blog click for analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'select_content', {
        content_type: 'blog_post',
        content_id: blogId,
        content_title: blogTitle
      });
    }
    
    // Store for retargeting
    localStorage.setItem('lastReadBlog', blogId);
    
    // Navigate to blog detail page
    window.location.href = `/blog/${blogId}`;
  }, []);

  const loadMore = useCallback(() => {
    setVisibleBlogs(prev => Math.min(prev + 3, filteredBlogs.length));
    
    // Track load more clicks
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'load_more', {
        event_category: 'blog',
        event_label: 'view_more_blogs'
      });
    }
  }, [filteredBlogs.length]);

  // Generate JSON-LD structured data for blog list
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Digital Marketing Blog",
    "description": "Latest insights and tips on digital marketing, SEO, social media, and more",
    "url": typeof window !== 'undefined' ? window.location.href : '',
    "blogPost": blogs.map(blog => ({
      "@type": "BlogPosting",
      "headline": blog.title,
      "description": blog.seoDescription,
      "datePublished": new Date(blog.date).toISOString(),
      "author": {
        "@type": "Person",
        "name": blog.author
      },
      "image": blog.image,
      "url": `/blog/${blog.slug}`
    }))
  }), [blogs]);

  // BreadcrumbList structured data
  const breadcrumbJsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "/blog"
      }
    ]
  }), []);

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      
      <section id="blog" className="blogs-section" aria-label="Blog and Insights">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Latest Articles</span>
            <h1>Our Blog & Insights</h1>
            <p>Stay updated with the latest digital marketing trends and tips</p>
          </div>

          {/* Search and Filter Bar */}
          <div className="blog-filters">
            <div className="search-wrapper">
              <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search blog articles"
                className="blog-search-input"
              />
            </div>
            
            <div className="category-filters" role="tablist" aria-label="Blog categories">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                  aria-selected={selectedCategory === category}
                  role="tab"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Blogs Grid */}
          <div className="blogs-grid">
            {displayedBlogs.length > 0 ? (
              displayedBlogs.map((blog) => (
                <BlogCard 
                  key={blog.id} 
                  blog={blog} 
                  onReadMore={handleReadMore}
                />
              ))
            ) : (
              <div className="no-results">
                <p>No articles found matching your criteria.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="clear-filters-btn"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
          
          {/* Load More Button */}
          {visibleBlogs < filteredBlogs.length && (
            <div className="blogs-footer">
              <button 
                className="view-all-btn" 
                onClick={loadMore}
                aria-label="Load more blog articles"
              >
                Load More Articles →
              </button>
            </div>
          )}

          {/* View All Link for SEO */}
          {filteredBlogs.length > 0 && (
            <div className="view-all-link">
              <a href="/blog" className="view-all-articles">
                View All Articles →
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}