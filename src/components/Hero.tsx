import React from 'react';
import heroBannerImage from '../assets/images/hero_banner_1784842735923.jpg';

interface HeroProps {
  onExploreCatalog?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  return (
    <section
      className="w-100 position-relative overflow-hidden"
      style={{
        marginTop: '70px',
        backgroundColor: '#f472b6',
      }}
      aria-label="Portada de March's Cosas Lindas"
    >
      <div className="w-100 p-0 m-0">
        <img
          src={heroBannerImage}
          alt="Portada oficial de March's Cosas Lindas"
          className="w-100 h-auto d-block"
          style={{
            maxHeight: '90vh',
            objectFit: 'cover',
            objectPosition: 'center center',
          }}
        />
      </div>
    </section>
  );
};


