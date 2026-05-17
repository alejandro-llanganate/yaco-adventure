import React from 'react';
import { useApp } from '../context/AppContext';

const PACKAGES = [
  { img: 'package-1.jpg', country: 'Thailand', price: '$149.00', delay: '0.1s' },
  { img: 'package-2.jpg', country: 'Indonesia', price: '$139.00', delay: '0.3s' },
  { img: 'package-3.jpg', country: 'Malaysia', price: '$189.00', delay: '0.5s' },
];

export default function PackagesSection() {
  const { t } = useApp();
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">{t('home.packages')}</h6>
          <h1 className="mb-5">{t('home.awesomePackages')}</h1>
        </div>
        <div className="row g-4 justify-content-center">
          {PACKAGES.map((pkg) => (
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={pkg.delay} key={pkg.img}>
              <div className="package-item">
                <div className="overflow-hidden"><img className="img-fluid" src={`assets/img/${pkg.img}`} alt="" /></div>
                <div className="d-flex border-bottom">
                  <small className="flex-fill text-center border-end py-2"><i className="fa fa-map-marker-alt text-primary me-2" />{pkg.country}</small>
                  <small className="flex-fill text-center border-end py-2"><i className="fa fa-calendar-alt text-primary me-2" />{t('common.days')}</small>
                  <small className="flex-fill text-center py-2"><i className="fa fa-user text-primary me-2" />{t('common.persons')}</small>
                </div>
                <div className="text-center p-4">
                  <h3 className="mb-0">{pkg.price}</h3>
                  <div className="mb-3">{[1,2,3,4,5].map((s) => <small key={s} className="fa fa-star text-primary" />)}</div>
                  <p>{t('common.lorem')}</p>
                  <div className="d-flex justify-content-center mb-2">
                    <a href="/packages" className="btn btn-sm btn-primary px-3 border-end" style={{ borderRadius: '30px 0 0 30px' }}>{t('common.readMore')}</a>
                    <a href="/booking" className="btn btn-sm btn-primary px-3" style={{ borderRadius: '0 30px 30px 0' }}>{t('common.bookNow')}</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
