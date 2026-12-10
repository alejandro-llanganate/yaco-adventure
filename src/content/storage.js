export const CONTENT_KEY = 'yaco-content-v1';

export function deepMerge(base, override) {
  if (override === undefined) return base;
  const bothObjects =
    base &&
    override &&
    typeof base === 'object' &&
    typeof override === 'object' &&
    !Array.isArray(base) &&
    !Array.isArray(override);
  if (!bothObjects) return override;
  const out = { ...base };
  Object.keys(override).forEach((key) => {
    out[key] = Object.prototype.hasOwnProperty.call(base, key)
      ? deepMerge(base[key], override[key])
      : override[key];
  });
  return out;
}

export function setByPath(root, path, value) {
  const keys = path.split('.');
  const write = (node, depth) => {
    if (depth === keys.length) return value;
    const key = keys[depth];
    const current = node && typeof node === 'object' && !Array.isArray(node) ? node : {};
    return { ...current, [key]: write(current[key], depth + 1) };
  };
  return write(root || {}, 0);
}

export function setMany(root, entries) {
  return entries.reduce((acc, [path, value]) => setByPath(acc, path, value), root || {});
}

export function getByPath(root, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), root);
}

export function loadOverrides() {
  try {
    const raw = localStorage.getItem(CONTENT_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveOverrides(overrides) {
  localStorage.setItem(CONTENT_KEY, JSON.stringify(overrides));
}

export function clearOverrides() {
  localStorage.removeItem(CONTENT_KEY);
}
