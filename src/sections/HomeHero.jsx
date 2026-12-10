import React from 'react';
import { useApp } from '../context/AppContext';
import { heroCells } from '../content/media';

export default function HomeHero() {
  const { t, site, content } = useApp();
  const mosaic = heroCells(content);

  return (
    <section className="hero-yaco">
      <div className="hero-yaco__mosaic" aria-hidden="true">
        {mosaic.map((cell, index) => (
          <div key={`${index}-${cell.src}`} className={`hero-yaco__cell ${cell.span}`}>
            <img src={cell.src} alt="" loading="eager" />
          </div>
        ))}
        <div className="hero-yaco__mosaic-overlay" />
      </div>

      <div className="container hero-yaco__content">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-9 text-center">
            <img src={site.logo} alt={t('brand')} className="hero-logo mb-4" />
            <h1 className="hero-yaco__title">{t('home.heroTitle')}</h1>
            <p className="hero-yaco__tagline">{t('taglineSub')}</p>
            <p className="hero-yaco__subtitle">{t('home.heroSubtitle')}</p>
            <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
              <a
                href={site.whatsapp}
                className="btn btn-primary btn-lg rounded-pill px-5 shadow"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-whatsapp me-2" />
                {t('common.whatsapp')}
              </a>
              <a href="#servicios" className="btn btn-outline-light btn-lg rounded-pill px-5">
                {t('services.explore')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
