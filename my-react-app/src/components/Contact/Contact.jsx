import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [touched, setTouched] = useState({});
  
  const formRef = useRef(null);
  const nameInputRef = useRef(null);

  // Email validation regex - more comprehensive
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Validate form with memoization
  const validateForm = useCallback((data) => {
    const newErrors = {};
    
    if (!data.name.trim()) {
      newErrors.name = "Name is required";
    } else if (data.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (data.name.trim().length > 50) {
      newErrors.name = "Name must be less than 50 characters";
    }
    
    if (!data.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(data.email)) {
      newErrors.email = "Please enter a valid email address (e.g., name@example.com)";
    } else if (data.email.length > 100) {
      newErrors.email = "Email must be less than 100 characters";
    }
    
    if (!data.subject.trim()) {
      newErrors.subject = "Subject is required";
    } else if (data.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters";
    } else if (data.subject.trim().length > 100) {
      newErrors.subject = "Subject must be less than 100 characters";
    }
    
    if (!data.message.trim()) {
      newErrors.message = "Message is required";
    } else if (data.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    } else if (data.message.trim().length > 1000) {
      newErrors.message = "Message must be less than 1000 characters";
    }
    
    return newErrors;
  }, []);

  // Handle input changes
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  }, [errors]);

  // Handle blur for validation
  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    // Validate on blur
    const fieldError = validateForm({ ...formData, [name]: formData[name] })[name];
    if (fieldError) {
      setErrors(prev => ({
        ...prev,
        [name]: fieldError
      }));
    }
  }, [formData, validateForm]);

  // Generate email content with better formatting
  const generateEmailContent = useCallback(() => {
    const timestamp = new Date().toLocaleString('en-US', {
      dateStyle: 'full',
      timeStyle: 'long'
    });
    
    return {
      to: "hello@zaptech.com",
      from: formData.email,
      subject: `Contact Form: ${formData.subject}`,
      body: `
Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}
Date: ${timestamp}
IP Address: ${typeof window !== 'undefined' ? 'Client-side submission' : 'Server-side'}

Message:
${formData.message}

---
This email was sent from the ZapTech contact form.
      `,
      htmlBody: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: 'Roboto', Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #ff6b4a 0%, #ff8e6e 100%); color: white; padding: 30px; border-radius: 12px 12px 0 0; text-align: center; }
            .header h2 { margin: 0; font-family: 'Poppins', sans-serif; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 12px 12px; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #ff6b4a; font-family: 'Poppins', sans-serif; margin-bottom: 5px; display: block; }
            .value { background: white; padding: 12px; border-radius: 8px; border: 1px solid #e0e0e0; }
            .message-box { background: white; padding: 15px; border-left: 4px solid #ff6b4a; margin-top: 5px; white-space: pre-wrap; }
            .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666; text-align: center; }
            @media (max-width: 600px) {
              .container { padding: 10px; }
              .header { padding: 20px; }
              .content { padding: 20px; }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>✨ New Contact Form Submission</h2>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">👤 Name:</div>
                <div class="value">${escapeHtml(formData.name)}</div>
              </div>
              <div class="field">
                <div class="label">📧 Email:</div>
                <div class="value"><a href="mailto:${escapeHtml(formData.email)}">${escapeHtml(formData.email)}</a></div>
              </div>
              <div class="field">
                <div class="label">📝 Subject:</div>
                <div class="value">${escapeHtml(formData.subject)}</div>
              </div>
              <div class="field">
                <div class="label">💬 Message:</div>
                <div class="message-box">${escapeHtml(formData.message).replace(/\n/g, '<br>')}</div>
              </div>
              <div class="field">
                <div class="label">🕒 Submitted:</div>
                <div class="value">${timestamp}</div>
              </div>
            </div>
            <div class="footer">
              <p>This email was sent from the ZapTech contact form.</p>
              <p>© ${new Date().getFullYear()} ZapTech. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };
  }, [formData]);

  // Escape HTML to prevent XSS
  const escapeHtml = (str) => {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  // Send email using fetch API (replace with your actual endpoint)
  const sendEmail = useCallback(async (emailData) => {
    // Replace with your actual API endpoint
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailData),
    });
    
    if (!response.ok) {
      throw new Error('Failed to send message');
    }
    
    return await response.json();
  }, []);

  // Track form submission in analytics
  const trackFormSubmission = useCallback((success, formData) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', success ? 'generate_lead' : 'form_error', {
        currency: 'INR',
        value: 0,
        form_id: 'contact_form',
        form_name: 'Contact Form',
        success: success,
        ...(success && { form_data: { name: formData.name, subject: formData.subject } })
      });
    }
  }, []);

  // Handle form submission
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({
        name: true,
        email: true,
        subject: true,
        message: true
      });
      
      // Scroll to first error
      const firstErrorField = Object.keys(validationErrors)[0];
      const errorElement = document.querySelector(`[name="${firstErrorField}"]`);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        errorElement.focus();
      }
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const emailData = generateEmailContent();
      
      // Store in localStorage for retargeting
      localStorage.setItem('contactFormData', JSON.stringify({
        name: formData.name,
        email: formData.email,
        timestamp: new Date().toISOString()
      }));
      
      await sendEmail(emailData);
      
      setSubmitStatus("success");
      trackFormSubmission(true, formData);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      setTouched({});
      setErrors({});
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
      
    } catch (error) {
      console.error("Error sending email:", error);
      setSubmitStatus("error");
      trackFormSubmission(false, formData);
      
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm, generateEmailContent, sendEmail, trackFormSubmission]);

  // Generate JSON-LD structured data
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Us",
    "description": "Get in touch with ZapTech for digital marketing services",
    "mainEntity": {
      "@type": "ContactPoint",
      "telephone": "+1-555-123-4567",
      "contactType": "customer service",
      "email": "hello@zaptech.com",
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
    }
  }), []);

  // Focus name input on mount
  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <section id="contact" className="contact-section" aria-label="Contact Us">
        <div className="contact-container">
          {/* Left Side - Contact Info */}
          <div className="contact-info-side">
            <div className="info-content">
              <h1 className="section-title">Get In Touch</h1>
              <p className="section-description">
                Have a question or want to work with us? Fill out the form and 
                we'll get back to you within 24 hours.
              </p>
              
              <div className="info-details" itemScope itemType="https://schema.org/Organization">
                <div className="info-item" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                  <div className="info-icon" aria-hidden="true">📍</div>
                  <div>
                    <h4>Visit Us</h4>
                    <p itemProp="streetAddress">123 Tech Street</p>
                    <p itemProp="addressLocality">Silicon Valley, CA 94025</p>
                    <p itemProp="addressCountry">United States</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon" aria-hidden="true">📧</div>
                  <div>
                    <h4>Email Us</h4>
                    <p><a href="mailto:hello@zaptech.com" itemProp="email">hello@zaptech.com</a></p>
                    <p><a href="mailto:support@zaptech.com">support@zaptech.com</a></p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon" aria-hidden="true">📞</div>
                  <div>
                    <h4>Call Us</h4>
                    <p><a href="tel:+15551234567" itemProp="telephone">+1 (555) 123-4567</a></p>
                    <p><a href="tel:+15559876543">+1 (555) 987-6543</a></p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon" aria-hidden="true">🕒</div>
                  <div>
                    <h4>Working Hours</h4>
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday - Sunday: Closed</p>
                  </div>
                </div>
              </div>
              
              <div className="social-connect">
                <h4>Connect With Us</h4>
                <div className="social-icons">
                  <a href="https://facebook.com/zaptech" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
                    </svg>
                  </a>
                  <a href="https://twitter.com/zaptech" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                    </svg>
                  </a>
                  <a href="https://linkedin.com/company/zaptech" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                  </a>
                  <a href="https://instagram.com/zaptech" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Side - Contact Form */}
          <div className="contact-form-side">
            <div className="form-wrapper">
              <h2 className="form-title">Send Us a Message</h2>
              
              {submitStatus === "success" && (
                <div className="alert alert-success" role="alert">
                  ✅ Message sent successfully! We'll get back to you soon.
                </div>
              )}
              
              {submitStatus === "error" && (
                <div className="alert alert-error" role="alert">
                  ❌ Failed to send message. Please try again later or contact us directly.
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="contact-form" noValidate ref={formRef}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="John Doe"
                    className={errors.name && touched.name ? "error" : ""}
                    disabled={isSubmitting}
                    aria-invalid={!!errors.name && touched.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    autoComplete="name"
                  />
                  {errors.name && touched.name && (
                    <span id="name-error" className="error-message" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="john@example.com"
                    className={errors.email && touched.email ? "error" : ""}
                    disabled={isSubmitting}
                    aria-invalid={!!errors.email && touched.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    autoComplete="email"
                  />
                  {errors.email && touched.email && (
                    <span id="email-error" className="error-message" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="How can we help you?"
                    className={errors.subject && touched.subject ? "error" : ""}
                    disabled={isSubmitting}
                    aria-invalid={!!errors.subject && touched.subject}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                  />
                  {errors.subject && touched.subject && (
                    <span id="subject-error" className="error-message" role="alert">
                      {errors.subject}
                    </span>
                  )}
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us about your project or question..."
                    className={errors.message && touched.message ? "error" : ""}
                    disabled={isSubmitting}
                    aria-invalid={!!errors.message && touched.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  ></textarea>
                  {errors.message && touched.message && (
                    <span id="message-error" className="error-message" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>
                
                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={isSubmitting}
                  aria-label={isSubmitting ? "Sending message..." : "Send message"}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner" aria-hidden="true"></span>
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}