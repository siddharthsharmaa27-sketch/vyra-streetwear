import { readdir, readFile, writeFile } from 'node:fs/promises'
const data = async (path, type) =>
  'data:' +
  type +
  ';base64,' +
  (await readFile('dist/' + path)).toString('base64')
let page = await readFile('dist/index.html', 'utf8')
const entries = await readdir('dist/assets')
const script = await readFile(
  'dist/assets/' + entries.find((f) => f.endsWith('.js')),
  'utf8',
)
let styles = await readFile(
  'dist/assets/' + entries.find((f) => f.endsWith('.css')),
  'utf8',
)
for (const file of entries.filter((f) => f.endsWith('.woff2'))) {
  styles = styles.replaceAll(
    '/assets/' + file,
    await data('assets/' + file, 'font/woff2'),
  )
}
const media = {}
for (const [dir, mime] of [
  ['images', 'image/webp'],
]) {
  for (const file of await readdir('dist/' + dir)) {
    const path = dir + '/' + file
    media['/' + path] = await data(path, mime)
  }
}
page = page
  .replace(/<link [^>]+>|<script [^>]+><\/script>/g, '')
  .replace('</head>', () => '<style>' + styles + '</style></head>')
  .replace(
    '</body>',
    () =>
      '<script>window.vyraMedia=' +
      JSON.stringify(media) +
      '</script><script type="module">' +
      script.replaceAll('</script', '<\\/script') +
      '</script></body>',
  )
await writeFile('VYRA-offline.html', page)
