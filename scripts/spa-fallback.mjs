import { mkdir, copyFile, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const indexHtml = join(dist, 'index.html')

const routes = [
  'story',
  'flavours',
  'philosophy',
  'gallery',
  'location',
  'experience',
  'cart',
]

await readFile(indexHtml)
for (const route of routes) {
  const dir = join(dist, route)
  await mkdir(dir, { recursive: true })
  await copyFile(indexHtml, join(dir, 'index.html'))
}

console.log(`spa-fallback: wrote index.html for ${routes.length} routes`)
