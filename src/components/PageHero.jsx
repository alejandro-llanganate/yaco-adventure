import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function PageHero({ title, breadcrumb }) {
  const { t } = useApp();

  return (
    <div className="container-fluid bg-primary py-5 mb-5 hero-header">
      <div className="container py-5">
        <div className="row justify-content-center py-5">
          <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
            <h1 className="display-3 text-white animated slideInDown">{title}</h1>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item">
                  <Link to="/">{t('common.home')}</Link>
                </li>
                <li className="breadcrumb-item text-white active" aria-current="page">
                  {breadcrumb}
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
