import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('src/assets/editorial');
const OUT_DIR = path.resolve('src/assets/editorial/opt');

// Reproducible optimization pipeline: AVIF + WebP (+ crisp fallback sizes)
const PHOTO_JOBS = [
  { name: 'hero-salon', file: 'hero-salon.jpg', widths: [720, 1280], avifQ: 50, webpQ: 76, jpgQ: 78 },
  { name: 'maharera-arch', file: 'maharera-arch.jpg', widths: [640, 1000], avifQ: 50, webpQ: 76, jpgQ: 78 },
  { name: 'audit-still-life', file: 'audit-still-life.jpg', widths: [640, 1000], avifQ: 50, webpQ: 76, jpgQ: 78 },
  { name: 'advisory-team', file: 'advisory-team.jpg', widths: [640, 1000], avifQ: 50, webpQ: 76, jpgQ: 78 },
  { name: 'banking-colonnade', file: 'banking-colonnade.jpg', widths: [640, 1000], avifQ: 50, webpQ: 76, jpgQ: 78 },
  { name: 'gst-indirect-tax', file: 'gst-indirect-tax.jpg', widths: [640, 1000], avifQ: 50, webpQ: 76, jpgQ: 78 },
  { name: 'direct-tax-itr', file: 'direct-tax-itr.jpg', widths: [640, 1000], avifQ: 50, webpQ: 76, jpgQ: 78 },
  { name: 'corporate-secretarial', file: 'corporate-secretarial.jpg', widths: [640, 1000], avifQ: 50, webpQ: 76, jpgQ: 78 },
  { name: 'vikram-portrait', file: 'vikram-portrait.jpg', widths: [480, 720], avifQ: 54, webpQ: 80, jpgQ: 82 },
  { name: 'shrikant-portrait', file: 'shrikant-portrait.jpg', widths: [480, 720], avifQ: 54, webpQ: 80, jpgQ: 82 },
];

const BRAND_JOBS = [
  { name: 'taxperts-badge', file: 'taxperts-badge.png', width: 256, avifQ: 58, webpQ: 84 },
  { name: 'taxperts-wordmark', file: 'taxperts-wordmark.png', width: 360, avifQ: 60, webpQ: 86 },
];

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  let totalBytes = 0;

  for (const job of PHOTO_JOBS) {
    const input = path.join(SRC_DIR, job.file);
    for (const w of job.widths) {
      const avifOut = path.join(OUT_DIR, `${job.name}-${w}.avif`);
      const webpOut = path.join(OUT_DIR, `${job.name}-${w}.webp`);
      const avifInfo = await sharp(input)
        .resize({ width: w, withoutEnlargement: true })
        .avif({ quality: job.avifQ, effort: 5 })
        .toFile(avifOut);
      const webpInfo = await sharp(input)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: job.webpQ, effort: 5 })
        .toFile(webpOut);
      totalBytes += avifInfo.size + webpInfo.size;
      console.log(`${job.name}-${w}: avif ${(avifInfo.size / 1024).toFixed(1)} KB | webp ${(webpInfo.size / 1024).toFixed(1)} KB`);
    }
  }

  for (const job of BRAND_JOBS) {
    const input = path.join(SRC_DIR, job.file);
    const avifOut = path.join(OUT_DIR, `${job.name}.avif`);
    const webpOut = path.join(OUT_DIR, `${job.name}.webp`);
    const avifInfo = await sharp(input)
      .resize({ width: job.width, withoutEnlargement: true })
      .avif({ quality: job.avifQ, effort: 5 })
      .toFile(avifOut);
    const webpInfo = await sharp(input)
      .resize({ width: job.width, withoutEnlargement: true })
      .webp({ quality: job.webpQ, effort: 5 })
      .toFile(webpOut);
    totalBytes += avifInfo.size + webpInfo.size;
    console.log(`${job.name}: avif ${(avifInfo.size / 1024).toFixed(1)} KB | webp ${(webpInfo.size / 1024).toFixed(1)} KB`);
  }

  console.log(`\nTotal generated (all AVIF + WebP variants combined): ${(totalBytes / 1024).toFixed(1)} KB`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
