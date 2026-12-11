import { copyFile, mkdir } from 'node:fs/promises';

const publicFiles = [
  'styles.css', 'site.js', 'logo.svg', 'mark.svg',
  'assets/offshore-hero.jpg', 'assets/fabrication.jpg', 'assets/drilling.jpg',
  'assets/marine.jpg', 'assets/engineers.jpg',
  'assets/dm-sans.woff2', 'assets/plus-jakarta-sans.woff2',
  'assets/dm-sans-OFL.txt', 'assets/plus-jakarta-sans-OFL.txt'
];
const output = new URL('./public/', import.meta.url);

await mkdir(new URL('assets/', output), { recursive: true });
await Promise.all(publicFiles.map(file =>
  copyFile(new URL(file, import.meta.url), new URL(file, output))
));
