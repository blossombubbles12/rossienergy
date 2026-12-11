import { copyFile, mkdir } from 'node:fs/promises';
import { siteAssets } from './site-assets.mjs';

const output = new URL('./public/', import.meta.url);

await mkdir(new URL('assets/', output), { recursive: true });
await Promise.all(Object.keys(siteAssets).map(file =>
  copyFile(new URL(file, import.meta.url), new URL(file, output))
));
