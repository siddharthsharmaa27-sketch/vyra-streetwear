import { chromium } from 'playwright-core'
import { readFile } from 'node:fs/promises'
const b = await chromium.launch({ executablePath: '/usr/bin/chromium' })
try {
  for (const url of ['offline']) {
    const page = await b.newPage({ viewport: { width: 390, height: 844 } })
    page.setDefaultTimeout(5000)
    page.on('pageerror', (err) => console.log(err.message))
    if (url === 'offline') {
      await page.context().setOffline(true)
      await page.setContent(await readFile('VYRA-offline.html', 'utf8'))
    } else await page.goto(url)
    await page.getByRole('button', { name: 'View lookbook' }).click()
    await page.evaluate(async () => {
      await document.fonts.ready
      for (const img of document.images) {
        img.loading = 'eager'
        await img.decode()
      }
    })
    await page.getByRole('button', { name: 'Shop featured item' }).click()
    await page
      .locator('dialog[open]')
      .getByRole('button', { name: 'M', exact: true })
      .click()
    await page
      .locator('dialog[open]')
      .getByRole('button', { name: 'Add to bag', exact: true })
      .click()
    await page.getByRole('button', { name: 'Checkout', exact: true }).waitFor()
    await page.getByRole('button', { name: 'Close', exact: true }).click()
    await page.getByRole('button', { name: 'Explore collection' }).click()
    await page.waitForTimeout(1000)
    const runway = page.locator('#runway')
    await runway.getByRole('button', { name: 'Look 6' }).click()
    await runway.getByRole('heading', { name: 'Chaotic Zip Hoodie' }).waitFor()
    await runway.getByRole('button', { name: 'L', exact: true }).click()
    await runway
      .getByRole('button', { name: 'Add to bag', exact: true })
      .click()
    await page
      .locator('dialog[open]')
      .getByText('Chaotic Zip Hoodie', { exact: true })
      .waitFor()
    console.log(
      url,
      await page.title(),
      'images, lookbook and runway shopping passed',
    )
  }
} finally {
  await b.close()
}
