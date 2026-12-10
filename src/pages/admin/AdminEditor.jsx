import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { YACO_SERVICES, HERO_MOSAIC } from '../../data/services';
import { getByPath } from '../../content/storage';
import { useApp } from '../../context/AppContext';
import DriveLibrary from './DriveLibrary';
import '../../admin/admin.css';

const COPY_SECTIONS = [
  {
    id: 'marca',
    title: 'Marca',
    hint: 'Nombre, eslogan y datos que se ven en la cabecera y el pie.',
    fields: [
      ['brand', 'Marca'],
      ['tagline', 'Eslogan'],
      ['taglineSub', 'Subeslogan'],
      ['topbar.location', 'Ubicación'],
    ],
  },
  {
    id: 'nav',
    title: 'Menú',
    hint: 'Textos de la navegación.',
    fields: [
      ['nav.home', 'Inicio'],
      ['nav.about', 'El guía'],
      ['nav.services', 'Servicios'],
      ['nav.contact', 'Contacto'],
      ['nav.contactCta', 'Botón de contacto'],
    ],
  },
  {
    id: 'inicio',
    title: 'Inicio',
    hint: 'Hero y bloque de presentación de la portada.',
    fields: [
      ['home.heroTitle', 'Título principal'],
      ['home.heroSubtitle', 'Subtítulo', true],
      ['home.aboutTitle', 'Título del bloque guía'],
      ['home.aboutLead', 'Entradilla', true],
      ['home.aboutShort', 'Resumen', true],
      ['home.services', 'Etiqueta de servicios'],
      ['home.ourServices', 'Título de experiencias'],
      ['home.meetGuide', 'Título conoce a Yaco'],
      ['home.travelGuide', 'Rol corto'],
    ],
  },
  {
    id: 'guia',
    title: 'El guía',
    hint: 'Página y sección de Cristian Valdivieso.',
    fields: [
      ['about.title', 'Título de la página'],
      ['about.breadcrumb', 'Miga de pan'],
      ['guide.title', 'Nombre'],
      ['guide.role', 'Rol'],
      ['guide.quote', 'Cita', true],
      ['guide.p1', 'Párrafo 1', true],
      ['guide.p2', 'Párrafo 2', true],
      ['guide.p3', 'Párrafo 3', true],
      ['guide.p4', 'Párrafo 4', true],
    ],
  },
  {
    id: 'servicios-pagina',
    title: 'Página de servicios',
    hint: 'Textos generales de la página de experiencias.',
    fields: [
      ['services.title', 'Título'],
      ['services.breadcrumb', 'Miga de pan'],
      ['services.intro', 'Introducción', true],
      ['services.explore', 'Botón explorar'],
      ['services.viewAll', 'Ver todos'],
      ['services.backToServices', 'Volver a servicios'],
      ['services.otherServices', 'Otras experiencias'],
      ['services.duration', 'Etiqueta duración'],
      ['services.includes', 'Etiqueta incluye'],
      ['services.idealFor', 'Etiqueta ideal para'],
      ['services.highlights', 'Etiqueta destacados'],
    ],
  },
  {
    id: 'contacto',
    title: 'Contacto',
    hint: 'Textos de la página de contacto.',
    fields: [
      ['contact.title', 'Título'],
      ['contact.breadcrumb', 'Miga de pan'],
      ['contact.sectionTitle', 'Etiqueta'],
      ['contact.heading', 'Encabezado'],
      ['contact.getInTouch', 'Escríbeme'],
      ['contact.lead', 'Texto principal', true],
      ['contact.sendMessage', 'Botón enviar'],
      ['contact.yourName', 'Campo nombre'],
      ['contact.subject', 'Campo asunto'],
      ['contact.message', 'Campo mensaje'],
    ],
  },
  {
    id: 'pie',
    title: 'Botones, pie y error',
    hint: 'Textos compartidos del sitio.',
    fields: [
      ['common.readMore', 'Conocer más'],
      ['common.viewExperience', 'Ver experiencia'],
      ['common.contactMe', 'Escríbeme'],
      ['common.bookExperience', 'Reservar experiencia'],
      ['common.whatsapp', 'WhatsApp'],
      ['common.call', 'Llamar'],
      ['footer.guide', 'Pie: guía'],
      ['footer.aboutGuide', 'Pie: sobre el guía'],
      ['footer.services', 'Pie: servicios'],
      ['footer.contact', 'Pie: contacto'],
      ['footer.copyright', 'Copyright'],
      ['error.heading', 'Título 404'],
      ['error.message', 'Mensaje 404', true],
      ['error.goHome', 'Botón volver'],
    ],
  },
];

