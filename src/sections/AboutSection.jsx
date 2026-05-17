import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SITE } from '../config/site';

export default function AboutSection() {
  const { t } = useApp();

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <img src={SITE.logo} alt={t('brand')} className="img-fluid yaco-logo-about" />
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
            <h6 className="section-title bg-white text-start text-primary pe-3">{t('home.aboutTitle')}</h6>
            <h1 className="mb-2">
              <span className="text-primary">{t('brand')}</span>
            </h1>
            <p className="fs-4 text-primary fw-semibold mb-3">{t('tagline')}</p>
            <p className="text-muted mb-1">{t('taglineSub')}</p>
            <p className="mb-4 mt-3">{t('home.aboutLead')}</p>
            <p className="mb-4">{t('home.aboutShort')}</p>
            <Link to="/about" className="btn btn-primary py-3 px-5 me-2">
              {t('common.readMore')}
            </Link>
            <a
              href={SITE.whatsapp}
              className="btn btn-outline-primary py-3 px-5"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fab fa-whatsapp me-2" />
              {t('common.contactMe')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
