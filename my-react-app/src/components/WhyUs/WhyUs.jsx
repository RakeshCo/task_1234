import { useState, useEffect } from "react";
import "./WhyUs.css";

export default function WhyUs() {
  const [counters, setCounters] = useState({
    projects: 0,
    satisfaction: 0,
    clients: 0,
    experience: 0
  });

  useEffect(() => {
    const animateCounter = (target, setter, duration = 2000) => {
      let start = 0;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
      return timer;
    };

    const timers = [
      animateCounter(580, (val) => setCounters(prev => ({ ...prev, projects: val }))),
      animateCounter(98, (val) => setCounters(prev => ({ ...prev, satisfaction: val }))),
      animateCounter(1250, (val) => setCounters(prev => ({ ...prev, clients: val }))),
      animateCounter(8, (val) => setCounters(prev => ({ ...prev, experience: val })))
    ];

    return () => timers.forEach(timer => clearInterval(timer));
  }, []);

  return (
    <section id="about" className="whyus-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Why Choose Us</span>
          <h2>We're Different, <span className="gradient-text">We're Better</span></h2>
          <p>Discover what makes us the preferred choice for digital marketing</p>
        </div>

        {/* Stats Cards - Modern Design */}
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-number">{counters.projects}+</div>
            <div className="stat-label">Projects Completed</div>
            <div className="stat-description">Successfully delivered with excellence</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">😊</div>
            <div className="stat-number">{counters.satisfaction}%</div>
            <div className="stat-label">Client Satisfaction</div>
            <div className="stat-description">Happy and satisfied clients</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-number">{counters.clients}+</div>
            <div className="stat-label">Happy Clients</div>
            <div className="stat-description">Trusted by businesses worldwide</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-number">{counters.experience}+</div>
            <div className="stat-label">Years Experience</div>
            <div className="stat-description">Industry expertise and knowledge</div>
          </div>
        </div>
      </div>
    </section>
  );
}