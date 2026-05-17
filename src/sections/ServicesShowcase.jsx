import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { YACO_SERVICES } from '../data/services';
import ServiceBlock from '../components/ServiceBlock';
import { SITE } from '../config/site';

export default function ServicesShowcase({ showIntro = true, limit }) {
  const { t } = useApp();
  const services = limit ? YACO_SERVICES.slice(0, limit) : YACO_SERVICES;

  return (
    <div className="services-showcase" id="servicios">
      {showIntro && (
        <div className="container-xxl pt-5">
          <div className="container">
            <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
              <h6 className="section-title bg-white text-center text-primary px-3">{t('home.services')}</h6>
              <h1 className="mb-3">{t('home.ourServices')}</h1>
              <p className="text-muted-service mx-auto mb-4" style={{ maxWidth: 640 }}>
                {t('services.intro')}
              </p>
            </div>
            <nav className="services-quick-nav wow fadeInUp" data-wow-delay="0.15s" aria-label={t('services.navLabel')}>
              {YACO_SERVICES.map((s, i) => (
                <Link key={s.id} to={`/servicios/${s.slug}`} className="services-quick-nav__link">
                  <span className="services-quick-nav__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="services-quick-nav__text">{t(`serviceItems.${s.id}.title`)}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      {services.map((service, index) => (
        <ServiceBlock key={service.id} service={service} index={index} />
      ))}

      {limit && YACO_SERVICES.length > limit && (
        <div className="container pb-5 text-center">
          <Link to="/services" className="btn btn-primary btn-lg rounded-pill px-5">
            {t('services.viewAll')}
          </Link>
        </div>
      )}

      <div className="container pb-5 text-center">
        <a href={SITE.whatsapp} className="btn btn-outline-primary rounded-pill px-5 py-3" target="_blank" rel="noreferrer">
          <i className="fab fa-whatsapp me-2" />
          {t('common.whatsapp')} — {SITE.phone}
        </a>
      </div>
    </div>
  );
}
