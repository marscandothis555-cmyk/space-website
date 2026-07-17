import path from 'node:path';
import fs from 'node:fs/promises';
import sharp from 'sharp';

const rootDir = process.cwd();
const imageDir = path.join(rootDir, 'public', 'images', 'topics');

async function run() {
  const entries = await fs.readdir(imageDir, { withFileTypes: true });
  const jpegFiles = entries
    .filter((entry) => entry.isFile() && /\.(jpe?g)$/i.test(entry.name))
    .map((entry) => entry.name);

  if (jpegFiles.length === 0) {
    console.log('No JPEG files found under public/images/topics.');
    return;
  }

  for (const fileName of jpegFiles) {
    const inputPath = path.join(imageDir, fileName);
    const outputPath = path.join(imageDir, fileName.replace(/\.(jpe?g)$/i, '.webp'));

    try {
      await fs.access(outputPath);
      console.log(`Skipped ${fileName} (already has WebP)`);
      continue;
    } catch {
      // Output does not exist yet, continue conversion.
    }

    await sharp(inputPath)
      .webp({ quality: 78, effort: 6 })
      .toFile(outputPath);

    console.log(`Converted ${fileName} -> ${path.basename(outputPath)}`);
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
