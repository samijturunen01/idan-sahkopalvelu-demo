/**
 * Customer-specific browser tests – Idän Sähköpalvelu Oy.
 */
import { expect, test, type Page } from '@playwright/test'
import { pages, ready, url } from '../starter/helpers'

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 768

async function open(page: Page, path: string) {
  await page.goto(url(path))
  await ready(page)
}

/** Top of an element in document coordinates. */
const docTop = (page: Page, selector: string) =>
  page.locator(selector).evaluate((el) => Math.round(el.getBoundingClientRect().top + window.scrollY))

test.describe('service selector (home)', () => {
  const below = 'section[aria-labelledby="tarkista-otsikko"]'

  test('every service keeps the same height: click and keyboard selection never move the content below', async ({ page }) => {
    await open(page, '/')
    const selector = page.locator('[data-service-selector]')
    await selector.scrollIntoViewIfNeeded()
    const tabs = selector.getByRole('tab')
    const count = await tabs.count()
    expect(count).toBe(4)
    const start = await docTop(page, below)
    for (let i = 0; i < count; i++) {
      await tabs.nth(i).click()
      await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
      expect(await docTop(page, below)).toBe(start)
    }
    await tabs.nth(count - 1).focus()
    await page.keyboard.press('Home')
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true')
    await expect(tabs.nth(0)).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
    expect(await docTop(page, below)).toBe(start)
  })

  test('mouse hover previews a service without selecting it; leaving restores the selection', async ({ page }) => {
    test.skip(isMobile(page), 'hover is a mouse feature')
    await open(page, '/')
    const selector = page.locator('[data-service-selector]')
    await selector.scrollIntoViewIfNeeded()
    const tabs = selector.getByRole('tab')
    const panels = selector.getByRole('tabpanel', { includeHidden: true })
    const start = await docTop(page, below)

    await tabs.nth(2).hover()
    await expect(panels.nth(2)).toHaveAttribute('data-hidden', 'false')
    await expect(panels.nth(0)).toHaveAttribute('data-hidden', 'true')
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true')
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'false')
    await expect(tabs.nth(2)).toHaveAttribute('data-preview', 'true')
    expect(await docTop(page, below)).toBe(start)

    // Moving onto the previewed content keeps the preview (its links stay reachable).
    await panels.nth(2).hover()
    await expect(panels.nth(2)).toHaveAttribute('data-hidden', 'false')

    await page.mouse.move(5, 5)
    await expect(panels.nth(0)).toHaveAttribute('data-hidden', 'false')
    await expect(panels.nth(2)).toHaveAttribute('data-hidden', 'true')
  })
})

test.describe('"Saanko tehdä itse?" selector', () => {
  test('all answers share one height and hover never changes the content', async ({ page }) => {
    await open(page, '/')
    const diy = page.locator('[data-diy-selector]')
    await diy.scrollIntoViewIfNeeded()
    const tabs = diy.getByRole('tab')
    const panels = diy.getByRole('tabpanel', { includeHidden: true })
    const below = 'section[aria-labelledby="alue-otsikko"]'
    const start = await docTop(page, below)
    const count = await tabs.count()
    expect(count).toBe(6)
    for (let i = 0; i < count; i++) {
      await tabs.nth(i).click()
      await expect(panels.nth(i)).toHaveAttribute('data-hidden', 'false')
      expect(await docTop(page, below)).toBe(start)
    }
    if (!isMobile(page)) {
      await tabs.nth(1).hover()
      await page.waitForTimeout(250)
      await expect(panels.nth(count - 1)).toHaveAttribute('data-hidden', 'false')
      await expect(panels.nth(1)).toHaveAttribute('data-hidden', 'true')
    }
  })
})

