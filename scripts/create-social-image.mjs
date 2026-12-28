// Render the homepage from the most recent build with a layout for sharing.
import { chromium } from '@playwright/test'
import { preview } from 'vite'

const server = await preview({
  configFile: false,
  preview: { host: '127.0.0.1', port: 0 },
})
try {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hero-image').waitFor()
    // Keep the author's name on the social card, which omits the navigation.
    await page.locator('#hero-title').evaluate((heading) => {
      const name = heading.ownerDocument.querySelector('.wordmark').textContent
      heading.firstChild.textContent = name.trim().replace(/\.$/, '')
      heading.querySelector('.accent').textContent = '.'
    })
    await page.addStyleTag({
      content: `
        .site-header, .availability, .hero-actions, .hero-introduction { display: none; }
        .hero { width: 100%; height: 630px; padding: 48px; gap: 48px; }
        .hero-image { aspect-ratio: 1; max-height: none; }
        .hero h1 { font-size: 112px; margin-top: 0; }
        .hero h1 .accent { display: inline; }
      `,
    })
    await page.evaluate(() => globalThis.document.fonts.ready)
    await page.locator('.hero').screenshot({ path: 'public/og-image.png' })
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
