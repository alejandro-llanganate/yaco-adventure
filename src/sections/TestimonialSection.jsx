import React from 'react';
import { useApp } from '../context/AppContext';

const ITEMS = [1, 2, 3, 4];

export default function TestimonialSection() {
  const { t } = useApp();
  return (
    <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
      <div className="container">
        <div className="text-center">
          <h6 className="section-title bg-white text-center text-primary px-3">{t('home.testimonial')}</h6>
          <h1 className="mb-5">{t('home.clientsSay')}</h1>
        </div>
        <div className="owl-carousel testimonial-carousel position-relative">
          {ITEMS.map((n) => (
            <div className="testimonial-item bg-white text-center border p-4" key={n}>
              <img className="bg-white rounded-circle shadow p-1 mx-auto mb-3" src={`assets/img/testimonial-${n}.jpg`} style={{ width: 80, height: 80 }} alt="" />
              <h5 className="mb-0">{t('common.johnDoe')}</h5>
              <p>{t('common.newYork')}</p>
              <p className="mb-0">{t('common.lorem')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}