import React from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS, type Location } from '../data/locations';

interface LocationCardProps {
  location: Location;
  onClick?: (location: Location) => void;
}

const LocationCard: React.FC<LocationCardProps> = ({ location, onClick }) => {
  const handleClick = () => {
    // Track location card click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_card_click', {
        location: location.name,
        source: 'locations_grid'
      });
    }

    if (onClick) {
      onClick(location);
    }
  };

  const getTierIcon = (tier: number) => {
    switch (tier) {
      case 1: return '⭐';
      case 2: return '🏘️';
      case 3: return '🏡';
      default: return '📍';
    }
  };

  return (
    <Link
      to={`/locations/${location.slug}`}
      className={`location-card tier-${location.tier}`}
      onClick={handleClick}
    >
      <div className="location-header">
        <span className="location-icon">{getTierIcon(location.tier)}</span>
        <h3 className="location-name">{location.name}</h3>
      </div>
      
      <p className="location-description">{location.description}</p>
      
      <div className="location-cta">
        <span className="cta-text">Local Service →</span>
      </div>
    </Link>
  );
};

interface LocationsGridProps {
  title?: string;
  subtitle?: string;
  tierFilter?: number;
  maxLocations?: number;
  onLocationClick?: (location: Location) => void;
}

export const LocationsGrid: React.FC<LocationsGridProps> = ({
  title = 'Service Areas',
  subtitle = 'Serving Middle Tennessee families for over 20 years',
  tierFilter,
  maxLocations,
  onLocationClick
}) => {
  let locationsToShow = LOCATIONS;

  // Filter by tier if specified
  if (tierFilter) {
    locationsToShow = locationsToShow.filter(location => location.tier === tierFilter);
  }

  // Limit number if specified
  if (maxLocations) {
    locationsToShow = locationsToShow.slice(0, maxLocations);
  }

  return (
    <section className="locations-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>
        
        <div className="locations-grid">
          {locationsToShow.map((location) => (
            <LocationCard
              key={location.id}
              location={location}
              onClick={onLocationClick}
            />
          ))}
        </div>
        
        {maxLocations && LOCATIONS.length > maxLocations && (
          <div className="section-footer">
            <Link to="/locations" className="cta-button secondary">
              View All Service Areas
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};