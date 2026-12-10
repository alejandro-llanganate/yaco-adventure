import React, { useEffect, useState } from 'react';
import {
  DRIVE_FOLDER_URL,
  SCOPE_DRIVE,
  SCOPE_FILE,
  connectDrive,
  currentToken,
  listFolder,
  loadGis,
  loadUploads,
  readClientId,
  rememberUpload,
  saveClientId,
  uploadToFolder,
} from '../../admin/drive';

export default function DriveLibrary({ services, onAssign }) {
  const [clientId, setClientId] = useState(readClientId);
  const [ready, setReady] = useState(false);
  const [connected, setConnected] = useState(Boolean(currentToken()));
  const [broad, setBroad] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [files, setFiles] = useState(loadUploads);
  const [serviceId, setServiceId] = useState(services[0]?.id || '');

  useEffect(() => {
    loadGis()
      .then(() => setReady(true))
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (services.some((service) => service.id === serviceId)) return;
    setServiceId(services[0]?.id || '');
  }, [services, serviceId]);

  const connect = async (useBroad) => {
    setError('');
    const id = clientId.trim();
    if (!id.endsWith('.apps.googleusercontent.com')) {
      setError('Pega el ID de cliente OAuth de Google. Termina en .apps.googleusercontent.com.');
      return;
    }
    saveClientId(id);
    try {
      await connectDrive(id, useBroad ? SCOPE_DRIVE : SCOPE_FILE);
      setConnected(true);
      setBroad(useBroad);
      const remote = await listFolder(currentToken());
      [...remote].reverse().forEach((file) => rememberUpload(file));
      if (remote.length) setFiles(loadUploads());
    } catch (err) {
      if (err.status === 403 && !useBroad) {
        setBroad(true);
        setError('La carpeta pide permiso completo de Drive. Pulsa «Conectar con acceso a la carpeta».');
        return;
      }
      setError(err.message || 'No se pudo conectar con Google.');
    }
  };

  const sendFiles = async (list) => {
    const token = currentToken();
    if (!token) {
      setError('Primero conecta la cuenta de Google que puede escribir en esa carpeta.');
      return;
    }
    setError('');
    const chosen = Array.from(list || []);
    for (const file of chosen) {
      setBusy(file.name);
      try {
        const saved = await uploadToFolder(token, file, () => {});
        setFiles(rememberUpload(saved));
      } catch (err) {
        if (err.status === 403) {
          setBroad(true);
          setError(
            'Google no dejó escribir en la carpeta con el permiso corto. Conecta de nuevo con acceso a la carpeta y vuelve a subir.'
          );
        } else {
          setError(err.message || `No se pudo subir ${file.name}`);
        }
        break;
      }
    }
    setBusy('');
  };

  return (
    <section className="admin-card drive-card">
      <h2>Subir archivos a Drive</h2>
      <p className="hint">
        Los archivos entran en la{' '}
        <a href={DRIVE_FOLDER_URL} target="_blank" rel="noreferrer">
          carpeta de Yaco
        </a>
        . Las imágenes quedan públicas para poder usarlas en el sitio, y el enlace se guarda en este navegador.
      </p>

      <label className="admin-field">
        <span>ID de cliente OAuth de Google</span>
        <input
          value={clientId}
          placeholder="1234567890-xxxx.apps.googleusercontent.com"
          onChange={(event) => {
            setClientId(event.target.value);
            saveClientId(event.target.value);
          }}
          autoComplete="off"
        />
      </label>
      <p className="hint">
        En Google Cloud, el cliente web debe permitir <code>http://localhost:3000</code> y{' '}
        <code>https://alejandro-llanganate.github.io</code>.
      </p>

      <div className="drive-actions">
        <button type="button" onClick={() => connect(false)} disabled={!ready || Boolean(busy)}>
          {connected ? 'Reconectar Google' : 'Conectar Google'}
        </button>
        {broad ? (
          <button type="button" onClick={() => connect(true)} disabled={!ready || Boolean(busy)}>
            Conectar con acceso a la carpeta
          </button>
        ) : null}
        <a href={DRIVE_FOLDER_URL} target="_blank" rel="noreferrer">
          Abrir carpeta
        </a>
      </div>

      <label
        className={`drive-drop ${dragging ? 'is-over' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          sendFiles(event.dataTransfer.files);
        }}
      >
        <strong>{busy ? `Subiendo ${busy}…` : 'Suelta archivos aquí'}</strong>
        <span>o elige fotos y documentos desde el equipo</span>
        <input
          type="file"
          multiple
          disabled={Boolean(busy)}
          onChange={(event) => {
            sendFiles(event.target.files);
            event.target.value = '';
          }}
        />
      </label>

      {error ? <p className="admin-error">{error}</p> : null}

      {files.length > 0 ? (
        <ul className="drive-list">
          {files.map((file) => (
            <li key={file.id}>
              {(file.mimeType || '').startsWith('image/') ? (
                <img src={file.url} alt="" />
              ) : (
                <span className="drive-file">{file.name.split('.').pop()}</span>
              )}
              <div>
                <strong>{file.name}</strong>
                <div className="drive-actions">
                  <a href={file.webViewLink || file.url} target="_blank" rel="noreferrer">
                    Ver
                  </a>
                  <button type="button" onClick={() => onAssign(file.url, 'logo')}>
                    Usar como logo
                  </button>
                  <button type="button" onClick={() => onAssign(file.url, 'guide')}>
                    Foto del guía
                  </button>
                  <button type="button" onClick={() => onAssign(file.url, 'hero')}>
                    Sumar al inicio
                  </button>
                </div>
                <div className="drive-actions">
                  <select value={serviceId} onChange={(event) => setServiceId(event.target.value)}>
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                  <button type="button" onClick={() => onAssign(file.url, 'service', serviceId)}>
                    Imagen del servicio
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="hint">Todavía no hay archivos subidos desde este navegador.</p>
      )}
    </section>
  );
}
