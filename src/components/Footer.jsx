import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { t, site, adminSession } = useApp();
  const year = new Date().getFullYear();

  return (
    <div>
      <div className="container-fluid bg-dark text-light footer pt-5 mt-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-4 col-md-6">
              <img src={site.logo} alt={t('brand')} className="footer-logo mb-3" />
              <p className="text-primary fw-semibold mb-2">{t('tagline')}</p>
              <p className="small mb-0">{t('taglineSub')}</p>
            </div>
            <div className="col-lg-4 col-md-6">
              <h4 className="text-white mb-3">{t('footer.guide')}</h4>
              <Link className="btn btn-link" to="/about">
                {t('footer.aboutGuide')}
              </Link>
              <Link className="btn btn-link" to="/services">
                {t('footer.services')}
              </Link>
              <Link className="btn btn-link" to="/contact">
                {t('footer.contact')}
              </Link>
            </div>
            <div className="col-lg-4 col-md-6">
              <h4 className="text-white mb-3">{t('footer.contact')}</h4>
              <p className="mb-2">
                <i className="fa fa-map-marker-alt me-3" />
                {t('topbar.location')}
              </p>
              <p className="mb-2">
                <a href={`tel:${site.phoneTel}`} className="text-light text-decoration-none">
                  <i className="fa fa-phone-alt me-3" />
                  {site.phone}
                </a>
              </p>
              <p className="mb-3">
                <a href={site.whatsapp} className="text-light text-decoration-none" target="_blank" rel="noreferrer">
                  <i className="fab fa-whatsapp me-3" />
                  {t('common.whatsapp')}
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="copyright">
            <div className="row">
              <div className="col-md-12 text-center">
                © {year}{' '}
                <span className="text-primary">{t('brand')}</span> — {t('guide.role')}. {t('footer.copyright')}
                <div className="mt-2">
                  <Link to={adminSession ? '/admin' : '/admin/login'} className="small text-white-50">
                    {adminSession ? 'Editor' : 'Administrar'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
