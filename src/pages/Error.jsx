import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useApp } from '../context/AppContext';

function Error() {
  const { t } = useApp();

  return (
    <div>
      <PageHero title={t('error.title')} breadcrumb={t('error.breadcrumb')} />
      <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
        <div className="container text-center">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <i className="bi bi-exclamation-triangle display-1 text-primary" />
              <h1 className="display-1">404</h1>
              <h1 className="mb-4">{t('error.heading')}</h1>
              <p className="mb-4">{t('error.message')}</p>
              <Link className="btn btn-primary rounded-pill py-3 px-5" to="/">
                {t('error.goHome')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Error;
