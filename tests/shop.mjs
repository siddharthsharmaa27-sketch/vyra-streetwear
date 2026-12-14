import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
})
try {
  for (const width of [1366, 390]) {
    const page = await b.newPage({
      viewport: { width, height: 850 },
      hasTouch: width < 500,
      isMobile: width < 500,
    })
    page.setDefaultTimeout(4000)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    const click = async (name, root = page) =>
      root.getByRole('button', { name, exact: true }).first().click()
    const drawer = page.getByRole('dialog')
    const wait = async (name) =>
      page.getByText(name, { exact: true }).first().waitFor()
    const snap = async (name) => {
      if (!process.env.SCREENSHOTS) return
      await page.waitForTimeout(800)
      await page.screenshot({ path: '/tmp/' + name + width + '.jpg' })
    }
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
    await snap('main')
    await click('View lookbook')
    await click('Next slide')
    await wait('Shop sneakers')
    await snap('second')
    await click('Next slide')
    await wait('Shop the edit')
    await snap('third')
    await click('Previous slide')
    await click('Previous slide')
    await click('Shop featured item')
    await click('Add to bag', drawer)
    await wait('Choose a size to add this item.')
    await click('Size guide')
    await click('M', drawer)
    await click('Hide guide')
    await snap('details')
    await click('Add to wishlist', drawer)
    await click('Add to bag', drawer)
    await click('Increase quantity')
    assert.ok((await drawer.innerText()).includes('₹6,598'))
    await click('Decrease quantity')
    await page.reload({ waitUntil: 'networkidle' })
    await click('Wishlist')
    await drawer.getByText('Garage Utility Jacket').waitFor()
    await click('Close')
    await click('Shopping bag, 1 items')
    await snap('bag')
    await click('Checkout')
    await click('Place demo order')
    await wait('Demo complete')
    await click('Back to home')
    await click('View lookbook')
    await click('Shop the drop')
    await page.getByRole('heading', { name: /Off Duty/ }).waitFor()
    await click('Sneakers', page.locator('.filters'))
    assert.equal(await page.locator('article').count(), 1)
    await click('Home')
    await click('Search')
    await page.getByRole('searchbox').fill('cream')
    await drawer.locator('article').first().getByText('Orbit 01 Low').click()
    await click('8', drawer)
    await click('Add to bag', drawer)
    await click('Remove item', drawer)
    await wait('Your bag is empty')
    await click('Close')
    if (width > 1000) await click('Clothing', page.getByRole('navigation'))
    else await click('Open menu')
    await click('Shirts', width > 1000 ? page.getByRole('navigation') : drawer)
    await page.locator('.listing').waitFor()
    await page
      .getByRole('combobox')
      .selectOption({ label: 'Price: low to high' })
    await snap('listing')
    await click('VYRA home')
    await page.locator('.categories').waitFor()
    await page.evaluate(async () => {
      for (const i of document.images) {
        i.loading = 'eager'
        await i.decode()
      }
    })
    assert.equal(errors.length, 0, errors.toString())
    if (process.env.CHECK_OFFLINE) {
      await page.waitForFunction(
        () => navigator.serviceWorker?.controller,
        undefined,
        { timeout: 10000 },
      )
      await page.context().setOffline(true)
      await page.reload({ waitUntil: 'networkidle' })
      await wait('Explore collection')
      await click('Wishlist')
      await drawer.getByText('Garage Utility Jacket').waitFor()
      console.log('Offline OK')
    }
    console.log(width, 'passed')
    await page.close()
  }
} finally {
  await b.close()
}
