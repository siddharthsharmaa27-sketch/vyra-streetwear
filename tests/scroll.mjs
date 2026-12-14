import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
})
try {
  await Promise.all(
    [
      [1440, 900],
      [390, 844],
      [320, 568],
      [820, 1000],
    ].map(async ([width, height]) => {
      const page = await browser.newPage({
        viewport: { width, height },
        isMobile: width < 701,
        hasTouch: width < 701,
      })
      page.on('pageerror', (e) => console.error(e))
      page.setDefaultTimeout(5000)
      await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
      const shot = async (name, ms = 0) => {
        await page.waitForTimeout(ms)
        if (process.env.SCREENSHOTS)
          await page.screenshot({
            path: '/tmp/' + name + width + '.jpg',
            quality: 90,
          })
      }
      const click = async (label) =>
        page.getByRole('button', { name: label, exact: true }).first().click()
      await page.locator('.signature').waitFor({ state: 'detached' })
      console.log(
        width,
        await page.evaluate(() => [
          document.querySelector('.campaign-photo').naturalWidth,
          document.documentElement.scrollWidth,
          document.querySelector('.campaign-photo').complete,
        ]),
      )
      await shot('intro',1400)
      await click('Explore collection')
      await shot('first', 1100)
      const active = () => page.locator('.look-info h2').innerText()
      await page.evaluate(() => {
        const pin = document.querySelector('.runway-pin'),
          area = document.querySelector('.runway-scroll')
        scrollBy(0, (area.offsetHeight - pin.offsetHeight) * 0.4)
      })
      await shot('third', 950)
      assert.match(await active(), /Ink linen shirt/i)
      await click('Previous look')
      await page.waitForTimeout(400)
      assert.match(await active(), /Unbroken relaxed tee/i)
      await click('Next look')
      await page.waitForTimeout(400)
      assert.match(await active(), /Ink linen shirt/i)
      await click('Skip to popular picks')
      await shot('popular', 1350)
      for (const selector of [
        '.identity',
        '.category-block',
        '.sneaker',
        'footer',
      ]) {
        await page
          .locator(selector)
          .evaluate((el) => el.scrollIntoView({ block: 'center' }))
        await shot(selector.replace('.', ''), 270)
      }
      console.log(width, 'Scroll and reverse passed')
      await page.close()
    }),
  )
} finally {
  await browser.close()
}
