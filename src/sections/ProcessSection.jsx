import React from 'react';
import { useApp } from '../context/AppContext';

const STEPS = [
  { icon: 'fa-globe', key: 'home.chooseDestination' },
  { icon: 'fa-dollar-sign', key: 'home.payOnline' },
  { icon: 'fa-plane', key: 'home.flyToday' },
];
const DELAYS = ['0.1s', '0.3s', '0.5s'];

export default function ProcessSection() {
  const { t } = useApp();
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center pb-4 wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">{t('home.process')}</h6>
          <h1 className="mb-5">{t('home.easySteps')}</h1>
        </div>
        <div className="row gy-5 gx-4 justify-content-center">
          {STEPS.map((step, i) => (
            <div className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp" data-wow-delay={DELAYS[i]} key={step.key}>
              <div className="position-relative border border-primary pt-5 pb-4 px-4">
                <div className="d-inline-flex align-items-center justify-content-center bg-primary rounded-circle position-absolute top-0 start-50 translate-middle shadow" style={{ width: 100, height: 100 }}>
                  <i className={`fa ${step.icon} fa-3x text-white`} />
                </div>
                <h5 className="mt-4">{t(step.key)}</h5>
                <hr className="w-25 mx-auto bg-primary mb-1" /><hr className="w-50 mx-auto bg-primary mt-0" />
                <p className="mb-0">{t('home.processDesc')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
