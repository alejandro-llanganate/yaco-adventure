import React from 'react';
import { useApp } from '../context/AppContext';

const ITEMS = [
  { icon: 'fa-globe', key: 'home.worldwideTours', delay: '0.1' },
  { icon: 'fa-hotel', key: 'home.hotelReservation', delay: '0.3' },
  { icon: 'fa-user', key: 'home.travelGuides', delay: '0.5' },
  { icon: 'fa-cog', key: 'home.eventManagement', delay: '0.7' },
];

export default function ServicesSection({ repeat = 1 }) {
  const { t } = useApp();
  const list = Array.from({ length: repeat }, () => ITEMS).flat();

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">{t('home.services')}</h6>
          <h1 className="mb-5">{t('home.ourServices')}</h1>
        </div>
        <div className="row g-4">
          {list.map((item, idx) => (
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay={item.delay} key={idx}>
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className={`fa fa-3x ${item.icon} text-primary mb-4`} />
                  <h5>{t(item.key)}</h5>
                  <p>{t('home.serviceDesc')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}