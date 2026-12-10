import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

function Header() {
  const { t, language, setLanguage, theme, toggleTheme, site, adminSession } = useApp();

  return (
    <div>
      <div className="container-fluid bg-dark px-5 d-none d-lg-block">
        <div className="row gx-0 align-items-center">
          <div className="col-lg-7 text-center text-lg-start mb-2 mb-lg-0">
            <div className="d-inline-flex align-items-center" style={{ height: 45 }}>
              <small className="me-3 text-light">
                <i className="fa fa-map-marker-alt me-2" />
                {t('topbar.location')}
              </small>
              <a href={`tel:${site.phoneTel}`} className="text-light text-decoration-none">
                <small>
                  <i className="fa fa-phone-alt me-2" />
                  {site.phone}
                </small>
              </a>
            </div>
          </div>
          <div className="col-lg-5 text-center text-lg-end">
            <div className="d-inline-flex align-items-center lang-theme-controls" style={{ height: 45 }}>
              <button
                type="button"
                className="btn btn-sm btn-outline-light me-2"
                onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
                aria-label={language === 'es' ? 'English' : 'Español'}
              >
                {language === 'es' ? t('lang.en') : t('lang.es')}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-light me-2"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? t('theme.light') : t('theme.dark')}
              >
                <i className={`fa ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
              </button>
              <a
                href={site.whatsapp}
                className="btn btn-sm btn-success rounded-pill px-3"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-whatsapp me-1" />
                {t('common.whatsapp')}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid position-relative p-0">
        <nav className="navbar navbar-expand-lg navbar-light px-4 px-lg-5 py-3 py-lg-0">
          <Link to="/" className="navbar-brand p-0 d-flex align-items-center">
            <img src={site.logo} alt={t('brand')} className="navbar-logo" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span className="fa fa-bars" />
          </button>
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto py-0">
              <Link to="/" className="nav-item nav-link">
                {t('nav.home')}
              </Link>
              <Link to="/about" className="nav-item nav-link">
                {t('nav.about')}
              </Link>
              <Link to="/services" className="nav-item nav-link">
                {t('nav.services')}
              </Link>
              <Link to="/contact" className="nav-item nav-link">
                {t('nav.contact')}
              </Link>
              {adminSession ? (
                <Link to="/admin" className="nav-item nav-link">
                  Editor
                </Link>
              ) : null}
            </div>
            <div className="d-flex align-items-center lang-theme-controls d-lg-none me-3">
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary me-2"
                onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
              >
                {language === 'es' ? t('lang.en') : t('lang.es')}
              </button>
              <button type="button" className="btn btn-sm btn-outline-secondary" onClick={toggleTheme}>
                <i className={`fa ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
              </button>
            </div>
            <a
              href={site.whatsapp}
              className="btn btn-primary rounded-pill py-2 px-4"
              target="_blank"
              rel="noreferrer"
            >
              {t('nav.contactCta')}
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Header;
