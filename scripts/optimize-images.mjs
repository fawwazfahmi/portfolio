import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { join, parse } from 'path';

const PUBLIC_DIR = './public';
const BACKUP_DIR = './public/original-images';

// Images to optimize with their target settings
const imagesToOptimize = [
  { file: 'char.png', maxWidth: 800, quality: 80 },
  { file: 'pic.png', maxWidth: 600, quality: 80 },
  { file: 'pic2.png', maxWidth: 800, quality: 80 },
  { file: 'me2.jpg', maxWidth: 600, quality: 85 },
];

async function optimizeImages() {
  console.log('🖼️  Starting image optimization...\n');

  // Create backup directory
  try {
    await mkdir(BACKUP_DIR, { recursive: true });
  } catch (e) {}

  for (const { file, maxWidth, quality } of imagesToOptimize) {
    const inputPath = join(PUBLIC_DIR, file);
    const { name } = parse(file);
    const webpPath = join(PUBLIC_DIR, `${name}.webp`);

    try {
      const image = sharp(inputPath);
      const metadata = await image.metadata();

      console.log(`📁 ${file}`);
      console.log(`   Original: ${metadata.width}x${metadata.height}`);

      // Resize if larger than maxWidth
      const resizeOptions = metadata.width > maxWidth ? { width: maxWidth } : {};

      // Create WebP version
      await image
        .resize(resizeOptions)
        .webp({ quality })
        .toFile(webpPath);

      // Get new file size
      const webpImage = sharp(webpPath);
      const webpMeta = await webpImage.metadata();

      console.log(`   WebP: ${webpMeta.width}x${webpMeta.height}`);
      console.log(`   ✅ Saved as ${name}.webp\n`);

    } catch (error) {
      console.error(`   ❌ Error processing ${file}:`, error.message, '\n');
    }
  }

  console.log('✨ Image optimization complete!');
  console.log('\nNext steps:');
  console.log('1. Update image references in your code to use .webp files');
  console.log('2. You can delete the original large files if the WebP versions look good');
}

optimizeImages();
