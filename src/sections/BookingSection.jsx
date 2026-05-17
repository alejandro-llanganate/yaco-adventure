import React from 'react';
import { useApp } from '../context/AppContext';

export default function BookingSection() {
  const { t } = useApp();
  return (
    <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
      <div className="container">
        <div className="booking p-5">
          <div className="row g-5 align-items-center">
            <div className="col-md-6 text-white">
              <h6 className="text-white text-uppercase">{t('home.booking')}</h6>
              <h1 className="text-white mb-4">{t('home.onlineBooking')}</h1>
              <p className="mb-4">{t('common.lorem')}</p>
              <p className="mb-4">{t('common.loremLong')}</p>
              <a className="btn btn-outline-light py-3 px-5 mt-2" href="/booking">{t('common.readMore')}</a>
            </div>
            <div className="col-md-6">
              <h1 className="text-white mb-4">{t('home.bookTour')}</h1>
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control bg-transparent" id="name" placeholder={t('home.yourName')} />
                      <label htmlFor="name">{t('home.yourName')}</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="email" className="form-control bg-transparent" id="email" placeholder={t('home.yourEmail')} />
                      <label htmlFor="email">{t('home.yourEmail')}</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating date" id="date3" data-target-input="nearest">
                      <input type="text" className="form-control bg-transparent datetimepicker-input" id="datetime" placeholder={t('home.dateTime')} data-target="#date3" data-toggle="datetimepicker" />
                      <label htmlFor="datetime">{t('home.dateTime')}</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <select className="form-select bg-transparent" id="select1">
                        <option value={1}>{t('home.dest1')}</option>
                        <option value={2}>{t('home.dest2')}</option>
                        <option value={3}>{t('home.dest3')}</option>
                      </select>
                      <label htmlFor="select1">{t('home.destinationLabel')}</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea className="form-control bg-transparent" placeholder={t('home.specialRequest')} id="message" style={{ height: 100 }} defaultValue="" />
                      <label htmlFor="message">{t('home.specialRequest')}</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-outline-light w-100 py-3" type="submit">{t('common.bookNow')}</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
