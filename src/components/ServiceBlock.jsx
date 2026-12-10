import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { serviceMedia } from '../content/media';

export default function ServiceBlock({ service, index }) {
  const { t, content } = useApp();
  const media = serviceMedia(content, service);
  const [activeImg, setActiveImg] = useState(media.featured);
  const reversed = index % 2 === 1;
  const num = String(index + 1).padStart(2, '0');
  const title = t(`serviceItems.${service.id}.title`);
  const desc = t(`serviceItems.${service.id}.desc`);
  const allImages = [media.featured, ...media.gallery.filter((g) => g !== media.featured)];

  useEffect(() => {
    setActiveImg(media.featured);
  }, [media.featured]);

  return (
    <section
      id={service.id}
      className={`service-section ${index % 2 === 0 ? 'service-section--alt' : ''} ${reversed ? 'service-section--reversed' : ''}`}
      style={{ '--service-accent': service.accent }}
    >
      <div className="container">
        <div className={`row g-4 g-lg-5 align-items-center ${reversed ? 'flex-lg-row-reverse' : ''}`}>
          <div className="col-lg-6">
            <div className="service-gallery-card">
              <div className="service-gallery-main">
                <img src={activeImg} alt={title} />
                <span className="service-gallery-badge">
                  <i className={`fa ${service.icon}`} />
                </span>
              </div>
              {allImages.length > 1 && (
                <div className="service-gallery-thumbs">
                  {allImages.map((src) => (
                    <button
                      key={src}
                      type="button"
                      className={`service-thumb ${activeImg === src ? 'is-active' : ''}`}
                      onClick={() => setActiveImg(src)}
                      aria-label={title}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="service-content-card">
              <span className="service-index">{num}</span>
              <h2 className="service-title">{title}</h2>
              <p className="service-desc">{desc}</p>
              <div className="service-actions">
                <Link
                  to={`/servicios/${service.slug}`}
                  className="btn btn-primary rounded-pill px-4 py-3"
                >
                  {t('common.viewExperience')}
                  <i className="fa fa-arrow-right ms-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
