import React from 'react';
import PageHero from '../components/PageHero';
import { useApp } from '../context/AppContext';
import { SITE } from '../config/site';

function Contact() {
  const { t } = useApp();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    const text = encodeURIComponent(
      `Hola, soy ${name}.${subject ? ` Interés: ${subject}.` : ''}\n${message}`
    );
    window.open(`${SITE.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      <PageHero title={t('contact.title')} breadcrumb={t('contact.breadcrumb')} />
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">{t('contact.sectionTitle')}</h6>
            <h1 className="mb-4">{t('contact.heading')}</h1>
            <p className="mb-5 mx-auto" style={{ maxWidth: 600 }}>{t('contact.lead')}</p>
          </div>
          <div className="row g-4 justify-content-center mb-5">
            <div className="col-md-4 text-center wow fadeInUp" data-wow-delay="0.1s">
              <a
                href={SITE.whatsapp}
                className="btn btn-success btn-lg w-100 py-4 rounded-3"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-whatsapp fa-2x d-block mb-2" />
                {t('common.whatsapp')}
                <br />
                <small>{SITE.phone}</small>
              </a>
            </div>
            <div className="col-md-4 text-center wow fadeInUp" data-wow-delay="0.2s">
              <a href={`tel:${SITE.phoneTel}`} className="btn btn-primary btn-lg w-100 py-4 rounded-3">
                <i className="fa fa-phone-alt fa-2x d-block mb-2" />
                {t('common.call')}
                <br />
                <small>{SITE.phone}</small>
              </a>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-5 wow fadeInUp" data-wow-delay="0.1s">
              <h5>{t('contact.getInTouch')}</h5>
              <p className="mb-4">{t('contact.lead')}</p>
              <p className="mb-2">
                <i className="fa fa-map-marker-alt text-primary me-3" />
                {t('topbar.location')}
              </p>
              <p className="mb-2">
                <i className="fa fa-phone-alt text-primary me-3" />
                <a href={`tel:${SITE.phoneTel}`}>{SITE.phone}</a>
              </p>
            </div>
            <div className="col-lg-7 wow fadeInUp" data-wow-delay="0.3s">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control" id="name" name="name" required />
                      <label htmlFor="name">{t('contact.yourName')}</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control" id="subject" name="subject" />
                      <label htmlFor="subject">{t('contact.subject')}</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control"
                        name="message"
                        id="message"
                        style={{ height: 120 }}
                        required
                      />
                      <label htmlFor="message">{t('contact.message')}</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-primary w-100 py-3" type="submit">
                      <i className="fab fa-whatsapp me-2" />
                      {t('contact.sendMessage')}
                    </button>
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

export default Contact;
