export const production = import.meta.env.MODE === 'production-site';
export const assetBase = production ? '/ortho-alpha-v2/' : import.meta.env.BASE_URL;

export function pageHref(path) {
  return production ? path : '#' + path;
}

export function currentRoute() {
  const path = production ? location.pathname : location.hash.slice(1);
  try {
    return decodeURI(path).replace(/\/+$/, '') || '/';
  } catch {
    return '/';
  }
}
