#!/usr/bin/env node
// Turns new guide pictures into the app's WebPs and records each one's shape:
//   node scripts/make-guides.mjs
// Drop a transparent PNG (640px tall, facing right) in public/guides/ as <guide>-<pose>.png and run this. Each PNG
// becomes <guide>-<pose>.webp at up to 640px tall, encoded by Playwright's Chromium (no image library needed), and the
// PNG is deleted: the WebPs are the originals, used by the app and the social exports (scripts/social/). It then
// rewrites src/components/ui/guideSizes.ts with every WebP's width-to-height ratio, so <Guide> can reserve its space
// before the picture loads.
import { readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from '@playwright/test'

const dir = join(import.meta.dirname, '..', 'public', 'guides')
const MAX_HEIGHT = 640
const QUALITY = 0.85

const browser = await chromium.launch()
const page = await browser.newPage()

for (const file of readdirSync(dir).filter((f) => f.endsWith('.png')).sort()) {
  const png = readFileSync(join(dir, file)).toString('base64')
  const data = await page.evaluate(
    async ({ png, maxHeight, quality }) => {
      const img = new Image()
      img.src = `data:image/png;base64,${png}`
      await img.decode()
      const height = Math.min(maxHeight, img.naturalHeight)
      const width = Math.round((img.naturalWidth / img.naturalHeight) * height)
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, width, height)
      return canvas.toDataURL('image/webp', quality).split(',')[1]
    },
    { png, maxHeight: MAX_HEIGHT, quality: QUALITY },
  )
  const name = file.replace(/\.png$/, '')
  writeFileSync(join(dir, `${name}.webp`), Buffer.from(data, 'base64'))
  unlinkSync(join(dir, file))
  console.log(`${file} → ${name}.webp`)
}

const ratios = {}
for (const file of readdirSync(dir).filter((f) => f.endsWith('.webp')).sort()) {
  const webp = readFileSync(join(dir, file)).toString('base64')
  const ratio = await page.evaluate(async (webp) => {
    const img = new Image()
    img.src = `data:image/webp;base64,${webp}`
    await img.decode()
    return img.naturalWidth / img.naturalHeight
  }, webp)
  ratios[file.replace(/\.webp$/, '')] = Math.round(ratio * 1000) / 1000
}
await browser.close()

const ts = `// Written by scripts/make-guides.mjs: each guide picture's width ÷ height, so <Guide> reserves its space.\nexport const GUIDE_RATIO: Record<string, number> = ${JSON.stringify(ratios, null, 2).replace(/"/g, "'")}\n`
writeFileSync(join(import.meta.dirname, '..', 'src', 'components', 'ui', 'guideSizes.ts'), ts)
console.log(`guideSizes.ts: ${Object.keys(ratios).length} pictures`)
