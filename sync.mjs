/**
 * 把 kit.js 复制到三个插件的 lib/kit.js。
 * 用法：node sync.mjs
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const source = await readFile(join(here, 'kit.js'), 'utf8')
const header = [
  '/**',
  ' * 由 dsh-plugin-kit/sync.mjs 生成，请勿手改。',
  ' * 源头：https://github.com/LohriX/dsh-plugin-kit',
  ' */',
  '',
].join('\n')

const targets = ['dsh-memo', 'dsh-frugal', 'dsh-token-ledger']
for (const name of targets) {
  const file = join(here, '..', name, 'lib', 'kit.js')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, header + source, 'utf8')
  console.log('synced -> ' + file)
}
