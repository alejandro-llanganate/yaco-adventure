export const DRIVE_FOLDER_ID = '1zw8DYZQcdT259oo-sgv5ZMZSZGmzHzZg';
export const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1zw8DYZQcdT259oo-sgv5ZMZSZGmzHzZg?usp=sharing';

const CLIENT_ID_KEY = 'yaco-google-client-id';
const TOKEN_KEY = 'yaco-drive-token';
const UPLOADS_KEY = 'yaco-drive-uploads';
const GIS_SRC = 'https://accounts.google.com/gsi/client';

export const SCOPE_FILE = 'https://www.googleapis.com/auth/drive.file';
export const SCOPE_DRIVE = 'https://www.googleapis.com/auth/drive';

let memoryToken = null;

export function readClientId() {
  return localStorage.getItem(CLIENT_ID_KEY) || process.env.REACT_APP_GOOGLE_CLIENT_ID || '';
}

export function saveClientId(value) {
  const next = value.trim();
  if (next) localStorage.setItem(CLIENT_ID_KEY, next);
  else localStorage.removeItem(CLIENT_ID_KEY);
}

export function loadUploads() {
  try {
    const raw = localStorage.getItem(UPLOADS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function rememberUpload(file) {
  const next = [file, ...loadUploads().filter((item) => item.id !== file.id)].slice(0, 40);
  localStorage.setItem(UPLOADS_KEY, JSON.stringify(next));
  return next;
}

export function publicFileUrl(file) {
  if ((file.mimeType || '').startsWith('image/')) {
    return `https://lh3.googleusercontent.com/d/${file.id}`;
  }
  return file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`;
}

export function loadGis() {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GIS_SRC}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('No se pudo cargar Google.')), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = GIS_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('No se pudo cargar Google.'));
    document.head.appendChild(script);
  });
}

function readStoredToken() {
  if (memoryToken && memoryToken.expires > Date.now() + 15000) return memoryToken.accessToken;
  try {
    const raw = sessionStorage.getItem(TOKEN_KEY);
    if (!raw) return '';
    const parsed = JSON.parse(raw);
    if (!parsed?.accessToken || parsed.expires < Date.now() + 15000) return '';
    memoryToken = parsed;
    return parsed.accessToken;
  } catch {
    return '';
  }
}

function storeToken(accessToken, expiresIn) {
  memoryToken = {
    accessToken,
    expires: Date.now() + (Number(expiresIn) || 3600) * 1000,
  };
  sessionStorage.setItem(TOKEN_KEY, JSON.stringify(memoryToken));
  return accessToken;
}

export function connectDrive(clientId, scope) {
  return new Promise((resolve, reject) => {
    if (!clientId) {
      reject(new Error('Falta el ID de cliente de Google.'));
      return;
    }
    if (!window.google?.accounts?.oauth2) {
      reject(new Error('Google todavía no está listo. Recarga el editor.'));
      return;
    }
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope,
      callback: (response) => {
        if (response.error) {
          reject(new Error(response.error_description || response.error));
          return;
        }
        resolve(storeToken(response.access_token, response.expires_in));
      },
    });
    client.requestAccessToken({ prompt: 'consent' });
  });
}

export function currentToken() {
  return readStoredToken();
}

async function driveFetch(token, url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
  if (response.ok) return response;
  let message = `Google Drive respondió ${response.status}`;
  try {
    const payload = await response.json();
    message = payload.error?.message || message;
  } catch {
    /* respuesta vacía */
  }
  const error = new Error(message);
  error.status = response.status;
  throw error;
}

export async function uploadToFolder(token, file, onProgress) {
  const metadata = { name: file.name, parents: [DRIVE_FOLDER_ID] };
  const body = new FormData();
  body.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  body.append('file', file);

  const created = await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(
      'POST',
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,name,mimeType,webViewLink'
    );
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.responseText));
        return;
      }
      let message = `No se pudo subir ${file.name}`;
      try {
        message = JSON.parse(xhr.responseText).error?.message || message;
      } catch {
        /* cuerpo no JSON */
      }
      const error = new Error(message);
      error.status = xhr.status;
      reject(error);
    };
    xhr.onerror = () => reject(new Error('Se cortó la conexión con Google Drive.'));
    xhr.send(body);
  });

  await driveFetch(
    token,
    `https://www.googleapis.com/drive/v3/files/${created.id}/permissions?supportsAllDrives=true`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'reader', type: 'anyone' }),
    }
  );

  return {
    id: created.id,
    name: created.name,
    mimeType: created.mimeType,
    webViewLink: created.webViewLink,
    url: publicFileUrl(created),
    at: Date.now(),
  };
}

export async function listFolder(token) {
  const query = encodeURIComponent(`'${DRIVE_FOLDER_ID}' in parents and trashed = false`);
  const response = await driveFetch(
    token,
    `https://www.googleapis.com/drive/v3/files?q=${query}&supportsAllDrives=true&includeItemsFromAllDrives=true&orderBy=createdTime desc&pageSize=30&fields=files(id,name,mimeType,webViewLink)`
  );
  const payload = await response.json();
  return (payload.files || []).map((file) => ({
    id: file.id,
    name: file.name,
    mimeType: file.mimeType,
    webViewLink: file.webViewLink,
    url: publicFileUrl(file),
  }));
}
