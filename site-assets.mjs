export const additionalPhotos = [
  'jackup-offshore', 'weld-inspection', 'drill-floor', 'wellhead-test',
  'processing-terminal', 'engineering-review', 'installation-vessel',
  'subsea-manifold', 'safety-briefing', 'offshore-transit'
];

const photographs = ['offshore-hero', 'fabrication', 'drilling', 'marine', 'engineers', 'robert-rossi', ...additionalPhotos];

export const siteAssets = {
  'styles.css': 'text/css; charset=utf-8',
  'site.js': 'text/javascript; charset=utf-8',
  'logo.svg': 'image/svg+xml',
  'logo-inverse.svg': 'image/svg+xml',
  'mark.svg': 'image/svg+xml',
  'assets/dm-sans.woff2': 'font/woff2',
  'assets/plus-jakarta-sans.woff2': 'font/woff2',
  'assets/dm-sans-OFL.txt': 'text/plain; charset=utf-8',
  'assets/plus-jakarta-sans-OFL.txt': 'text/plain; charset=utf-8',
  ...Object.fromEntries(photographs.map(name => ['assets/' + name + '.jpg', 'image/jpeg']))
};
