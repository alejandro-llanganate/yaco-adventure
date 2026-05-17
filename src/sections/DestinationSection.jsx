import React from 'react';
import { useApp } from '../context/AppContext';

const SMALL = [
  { img: 'destination-1.jpg', off: '30', name: 'Thailand', col: 'col-lg-12 col-md-12', delay: '0.1s' },
  { img: 'destination-2.jpg', off: '25', name: 'Malaysia', col: 'col-lg-6 col-md-12', delay: '0.3s' },
  { img: 'destination-3.jpg', off: '35', name: 'Australia', col: 'col-lg-6 col-md-12', delay: '0.5s' },
];

export default function DestinationSection() {
  const { t } = useApp();
  return (
    <div className="container-xxl py-5 destination">
      <div className="container">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">{t('home.destination')}</h6>
          <h1 className="mb-5">{t('home.popularDestination')}</h1>
        </div>
        <div className="row g-3">
          <div className="col-lg-7 col-md-6">
            <div className="row g-3">
              {SMALL.map((d) => (
                <div className={`${d.col} wow zoomIn`} data-wow-delay={d.delay} key={d.img}>
                  <a className="position-relative d-block overflow-hidden" href="/destination">
                    <img className="img-fluid" src={`assets/img/${d.img}`} alt={d.name} />
                    <div className="bg-white text-danger fw-bold position-absolute top-0 start-0 m-3 py-1 px-2">{d.off}% {t('common.off')}</div>
                    <div className="bg-white text-primary fw-bold position-absolute bottom-0 end-0 m-3 py-1 px-2">{d.name}</div>
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-5 col-md-6 wow zoomIn" data-wow-delay="0.7s" style={{ minHeight: 350 }}>
            <a className="position-relative d-block h-100 overflow-hidden" href="/destination">
              <img className="img-fluid position-absolute w-100 h-100" src="assets/img/destination-4.jpg" alt="Indonesia" style={{ objectFit: 'cover' }} />
              <div className="bg-white text-danger fw-bold position-absolute top-0 start-0 m-3 py-1 px-2">20% {t('common.off')}</div>
              <div className="bg-white text-primary fw-bold position-absolute bottom-0 end-0 m-3 py-1 px-2">Indonesia</div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