const DETAIL_FIELDS = [
  ['intro', 'Introducción', true],
  ['p1', 'Párrafo 1', true],
  ['p2', 'Párrafo 2', true],
  ['duration', 'Duración'],
  ['includes', 'Incluye', true],
  ['idealFor', 'Ideal para', true],
  ['h1', 'Destacado 1'],
  ['h2', 'Destacado 2'],
  ['h3', 'Destacado 3'],
  ['h4', 'Destacado 4'],
];

function Field({ label, value, onChange, multiline }) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {multiline ? (
        <textarea value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

export default function AdminEditor() {
  const {
    adminSession,
    logoutAdmin,
    language,
    setLanguage,
    content,
    updateContent,
    updateContentMany,
    resetContent,
  } = useApp();
  const [section, setSection] = useState('archivos');
  const [saved, setSaved] = useState(false);

  if (!adminSession) return <Navigate to="/admin/login" replace />;

  const markSaved = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1200);
  };

  const editCopy = (path, value) => {
    updateContent(`copy.${language}.${path}`, value);
    markSaved();
  };

  const editDetail = (serviceId, key, value) => {
    updateContent(`details.${language}.${serviceId}.${key}`, value);
    markSaved();
  };

  const editPhone = (value) => {
    const compact = value.replace(/[^\d+]/g, '');
    const phoneTel = compact.startsWith('+') ? compact : `+${compact.replace(/\D/g, '')}`;
    const digits = phoneTel.replace(/\D/g, '');
    updateContentMany([
      ['site.phone', value],
      ['site.phoneTel', phoneTel],
      ['site.whatsapp', digits ? `https://wa.me/${digits}` : ''],
    ]);
    markSaved();
  };

  const copyValue = (path) => getByPath(content.copy[language], path) ?? '';
  const detailValue = (serviceId, key) => content.details?.[language]?.[serviceId]?.[key] ?? '';

  const sections = [
    { id: 'archivos', title: 'Subir archivos' },
    ...COPY_SECTIONS.map((item) => ({ id: item.id, title: item.title })),
    { id: 'imagenes', title: 'Imágenes' },
    ...YACO_SERVICES.map((service) => ({
      id: `servicio-${service.id}`,
      title: content.copy[language]?.serviceItems?.[service.id]?.title || service.id,
    })),
  ];

  const activeCopy = COPY_SECTIONS.find((item) => item.id === section);
  const activeService = YACO_SERVICES.find((service) => section === `servicio-${service.id}`);

  const galleryValue = (service) =>
    content.media?.[service.id]?.galleryText ?? service.gallery.join('\n');

  const heroValue = () => content.media?.heroText ?? HERO_MOSAIC.map((cell) => cell.src).join('\n');

  return (
    <div className="admin-shell">
      <header className="admin-top">
        <div className="admin-brand">
          <strong>YACO ADMIN</strong>
          <span>
            {adminSession.email} · los cambios se guardan al instante en este navegador
          </span>
        </div>
        <div className="admin-actions">
          <span className="admin-status">{saved ? 'Guardado en caché' : 'Listo'}</span>
          <Link to="/" target="_blank" rel="noreferrer">
            Ver sitio
          </Link>
          <button
            type="button"
            className="is-danger"
            onClick={() => {
              if (window.confirm('¿Restaurar todos los textos e imágenes de este navegador?')) {
                resetContent();
                markSaved();
              }
            }}
          >
            Restaurar
          </button>
          <button type="button" onClick={logoutAdmin}>
            Salir
          </button>
        </div>
      </header>
      <div className="admin-layout">
        <nav className="admin-nav" aria-label="Secciones">
          {sections.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${section === item.id ? 'is-active' : ''} ${item.id === 'archivos' ? 'is-priority' : ''}`}
              onClick={() => setSection(item.id)}
            >
              {item.title}
            </button>
          ))}
        </nav>
        <main className="admin-main">
          <select className="admin-jump" value={section} onChange={(event) => setSection(event.target.value)}>
            {sections.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>

          {section === 'archivos' ? (
            <DriveLibrary
              services={YACO_SERVICES.map((service) => ({
                id: service.id,
                title: copyValue(`serviceItems.${service.id}.title`) || service.id,
              }))}
              onAssign={(url, target, serviceId) => {
                if (target === 'logo') updateContent('site.logo', url);
                if (target === 'guide') updateContent('site.guidePhoto', url);
                if (target === 'hero') {
                  const current = heroValue();
                  updateContent('media.heroText', current ? `${current}\n${url}` : url);
                }
                if (target === 'service' && serviceId) updateContent(`media.${serviceId}.featured`, url);
                markSaved();
              }}
            />
          ) : null}

          {section !== 'archivos' ? (
          <div className="admin-lang" role="group" aria-label="Idioma del contenido">
            <button type="button" className={language === 'es' ? 'is-active' : ''} onClick={() => setLanguage('es')}>
              Español
            </button>
            <button type="button" className={language === 'en' ? 'is-active' : ''} onClick={() => setLanguage('en')}>
              English
            </button>
          </div>
          ) : null}

          {section === 'marca' && (
            <section className="admin-card">
              <h2>Contacto e imágenes de marca</h2>
              <Field label="Teléfono visible" value={content.site.phone} onChange={editPhone} />
              <Field
                label="WhatsApp"
                value={content.site.whatsapp}
                onChange={(value) => {
                  updateContent('site.whatsapp', value);
                  markSaved();
                }}
              />
              <Field
                label="Logo (URL)"
                value={content.site.logo}
                onChange={(value) => {
                  updateContent('site.logo', value);
                  markSaved();
                }}
              />
              <Field
                label="Foto del guía (URL)"
                value={content.site.guidePhoto}
                onChange={(value) => {
                  updateContent('site.guidePhoto', value);
                  markSaved();
                }}
              />
            </section>
          )}

          {activeCopy && (
            <section className="admin-card">
              <h2>{activeCopy.title}</h2>
              <p className="hint">{activeCopy.hint}</p>
              {activeCopy.fields.map(([path, label, multiline]) => (
                <Field
                  key={path}
                  label={label}
                  multiline={multiline}
                  value={copyValue(path)}
                  onChange={(value) => editCopy(path, value)}
                />
              ))}
            </section>
          )}

          {section === 'imagenes' && (
            <section className="admin-card">
              <h2>Mosaico del inicio</h2>
              <p className="hint">Una URL por línea, en el mismo orden del mosaico.</p>
              <Field
                label="Imágenes del hero"
                multiline
                value={heroValue()}
                onChange={(value) => {
                  updateContent('media.heroText', value);
                  markSaved();
                }}
              />
            </section>
          )}

          {activeService && (
            <section className="admin-card">
              <h2>{copyValue(`serviceItems.${activeService.id}.title`) || activeService.id}</h2>
              <p className="hint">Texto de la ficha y de la página de la experiencia. El idioma activo está arriba.</p>
              <Field
                label="Título"
                value={copyValue(`serviceItems.${activeService.id}.title`)}
                onChange={(value) => editCopy(`serviceItems.${activeService.id}.title`, value)}
              />
              <Field
                label="Resumen"
                multiline
                value={copyValue(`serviceItems.${activeService.id}.desc`)}
                onChange={(value) => editCopy(`serviceItems.${activeService.id}.desc`, value)}
              />
              <Field
                label="Imagen principal (URL)"
                value={content.media?.[activeService.id]?.featured || activeService.featured}
                onChange={(value) => {
                  updateContent(`media.${activeService.id}.featured`, value);
                  markSaved();
                }}
              />
              <Field
                label="Galería (una URL por línea)"
                multiline
                value={galleryValue(activeService)}
                onChange={(value) => {
                  updateContent(`media.${activeService.id}.galleryText`, value);
                  markSaved();
                }}
              />
              {DETAIL_FIELDS.map(([key, label, multiline]) => (
                <Field
                  key={key}
                  label={label}
                  multiline={multiline}
                  value={detailValue(activeService.id, key)}
                  onChange={(value) => editDetail(activeService.id, key, value)}
                />
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
