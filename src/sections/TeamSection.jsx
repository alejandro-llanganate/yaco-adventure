import React from 'react';
import { useApp } from '../context/AppContext';

const MEMBERS = ['team-1', 'team-2', 'team-3', 'team-4'];
const DELAYS = ['0.1s', '0.3s', '0.5s', '0.7s'];

export default function TeamSection() {
  const { t } = useApp();
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">{t('home.travelGuide')}</h6>
          <h1 className="mb-5">{t('home.meetGuide')}</h1>
        </div>
        <div className="row g-4">
          {MEMBERS.map((img, i) => (
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay={DELAYS[i]} key={img}>
              <div className="team-item">
                <div className="overflow-hidden">
                  <img className="img-fluid" src={`assets/img/${img}.jpg`} alt="" />
                </div>
                <div className="position-relative d-flex justify-content-center" style={{ marginTop: '-19px' }}>
                  <a className="btn btn-square mx-1" href="/"><i className="fab fa-facebook-f" /></a>
                  <a className="btn btn-square mx-1" href="/"><i className="fab fa-twitter" /></a>
                  <a className="btn btn-square mx-1" href="/"><i className="fab fa-instagram" /></a>
                </div>
                <div className="text-center p-4">
                  <h5 className="mb-0">{t('common.fullName')}</h5>
                  <small>{t('common.designation')}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}