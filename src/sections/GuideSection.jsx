import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SITE } from '../config/site';

export default function GuideSection({ full = false }) {
  const { t } = useApp();

  return (
    <div className="container-xxl py-5" id="guia">
      <div className="container">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">{t('home.travelGuide')}</h6>
          <h1 className="mb-2">{t('home.meetGuide')}</h1>
          <p className="text-primary fs-5 mb-4">{t('tagline')}</p>
        </div>
        <div className="row g-5 align-items-start">
          <div className="col-lg-5 wow fadeInUp" data-wow-delay="0.1s">
            <div className="guide-photo-wrap rounded overflow-hidden shadow">
              <img
                src={SITE.guidePhoto}
                alt={t('guide.title')}
                className="img-fluid w-100"
              />
            </div>
            <div className="text-center mt-4">
              <h4 className="mb-1">{t('guide.title')}</h4>
              <p className="text-primary mb-3">{t('guide.role')}</p>
              <a
                href={SITE.whatsapp}
                className="btn btn-primary rounded-pill px-4"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-whatsapp me-2" />
                {SITE.phone}
              </a>
            </div>
          </div>
          <div className="col-lg-7 wow fadeInUp" data-wow-delay="0.3s">
            <p className="mb-4">{t('guide.p1')}</p>
            {full ? (
              <>
                <p className="mb-4">{t('guide.p2')}</p>
                <p className="mb-4">{t('guide.p3')}</p>
                <p className="mb-4">{t('guide.p4')}</p>
              </>
            ) : (
              <p className="mb-4">{t('home.aboutShort')}</p>
            )}
            <blockquote className="guide-quote border-start border-primary border-4 ps-4 mb-4">
              <em>&ldquo;{t('guide.quote')}&rdquo;</em>
            </blockquote>
            {!full && (
              <Link to="/about" className="btn btn-primary py-3 px-5">
                {t('common.readMore')}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
