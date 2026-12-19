import { access, mkdir } from 'node:fs/promises';
import path from 'node:path';

import sharp from 'sharp';

const root = process.cwd();
const brand = path.join(root, 'assets', 'brand');
const images = path.join(root, 'assets', 'images');

const jobs = [
  { input: 'icon.svg', output: 'icon.png', size: 1024 },
  { input: 'adaptive.svg', output: 'adaptive-icon.png', size: 1024 },
  { input: 'splash.svg', output: 'splash-icon.png', size: 512 },
  { input: 'icon.svg', output: 'favicon.png', size: 64 },
];

await mkdir(images, { recursive: true });

for (const job of jobs) {
  const input = path.join(brand, job.input);
  await access(input);
  await sharp(input, { density: 300 })
    .resize(job.size, job.size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(images, job.output));
  console.log(`generated assets/images/${job.output}`);
}
