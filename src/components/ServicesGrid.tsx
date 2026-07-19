import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, type Service } from '../data/services';

interface ServiceCardProps {
  service: Service;
  onClick?: (service: Service) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  const handleClick = () => {
    // Track service card click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_card_click', {
        service: service.title,
        source: 'services_grid'
      });
    }

    if (onClick) {
      onClick(service);
    }
  };

  return (
    <Link
      to={`/services/${service.slug}`}
      className="service-card"
      onClick={handleClick}
    >
      <div className="service-icon">{service.icon}</div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-description">{service.description}</p>
      
      <div className="service-symptoms">
        <h4>Common Signs:</h4>
        <ul>
          {service.symptoms.slice(0, 2).map((symptom, index) => (
            <li key={index}>{symptom}</li>
          ))}
        </ul>
      </div>
      
      <div className="service-cta">
        <span className="cta-text">Get Free Quote →</span>
      </div>
    </Link>
  );
};

interface ServicesGridProps {
  title?: string;
  subtitle?: string;
  maxServices?: number;
  onServiceClick?: (service: Service) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({
  title = 'Our Services',
  subtitle = 'Professional plumbing services for Middle Tennessee families',
  maxServices,
  onServiceClick
}) => {
  const servicesToShow = maxServices ? SERVICES.slice(0, maxServices) : SERVICES;

  return (
    <section className="services-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>
        
        <div className="services-grid">
          {servicesToShow.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onClick={onServiceClick}
            />
          ))}
        </div>
        
        {maxServices && SERVICES.length > maxServices && (
          <div className="section-footer">
            <Link to="/services" className="cta-button secondary">
              View All Services
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};