import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getServiceBySlug, YACO_SERVICES } from '../data/services';
import { serviceMedia } from '../content/media';

function ServiceDetailContent({ service }) {
  const { t, tDetail, site, content } = useApp();
  const media = serviceMedia(content, service);
  const [activeImg, setActiveImg] = useState(media.featured);
  const title = t(`serviceItems.${service.id}.title`);
  const summary = t(`serviceItems.${service.id}.desc`);
  const allImages = [media.featured, ...media.gallery.filter((g) => g !== media.featured)];

  useEffect(() => {
    setActiveImg(media.featured);
  }, [media.featured]);
  const highlights = ['h1', 'h2', 'h3', 'h4'].map((k) => tDetail(service.id, k)).filter(Boolean);
  const others = YACO_SERVICES.filter((s) => s.id !== service.id).slice(0, 3);
  const whatsappMsg = encodeURIComponent(`Hola Yaco, me interesa: ${title}`);

  return (
    <article className="service-detail-page" style={{ '--service-accent': service.accent }}>
      <header
        className="service-detail-hero"
        style={{ backgroundImage: `url(${media.featured})` }}
      >
        <div className="service-detail-hero__overlay" />
        <div className="container service-detail-hero__content">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb breadcrumb-dark">
              <li className="breadcrumb-item">
                <Link to="/">{t('common.home')}</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/services">{t('nav.services')}</Link>
              </li>
              <li className="breadcrumb-item active text-white" aria-current="page">
                {title}
              </li>
            </ol>
          </nav>
          <span className="service-detail-hero__icon">
            <i className={`fa ${service.icon}`} />
          </span>
          <h1 className="service-detail-hero__title">{title}</h1>
          <p className="service-detail-hero__summary">{summary}</p>
        </div>
      </header>

      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-7">
            <div className="service-gallery-card mb-4">
              <div className="service-gallery-main service-gallery-main--detail">
                <img src={activeImg} alt={title} />
              </div>
              {allImages.length > 1 && (
                <div className="service-gallery-thumbs">
                  {allImages.map((src) => (
                    <button
                      key={src}
                      type="button"
                      className={`service-thumb ${activeImg === src ? 'is-active' : ''}`}
                      onClick={() => setActiveImg(src)}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="service-detail-body">
              <p className="lead">{tDetail(service.id, 'intro')}</p>
              <p>{tDetail(service.id, 'p1')}</p>
              <p>{tDetail(service.id, 'p2')}</p>
            </div>
          </div>
          <div className="col-lg-5">
            <aside className="service-detail-sidebar">
              <h3 className="service-detail-sidebar__title">{t('services.highlights')}</h3>
              <ul className="service-detail-highlights">
                {highlights.map((item) => (
                  <li key={item}>
                    <i className="fa fa-check-circle" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="service-detail-meta">
                <div className="service-detail-meta__item">
                  <span className="label">{t('services.duration')}</span>
                  <span>{tDetail(service.id, 'duration')}</span>
                </div>
                <div className="service-detail-meta__item">
                  <span className="label">{t('services.includes')}</span>
                  <span>{tDetail(service.id, 'includes')}</span>
                </div>
                <div className="service-detail-meta__item">
                  <span className="label">{t('services.idealFor')}</span>
                  <span>{tDetail(service.id, 'idealFor')}</span>
                </div>
              </div>
              <a
                href={`${site.whatsapp}?text=${whatsappMsg}`}
                className="btn btn-primary btn-lg w-100 rounded-pill py-3 mb-3"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-whatsapp me-2" />
                {t('common.bookExperience')}
              </a>
              <Link to="/services" className="btn btn-outline-secondary w-100 rounded-pill">
                {t('services.backToServices')}
              </Link>
            </aside>
          </div>
        </div>
      </div>

      <section className="service-detail-others py-5">
        <div className="container">
          <h2 className="text-center mb-4">{t('services.otherServices')}</h2>
          <div className="row g-4">
            {others.map((s) => (
              <div className="col-md-4" key={s.id}>
                <Link to={`/servicios/${s.slug}`} className="service-other-card">
                  <img src={serviceMedia(content, s).featured} alt={t(`serviceItems.${s.id}.title`)} />
                  <div className="service-other-card__body">
                    <h5>{t(`serviceItems.${s.id}.title`)}</h5>
                    <span className="service-other-card__link">
                      {t('common.viewExperience')} <i className="fa fa-arrow-right ms-1" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  if (!service) return <Navigate to="/error" replace />;
  return <ServiceDetailContent service={service} />;
}
