import { chromium } from 'playwright-core'
import { readFile } from 'node:fs/promises'
const b = await chromium.launch({ executablePath: '/usr/bin/chromium' })
try {
  await Promise.all(
    [
      [1440, 900],
      [390, 844],
      [662, 620],
    ].map(async ([width, height]) => {
      const p = await b.newPage({ viewport: { width, height }, offline: true })
      p.setDefaultTimeout(5000)
      p.on('pageerror', (e) => console.log(e.message))
      await p.setContent(await readFile('VYRA-offline.html', 'utf8'))
      await p.waitForTimeout(4450)
      await p.screenshot({ path: '/tmp/v' + width + '.jpg', quality: 92 })
      await p.locator('.portrait-0').click()
      await p.locator('dialog[open]').getByText('Apex Racing Jacket').waitFor()
      console.log(width, 'OK')
    }),
  )
} finally {
  await b.close()
}
