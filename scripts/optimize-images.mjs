// Recompress the WebP images in public/images and write a smaller 800 px copy
// of each large image. The site uses the small copy on phones.
// Run: npm run optimize-images
import { readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const dir = path.join(process.cwd(), 'public', 'images')
const manifestPath = path.join(process.cwd(), 'scripts', 'image-sizes.json')
const MAX_WIDTH = 1200
const MAIN_QUALITY = 55
const SMALL_WIDTH = 800
const SMALL_QUALITY = 56

const manifest = {}
let before = 0
let after = 0
let saved = 0
let smallTotal = 0

const files = (await readdir(dir)).filter((f) => f.endsWith('.webp')).sort()

for (const name of files) {
  const file = path.join(dir, name)
  const original = await stat(file)
  const meta = await sharp(file).metadata()
  before += original.size

  // Main copy: cap the width and encode again. Keep the old file if it is smaller.
  const main = await sharp(file)
    .resize({ width: Math.min(MAX_WIDTH, meta.width), withoutEnlargement: true })
    .webp({ quality: MAIN_QUALITY, effort: 4 })
    .toBuffer()

  if (main.length < original.size) {
    await writeFile(file, main)
    after += main.length
    saved += original.size - main.length
  } else {
    after += original.size
  }

  manifest['/images/' + name] = Math.min(MAX_WIDTH, meta.width)

  // Small copy for phones, only when the image is wide enough to gain from it.
  if (meta.width >= 900) {
    const smallName = name.replace(/\.webp$/, '-800.webp')
    const small = await sharp(file)
      .resize({ width: SMALL_WIDTH, withoutEnlargement: true })
      .webp({ quality: SMALL_QUALITY, effort: 4 })
      .toBuffer()
    await writeFile(path.join(dir, smallName), small)
    manifest['/images/' + smallName] = SMALL_WIDTH
    smallTotal += small.length
  }
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 1) + '\n')

console.log(`Images: ${files.length}`)
console.log(`Main copies: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB (saved ${(saved / 1048576).toFixed(1)} MB)`)
console.log(`800 px copies: ${(smallTotal / 1048576).toFixed(1)} MB`)