test.describe('contact page', () => {
  test('the work request form is the first content after the page heading', async ({ page }) => {
    await open(page, '/yhteystiedot')
    const order = await page.evaluate(() => {
      const main = document.querySelector('#main')!
      return [...main.children].map((el) => el.id || el.querySelector('h1')?.textContent || el.tagName)
    })
    expect(order[0]).toContain('Kerro sähkötyöstä')
    expect(order[1]).toBe('lomake')
  })

  test('a ?palvelu= link preselects the service after hydration', async ({ page }) => {
    await page.goto(url('/yhteystiedot?palvelu=vika#lomake'))
    await ready(page)
    await expect(page.locator('input[type="radio"][value="vika"]')).toBeChecked()
    await expect(page.locator('input[type="radio"][value="asennus"]')).not.toBeChecked()
  })

  test('service CTAs lead to the form with the service preselected', async ({ page }) => {
    await open(page, '/palvelut')
    await page.locator('#keskukset a[href*="palvelu=keskus"]').click()
    await expect(page).toHaveURL(/yhteystiedot\?palvelu=keskus#lomake$/)
    await expect(page.locator('input[type="radio"][value="keskus"]')).toBeChecked()
  })

  test('the demo form validates and sends nothing', async ({ page }) => {
    await open(page, '/yhteystiedot')
    const form = page.locator('form[data-form]')
    await form.getByRole('button', { name: /Lähetä tarjouspyyntö/ }).click()
    await expect(page.locator('[data-error-summary]')).toBeVisible()
    await form.locator('input[value="asennus"]').check()
    await form.locator('select[name="property"]').selectOption('omakotitalo')
    await form.locator('input[name="location"]').fill('Tuupovaara')
    await form.locator('textarea[name="message"]').fill('Saunaan uusi kiuas ja kaksi pistorasiaa.')
    await form.locator('input[name="name"]').fill('Testi Asiakas')
    await form.locator('input[name="phone"]').fill('040 123 4567')
    const requests: string[] = []
    page.on('request', (r) => {
      if (!r.url().startsWith(new URL(page.url()).origin)) requests.push(r.url())
    })
    await page.waitForTimeout(1600)
    await form.getByRole('button', { name: /Lähetä tarjouspyyntö/ }).click()
    await expect(page.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
    expect(requests).toEqual([])
  })
})

test('click-to-call and e-mail links use the listed contact details', async ({ page }) => {
  await open(page, '/yhteystiedot')
  expect(await page.locator('a[href="tel:+358408439271"]').count()).toBeGreaterThan(0)
  expect(await page.locator('a[href="mailto:tuupanen@gmail.com"]').count()).toBeGreaterThan(0)
})

test('the Tukes register card links to the public register', async ({ page }) => {
  await open(page, '/yritys')
  const link = page.locator('a[href="https://rekisterit.tukes.fi/toiminnanharjoittajat"]').first()
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(page.getByText('Sami Tuupanen').first()).toBeVisible()
})

test('the line lights up on a fresh home load and ends; H1 and CTAs are usable at once', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('main a[href$="/yhteystiedot#lomake"]').first()).toBeVisible()
  await ready(page)
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/, { timeout: 4000 })
  const offset = await page.locator('.pano .wire').first().evaluate((el) => getComputedStyle(el).strokeDashoffset)
  expect(['0', '0px']).toContain(offset)
})

test('the intro does not replay on internal navigation back home', async ({ page }) => {
  await open(page, '/palvelut')
  await page.locator('[data-home-link]').first().click()
  await expect(page).toHaveURL(new RegExp(`${url('/').replace(/\/$/, '')}/?$`))
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/)
})

/** H1, value proposition and primary CTA in the first screen (Master Prompt §6). */
for (const [w, h] of [
  [1366, 768],
  [1280, 720],
  [390, 844],
  [360, 740],
] as const) {
  test(`H1 and primary CTA are in the first screen at ${w}×${h}`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: w, height: h } })
    const page = await context.newPage()
    await page.goto(url('/'))
    await ready(page)
    const bar = w < 768 ? 72 : 0
    const cta = await page.locator('main a[href$="/yhteystiedot#lomake"]').first().boundingBox()
    const h1 = await page.locator('h1').boundingBox()
    expect(h1 && h1.y + h1.height).toBeLessThanOrEqual(h - bar)
    expect(cta && cta.y + cta.height).toBeLessThanOrEqual(h - bar)
    await context.close()
  })
}

/** No word of display text may be split over two lines (Master Prompt §4 "Word breaks"). */
for (const width of [320, 360, 390, 768, 1024, 1366]) {
  test(`no display word breaks across lines at ${width}px`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width, height: 900 } })
    const page = await context.newPage()
    const problems: string[] = []
    for (const route of pages) {
      await page.goto(url(route.path))
      await ready(page)
      const found = await page.evaluate(() => {
        const out: string[] = []
        const els = document.querySelectorAll('h1, h2, h3, .btn, [data-nav-link], [role="tab"], .eyebrow, dt, summary')
        for (const el of els) {
          if (!(el as HTMLElement).offsetParent && getComputedStyle(el).position !== 'fixed') continue
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
          let node: Node | null
          while ((node = walker.nextNode())) {
            const text = node.textContent ?? ''
            const re = /\S+/g
            let m: RegExpExecArray | null
            while ((m = re.exec(text))) {
              const range = document.createRange()
              range.setStart(node, m.index)
              range.setEnd(node, m.index + m[0].length)
              const tops = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)))
              if (tops.size > 1 && !/[-–@.]/.test(m[0])) out.push(m[0])
            }
          }
        }
        return out
      })
      problems.push(...found.map((word) => `${route.path}: ${word}`))
    }
    await context.close()
    expect(problems).toEqual([])
  })
}
