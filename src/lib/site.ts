export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://manekoin.github.io/grill-cooking-landing'
).replace(/\/+$/, '');

export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');

export const GAME_META = {
  nameVi: 'Quán Nướng Vỉa Hè',
  nameEn: 'Sidewalk Grill',
  bundleId: 'com.toanbuiduc.quannuongviahe',
  developer: 'Bui Duc Toan',
  email: 'buiductoan20799@gmail.com',
  apiDomain: 'api-grill.polove.app',
  r2Domain: 'pub-cc220ab5864c4432a682528035c5f7d4.r2.dev',
  effectiveDateVi: '03/12/2026',
  effectiveDateEn: 'December 3, 2026',
  githubRepo: 'https://github.com/manekoin/grill-cooking-landing',
};

export function asset(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export function absoluteUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}
