import { test, expect, type Locator } from '@playwright/test'
import axe from 'axe-core'
import { readFile } from 'node:fs/promises'

declare global {
  interface Window {
    axe: typeof axe
  }
}

const projectPaths = [
  '/siemens',
  '/commutewatch',
  '/idcp',
  '/loods5',
  '/folio',
]

const focusPaths = ['/?focus=ai', '/?focus=software']

async function expectImageLoaded(image: Locator) {
  await image.scrollIntoViewIfNeeded()
  await expect
    .poll(() =>
      image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0),
    )
    .toBe(true)
}

test('recruiter flow: homepage → Siemens → work → contact', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('banner').getByRole('link', { name: 'Kaan Bas' })).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Vertalen van technologie naar impact.', level: 1 }),
  ).toBeVisible()
  const projectHeading = page.getByRole('heading', { name: 'Projecten', exact: true })
  if (!test.info().project.use.isMobile) {
    await expect(projectHeading).toBeInViewport({ ratio: 1 })
  }
  await expect(page.locator('[data-project="siemens"]')).not.toBeInViewport()
  await page.getByRole('link', { name: 'Bekijk mijn projecten' }).click()
  await expect(page).toHaveURL(/#work$/)
  await expect(projectHeading).toBeInViewport()
  await page.getByRole('link', { name: 'Bekijk de casestudy', exact: true }).click()
  await expect(page).toHaveURL(/siemens$/)
  await expect(page.getByRole('heading', { name: 'Offertes automatiseren met AI.' })).toBeVisible()
  await page.getByRole('link', { name: '03 De workflow' }).click()
  await expect(page.getByText('Documentverwerking / parsing', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Terug naar projecten' }).click()
  await expect(page.getByRole('heading', { name: 'Projecten', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'kaan.bas762@gmail.com' })).toHaveAttribute(
    'href',
    'mailto:kaan.bas762@gmail.com',
  )
  await expect(page.getByRole('link', { name: 'Verbinden LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/kaan-bas-62225a420',
  )
})

test('homepage links to experience, copies the email and returns to the introduction', async ({
  page,
  isMobile,
}) => {
  // Keep the system clipboard untouched. Simulate a denied write on the second click.
  await page.addInitScript(() => {
    let copied = false
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        async writeText(text: string) {
          if (copied) throw new DOMException('Denied', 'NotAllowedError')
          document.body.dataset.copied = text
          copied = true
        },
      },
    })
  })
  await page.goto('/?focus=ai')
  await expectImageLoaded(page.locator('.hero-image'))
  await expect(page.locator('.hero + #work')).toBeVisible()
  if (isMobile) await page.getByRole('button', { name: 'Navigatie openen' }).click()
  await page.getByRole('link', { name: 'Ervaring', exact: true }).click()
  await expect(page.locator('#experience')).toBeFocused()
  await page.getByRole('link', { name: 'Siemens', exact: true }).click()
  await expect(page).toHaveURL('/siemens?focus=ai')
  const contact = page.locator('#contact')
  const copy = contact.getByRole('button', { name: 'Kopieer e-mailadres' })
  await copy.click()
  await expect(page.locator('body')).toHaveAttribute('data-copied', 'kaan.bas762@gmail.com')
  await expect(contact.getByRole('status')).toHaveText('E-mailadres gekopieerd')
  await copy.click()
  await expect(contact.getByRole('status')).toContainText('Selecteer het e-mailadres')
  await page.getByRole('link', { name: 'Naar boven' }).click()
  await expect(page).toHaveURL('/siemens?focus=ai#main-content')
  await expect(page.locator('main')).toBeFocused()
  await expect(page.locator('h1')).toBeInViewport()
})

test('pages load directly with correct titles and no horizontal overflow', async ({
  page,
}, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  for (const route of ['/', '/projects', ...focusPaths, '/?focus=unknown', ...projectPaths, '/missing-page']) {
    await page.goto(route)
    await expect(page.locator('html')).toHaveAttribute('lang', 'nl')
    await expect(page.locator('main h1')).toHaveCount(1)
    await expect(page).toHaveTitle(
      route === '/missing-page' ? 'Pagina niet gevonden - Kaan Bas' : /Kaan Bas/,
    )
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(overflow, `Horizontal overflow on ${route}`).toBe(false)
    if (route === '/' || route === projectPaths[0]) {
      await page.screenshot({
        path: `.artifacts/${route === '/' ? 'home' : 'siemens'}-${testInfo.project.name}.png`,
        fullPage: true,
      })
      if (route === '/') {
        await page
          .locator('.hero')
          .screenshot({ path: `.artifacts/hero-${testInfo.project.name}.png` })
      }
    }
  }
  expect(errors).toEqual([])
  await page.getByRole('link', { name: 'Terug naar de homepage' }).click()
  await expect(page).toHaveURL('/')
})

test('keyboard skip link and mobile navigation', async ({ page, isMobile }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Ga naar de inhoud' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  if (isMobile) {
    const toggle = page.getByRole('button', { name: 'Navigatie openen' })
    await toggle.click()
    await expect(page.getByRole('navigation', { name: 'Hoofdnavigatie' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(toggle).toBeFocused()
    await toggle.click()
    await page
      .getByRole('navigation', { name: 'Hoofdnavigatie' })
      .getByRole('link', { name: 'Expertise' })
      .click()
    await expect(page.getByRole('heading', { name: 'Expertise', exact: true })).toBeVisible()
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  }
})

test('project cards link to case sections without loading screenshots', async ({ page }, testInfo) => {
  await page.goto('/#work')
  await expect(page.locator('.hero')).not.toContainText('AI & Software Engineer')
  await page.getByRole('button', { name: 'Bekijk alle projecten' }).click()
  const work = page.locator('#work')
  await expect(work.locator('.project-card')).toHaveCount(5)
  await expect(work.locator('figure, dialog, img:not(.project-brand img)')).toHaveCount(0)
  await expectImageLoaded(work.locator('[data-project="siemens"] img'))
  await expectImageLoaded(work.locator('[data-project="commutewatch"] img'))
  await expectImageLoaded(work.locator('[data-project="loods5"] img'))
  await expect(work.locator('.project-highlights a')).toHaveCount(15)
  await work.screenshot({
    path: `.artifacts/selected-projects-${testInfo.project.name}.png`,
    style: '.site-header, .skip-link { visibility: hidden; }',
  })
  for (const path of projectPaths) {
    const card = work.locator(`[data-project="${path.slice(1)}"]`)
    const hrefs = await card.locator('.project-highlights a').evaluateAll((anchors) =>
      anchors.map((a) => a.getAttribute('href')!),
    )
    expect(hrefs).toHaveLength(3)
    await card.locator('.project-brand').click()
    await expect(page).toHaveURL(path)
    for (const href of hrefs) {
      expect(href.startsWith(path + '#')).toBe(true)
      await expect(page.locator(href.slice(path.length))).toBeVisible()
    }
    await page.goto('/#work')
    await page.getByRole('button', { name: 'Bekijk alle projecten' }).click()
  }
  await work.getByRole('link', { name: 'AI Engineering', exact: true }).click()
  await work.getByRole('link', { name: /68,8% minder verwerkingstijd/ }).click()
  await expect(page).toHaveURL('/siemens?focus=ai#results')
  await expect(page.locator('#results')).toBeFocused()
})

test('detail pages support inline photo navigation and an accessible gallery', async ({
  page,
}, testInfo) => {
  await page.goto('/siemens')
  const cover = page.getByRole('figure', { name: 'Projectbeelden van Offertes automatiseren met AI' })
  const siemensImage = cover.getByRole('img')
  await expectImageLoaded(siemensImage)
  await expect(siemensImage).toHaveAttribute('alt', /validatiestatussen/)
  await expect(cover.locator('figcaption')).toHaveCount(0)
  await expect(cover.getByRole('button')).toHaveCount(3)
  const previousSiemensImage = cover.getByRole('button', {
    name: 'Vorige afbeelding van Offertes automatiseren met AI',
  })
  await expect(previousSiemensImage).toBeVisible()
  await expect(previousSiemensImage).toBeEnabled()
  await previousSiemensImage.click()
  await expect(siemensImage).toHaveAttribute('alt', /totaalprijs/)
  await expectImageLoaded(siemensImage)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await cover.getByRole('button', { name: 'Volgende afbeelding van Offertes automatiseren met AI' }).click()
  await expect(siemensImage).toHaveAttribute('alt', /validatiestatussen/)

  const opener = cover.getByRole('button', { name: 'Open fotogalerij van Offertes automatiseren met AI' })
  await opener.focus()
  await page.keyboard.press('Enter')
  const imageDialog = page.getByRole('dialog', { name: 'Projectbeelden van Offertes automatiseren met AI' })
  await expect(imageDialog).toBeVisible()
  await expect(imageDialog.getByRole('img')).toHaveAttribute('alt', /validatiestatussen/)
  await expect(
    imageDialog.getByRole('button', { name: 'Vorige afbeelding van Offertes automatiseren met AI' }),
  ).toBeEnabled()
  await imageDialog.getByRole('button', { name: 'Afbeelding sluiten' }).focus()
  await page.keyboard.press('Tab')
  await expect(
    imageDialog.getByRole('button', { name: 'Vorige afbeelding van Offertes automatiseren met AI' }),
  ).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(
    imageDialog.getByRole('button', { name: 'Volgende afbeelding van Offertes automatiseren met AI' }),
  ).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(imageDialog.getByRole('img')).toHaveAttribute('alt', /totaalprijs/)
  await expectImageLoaded(imageDialog.getByRole('img'))
  await expect(
    imageDialog.getByRole('button', { name: 'Volgende afbeelding van Offertes automatiseren met AI' }),
  ).toBeEnabled()
  await page.keyboard.press('ArrowRight')
  await expect(imageDialog.getByRole('img')).toHaveAttribute('alt', /validatiestatussen/)
  await page.keyboard.press('ArrowLeft')
  await expect(imageDialog.getByRole('img')).toHaveAttribute('alt', /totaalprijs/)

  await page.addScriptTag({ content: axe.source })
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    })
    return result.violations.map((violation) => violation.id)
  })
  expect(violations).toEqual([])
  await imageDialog.screenshot({ path: `.artifacts/project-dialog-${testInfo.project.name}.png` })
  await page.keyboard.press('Escape')
  await expect(imageDialog).toBeHidden()
  await expect(opener).toBeFocused()
  await expect(siemensImage).toHaveAttribute('alt', /totaalprijs/)
  await opener.click()
  await expect(imageDialog.getByRole('img')).toHaveAttribute('alt', /totaalprijs/)
  await page.mouse.click(2, 2)
  await expect(imageDialog).toBeHidden()
  await previousSiemensImage.click()

  await page.goto('/idcp')
  const idcpTitle = 'AI-Powered CRM Analytics & Recommendation System'
  const idcp = page.getByRole('figure', { name: `Projectbeelden van ${idcpTitle}`, exact: true })
  const idcpImage = idcp.getByRole('img')
  await expectImageLoaded(idcpImage)
  await expect(idcpImage).toHaveAttribute('alt', /IDCP-dashboard/)
  await expect(idcp.locator('figcaption')).toHaveCount(0)
  await expect(idcp.getByRole('button')).toHaveCount(3)
  await idcp.getByRole('button', { name: `Volgende afbeelding van ${idcpTitle}` }).click()
  await expect(idcpImage).toHaveAttribute('alt', /IDCP-chatbot/)
  const idcpOpener = idcp.getByRole('button', { name: `Open fotogalerij van ${idcpTitle}` })
  await idcpOpener.click()
  const chatbotDialog = page.getByRole('dialog', {
    name: `Projectbeelden van ${idcpTitle}`,
    exact: true,
  })
  await expect(chatbotDialog).toBeVisible()
  await expect(chatbotDialog.getByRole('img')).toHaveAttribute('alt', /IDCP-chatbot/)
  await expectImageLoaded(chatbotDialog.getByRole('img'))
  await chatbotDialog.getByRole('button', { name: `Vorige afbeelding van ${idcpTitle}` }).click()
  await expect(chatbotDialog.getByRole('img')).toHaveAttribute('alt', /IDCP-dashboard/)
  await page.keyboard.press('ArrowRight')
  await expect(chatbotDialog.getByRole('img')).toHaveAttribute('alt', /IDCP-chatbot/)
  await chatbotDialog.getByRole('button', { name: 'Afbeelding sluiten' }).click()
  await expect(chatbotDialog).toBeHidden()
  await expect(idcpOpener).toBeFocused()
  await expect(idcpImage).toHaveAttribute('alt', /IDCP-chatbot/)
  await idcp.getByRole('button', { name: `Vorige afbeelding van ${idcpTitle}` }).click()
  await expect(idcpImage).toHaveAttribute('alt', /IDCP-dashboard/)

  await page.goto('/loods5')
  const loods5 = page.getByRole('figure', { name: 'Projectbeelden van Loods 5-webshop', exact: true })
  const loods5Image = loods5.getByRole('img')
  await expectImageLoaded(loods5Image)
  const initialLoods5Bounds = await loods5.boundingBox()
  await loods5.getByRole('button', { name: 'Volgende afbeelding van Loods 5-webshop' }).click()
  await expect(loods5Image).toHaveAttribute('alt', /Productoverzicht/)
  await expectImageLoaded(loods5Image)
  const updatedLoods5Bounds = await loods5.boundingBox()
  expect(updatedLoods5Bounds!.height).toBeCloseTo(initialLoods5Bounds!.height, 0)
  await page.keyboard.press('ArrowLeft')
  await expect(loods5Image).toHaveAttribute('alt', /Color House/)
})

test('project detail pages show navigable photo galleries', async ({ page }, testInfo) => {
  const galleries = [
    {
      slug: 'commutewatch',
      title: 'CommuteWatch',
      firstImage: /CommuteWatch-dashboard/,
      nextImage: /Reisplanner/,
      lastImage: /Routeanalyse/,
      imageCount: 4,
    },
    {
      slug: 'folio',
      title: 'Folio',
      firstImage: /Folio-startscherm/,
      nextImage: /Folio-agentbibliotheek/,
      lastImage: /Folio-documentvergelijking/,
      imageCount: 4,
    },
    {
      slug: 'siemens',
      title: 'Offertes automatiseren met AI',
      firstImage: /validatiestatussen/,
      nextImage: /totaalprijs/,
    },
    {
      slug: 'idcp',
      title: 'AI-Powered CRM Analytics & Recommendation System',
      firstImage: /IDCP-dashboard/,
      nextImage: /IDCP-chatbot/,
    },
    {
      slug: 'loods5',
      title: 'Loods 5-webshop',
      firstImage: /Color House/,
      nextImage: /Productoverzicht/,
      lastImage: /Productdetailpagina/,
      imageCount: 3,
    },
  ]

  for (const { slug, title, firstImage, nextImage, lastImage = nextImage, imageCount = 2 } of galleries) {
    await page.goto(`/${slug}`)
    const gallery = page.getByRole('figure', { name: `Projectbeelden van ${title}`, exact: true })
    const previewImage = gallery.getByRole('img')
    await expectImageLoaded(previewImage)
    await expect(previewImage).toHaveAttribute('alt', firstImage)
    await gallery.screenshot({ path: `.artifacts/gallery-${slug}-${testInfo.project.name}.png` })
    const previousImage = gallery.getByRole('button', { name: `Vorige afbeelding van ${title}` })
    const nextImageButton = gallery.getByRole('button', { name: `Volgende afbeelding van ${title}` })
    await expect(previousImage).toBeVisible()
    await expect(previousImage).toBeEnabled()
    await expect(nextImageButton).toBeVisible()
    const initialBounds = await gallery.boundingBox()
    await previousImage.click()
    await expect(previewImage).toHaveAttribute('alt', lastImage)
    await expectImageLoaded(previewImage)
    await expect(nextImageButton).toBeEnabled()
    await expect(gallery.getByRole('status')).toContainText(`Afbeelding ${imageCount} van ${imageCount}`)
    await nextImageButton.click()
    await expect(previewImage).toHaveAttribute('alt', firstImage)
    await previousImage.click()
    await expect(previewImage).toHaveAttribute('alt', lastImage)
    const updatedBounds = await gallery.boundingBox()
    expect(updatedBounds!.height).toBeCloseTo(initialBounds!.height, 0)
    const opener = gallery.getByRole('button', { name: `Open fotogalerij van ${title}` })
    await opener.click()
    const dialog = page.getByRole('dialog', { name: `Projectbeelden van ${title}`, exact: true })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('img')).toHaveAttribute('alt', lastImage)
    await expectImageLoaded(dialog.getByRole('img'))
    await page.keyboard.press('ArrowRight')
    await expect(dialog.getByRole('img')).toHaveAttribute('alt', firstImage)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(opener).toBeFocused()
    await expect(previewImage).toHaveAttribute('alt', firstImage)
    await page.keyboard.press('ArrowRight')
    await expect(previewImage).toHaveAttribute('alt', nextImage)
    await previousImage.click()
    await expect(previewImage).toHaveAttribute('alt', firstImage)
  }

})

test('project case studies offer numbered navigation and shareable section links', async ({
  page,
}, testInfo) => {
  const cases = [
    { slug: 'commutewatch', focus: 'software' },
    { slug: 'idcp', focus: 'ai' },
    { slug: 'loods5', focus: 'software' },
    { slug: 'folio', focus: 'ai' },
  ]

  for (const { slug, focus } of cases) {
    const route = `/${slug}?focus=${focus}`
    await page.goto(route)
    const contents = page.getByRole('navigation', { name: 'Inhoud van de casestudy' })
    await expect(contents).toBeVisible()
    await contents.getByRole('link', { name: /02\s*Mijn bijdrage/ }).click()
    await expect(page).toHaveURL(`${route}#role`)
    await expect(page.locator('#role')).toBeFocused()
    await expect(
      page.locator('#role').getByRole('heading', { name: 'Mijn werk aan het project.' }),
    ).toBeVisible()
    await page.reload()
    await expect(page.locator('#role')).toBeFocused()
    await contents.getByRole('link', { name: /Tech stack/ }).click()
    await expect(page).toHaveURL(`${route}#stack`)
    await expect(page.locator('#stack')).toBeFocused()
    await expect(page.locator('#stack').getByRole('heading', { name: 'Gebouwd met.' })).toBeVisible()
    if (slug === 'idcp') {
      await contents.getByRole('link', { name: /Machine Learning/ }).click()
      await expect(page).toHaveURL(`${route}#recommendations`)
      const recommendations = page.locator('#recommendations')
      await expect(recommendations).toBeFocused()
      await expect(recommendations.getByRole('heading', { level: 3 })).toHaveText([
        '01 / Content-Based Filtering',
        '02 / Collaborative Filtering',
        '03 / Hybrid Recommendation System',
      ])
      await expect(recommendations.getByRole('figure')).toContainText('α = 0,7')
      await expect(recommendations).toContainText('niet rechtstreeks geïntegreerd')
      await contents.getByRole('link', { name: /Architectuur/ }).click()
      await expect(page).toHaveURL(`${route}#workflow`)
      const architecture = page.locator('#workflow').getByRole('figure')
      await expect(architecture.getByRole('heading', { name: 'Interactieve webapplicatie' })).toBeVisible()
      await expect(architecture.getByRole('heading', { name: 'Afzonderlijke Python-analyse' })).toBeVisible()
      await expect(architecture.getByRole('listitem')).toHaveCount(6)
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.screenshot({
      path: `.artifacts/case-${slug}-${testInfo.project.name}.png`,
      fullPage: true,
    })
  }
})

test('CommuteWatch links to planning, alerts and route statistics', async ({ page }) => {
  for (const [section, title] of [
    ['planner', 'Reisplanner en weekschema'],
    ['monitoring', 'Persoonlijke meldingen'],
    ['analytics', 'Betrouwbaarheid per traject'],
  ]) {
    await page.goto('/?focus=software#work')
    const card = page.locator('[data-project="commutewatch"]')
    await card.getByRole('link', { name: new RegExp(title) }).click()
    await expect(page).toHaveURL(`/commutewatch?focus=software#${section}`)
    await expect(page.locator(`#${section}`)).toBeFocused()
  }
  await expect(page.locator('#analytics')).toContainText('12.038 rechtstreekse ritten')
})


test('skills follow projects and pair examples with local technology icons', async ({ page }) => {
  await page.goto('/#skills')
  const skills = page.locator('#work + #skills')
  await expect(skills.getByRole('heading', { name: 'Expertise' })).toBeInViewport()
  await expect(skills.locator('[data-area="ai"]')).toContainText('Folio')
  await expect(skills.locator('[data-area="software"]')).toContainText('IDCP')
  await expect(skills.locator('[data-area="ai"] .skill-tools li')).toHaveText([
    'Python', 'OpenAI', 'Gemini', 'Claude',
    'Copilot Studio', 'LangChain', 'pandas', 'scikit-learn',
  ])
  await expect(skills.locator('[data-area="software"] .skill-tools li')).toHaveText([
    'Java', 'Spring Boot', 'JavaScript', 'TypeScript',
    'Node.js', 'React', 'HTML', 'CSS',
    'PostgreSQL', 'MySQL', 'Docker', 'Git',
  ])
  const icons = skills.locator('.skill-tools img')
  await expect(icons).toHaveCount(20)
  for (const icon of await icons.all()) await expectImageLoaded(icon)
})

test('Folio is discoverable through the overview and relevant filters with an honest case study', async ({
  page,
}, testInfo) => {
  const title = 'Folio'
  await page.goto('/#work')
  const work = page.locator('#work')
  const card = work.locator('[data-project="folio"]')
  await expect(card).toBeVisible()
  await expect(card.getByText('RAG', { exact: true })).toBeVisible()
  await expect(card.getByText('AI-agents', { exact: true })).toBeVisible()
  await expect(card.getByText(/Tool calling/)).toBeVisible()
  await expect(card.locator('.project-description')).toContainText('fictieve bedrijfsgegevens')

  const filters = work.getByRole('navigation', { name: 'Filter projecten op vakgebied' })
  for (const area of ['AI Engineering', 'Software Engineering']) {
    await filters.getByRole('link', { name: area, exact: true }).click()
    await expect(card).toBeVisible()
  }
  await card.getByRole('link', { name: `Bekijk project: ${title}` }).click()
  await expect(page).toHaveURL('/folio?focus=software')
  await expect(page).toHaveTitle('Folio - Agentic AI & Document Intelligence Platform - Kaan Bas')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(`${title}.`)
  const gallery = page.getByRole('figure', { name: `Projectbeelden van ${title}`, exact: true })
  const previewImage = gallery.getByRole('img')
  await expectImageLoaded(previewImage)
  await expect(previewImage).toHaveAttribute('alt', /Folio-startscherm/)
  const workflow = page.getByRole('figure', { name: 'Gegevensstroom van het project' })
  await expect(workflow.getByRole('heading')).toHaveText([
    'PDF-upload',
    'Tekst per pagina',
    'Chunking',
    'Lokale embeddings',
    'FAISS vector search',
    'Hybride contextselectie',
    'LLM-antwoord',
    'Antwoord met bronnen',
  ])
  await page
    .getByRole('navigation', { name: 'Inhoud van de casestudy' })
    .getByRole('link', { name: /Agents & tools/ })
    .click()
  await expect(page).toHaveURL('/folio?focus=software#agents')
  await expect(page.locator('#agents')).toBeFocused()
  await expect(page.locator('.project-agent-grid h3')).toHaveText([
    'Documentvergelijking',
    'Retourbeoordeling',
    'Factuurverwerking',
    'Klantenservice',
  ])
  const agentWorkflow = page.getByRole('figure', { name: 'Tool-calling-loop van de agents' })
  await expect(agentWorkflow).toContainText('geen multi-agentorkestratie')
  await expect(agentWorkflow).toContainText('voeren geen betalingen uit')
  await page.reload()
  await expect(page.locator('#agents')).toBeFocused()
  const stack = page.getByRole('region', { name: 'Gebouwd met.' })
  await expect(stack.getByText('intfloat/multilingual-e5-small', { exact: true })).toBeVisible()
  await expect(stack.getByText('FastAPI', { exact: true })).toBeVisible()
  const testing = page.getByRole('region', { name: 'Hoe ik de applicatie test.' })
  await expect(testing).toContainText('28 oktober 2026')
  await expect(testing).toContainText('284 backendtests en 83 frontendtests')
  await expect(testing).toContainText('geen live LLM-requests uitgevoerd')
  await expect(page.locator('.project-case-page .case-content a[href^="http"]')).toHaveCount(0)
  await page.screenshot({ path: `.artifacts/folio-${testInfo.project.name}.png`, fullPage: true })
  await page.getByRole('link', { name: 'Terug naar projecten' }).click()
  await expect(page).toHaveURL('/?focus=software#work')
  await expect(card).toBeVisible()
})

test('recruiters can choose a discipline, reload it and reset the view', async ({
  page,
  isMobile,
}, testInfo) => {
  await page.goto('/')
  const initialProjectCard = page.locator('#work .selected-projects .project-card').first()
  await expect(initialProjectCard).toBeVisible()
  const initialProjectCardBounds = await initialProjectCard.boundingBox()
  expect(initialProjectCardBounds).not.toBeNull()
  const normalProjectCardWidth = initialProjectCardBounds!.width
  await expect(page.locator('#work .selected-projects .project-card')).toHaveCount(3)
  await expect(page.locator('#work .selected-projects .project-card h3')).toHaveText([
    'Offertes automatiseren met AI',
    'Je vaste treinreis volgen',
    'Documenten doorzoeken met AI',
  ])
  await expect(page.getByRole('heading', { name: 'CRM-analyse en aanbevelingen' })).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Loods 5-webshop' })).toHaveCount(0)
  const expandProjects = page.locator('#work .projects-toggle')
  await expandProjects.click()
  await expect(expandProjects).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#work .selected-projects .project-card h3')).toHaveText([
    'Offertes automatiseren met AI',
    'Je vaste treinreis volgen',
    'Documenten doorzoeken met AI',
    'Loods 5-webshop',
    'CRM-analyse en aanbevelingen',
  ])
  await page.getByRole('button', { name: 'Toon minder projecten' }).click()
  const work = page.locator('#work')
  const skills = page.locator('#skills')
  const projectFilters = page.getByRole('navigation', { name: 'Filter projecten op vakgebied' })
  await expect(projectFilters.getByRole('link')).toHaveText(['Alles', 'Software Engineering', 'AI Engineering'])
  await expect(skills.getByRole('heading', { level: 3 })).toHaveCount(2)
  await expect(skills.locator('[data-area="ai"]')).toContainText('AI-agents')
  await projectFilters.getByRole('link', { name: 'Software Engineering', exact: true }).click()
  await page.reload()
  await expect(projectFilters.getByRole('link', { name: 'Software Engineering', exact: true })).toHaveAttribute('aria-current', 'true')
  await expect(skills).toContainText('SQL')
  await expect(skills).toContainText('Docker')
  await expect(skills.getByRole('heading', { level: 3 })).toHaveCount(2)

  await projectFilters.getByRole('link', { name: 'Software Engineering', exact: true }).click()
  await expect(work.getByRole('heading', { name: 'Projecten', exact: true })).toBeVisible()
  await expect(work.getByText(/Software Developer .*Stage/)).toHaveCount(0)
  await expect(work.locator('[data-project="commutewatch"]')).toBeVisible()
  await expect(work.getByRole('heading', { name: 'Loods 5-webshop' })).toBeVisible()
  await expect(work.getByText(/Als onderdeel van het team bij Endeavour/)).toBeVisible()
  const softwareProjectCard = work.locator('.selected-projects .project-card').filter({
    has: page.getByRole('heading', { name: 'Loods 5-webshop', exact: true }),
  })
  const softwareProjectCardBounds = await softwareProjectCard.boundingBox()
  expect(softwareProjectCardBounds).not.toBeNull()
  expect(softwareProjectCardBounds!.width).toBeCloseTo(normalProjectCardWidth, 0)
  await work.screenshot({ path: `.artifacts/focus-software-${testInfo.project.name}.png` })
  await expect(work.locator('.project-media')).toHaveCount(0)
  await work.getByRole('link', { name: 'Bekijk project: Loods 5-webshop' }).click()
  await expect(page).toHaveURL(/loods5\?focus=software$/)
  await expect(page.getByRole('heading', { name: /^Loods 5-webshop/ })).toBeVisible()
  await expect(page.locator('.case-eyebrow')).toContainText('Stageproject')
  await expect(page.getByRole('heading', { name: 'Mijn werk aan het project.' })).toBeVisible()
  await page.getByRole('link', { name: 'Terug naar projecten' }).click()
  await expect(page).toHaveURL(/\?focus=software#work$/)
  await expect(
    skills.getByRole('heading', { name: 'Software Engineering', exact: true }),
  ).toBeVisible()
  await page.goto('/?focus=software#experience')
  await expect(
    page.locator('#experience').getByRole('heading', { name: 'Endeavour' }),
  ).toBeVisible()

  await projectFilters.getByRole('link', { name: 'AI Engineering', exact: true }).click()
  await expect(work.getByRole('link', { name: 'Bekijk de casestudy' })).toBeVisible()
  await expect(work.locator('[data-project="commutewatch"]')).toHaveCount(0)
  const aiProjectCard = work.locator('.selected-projects .project-card').filter({
    has: page.getByRole('heading', { name: 'CRM-analyse en aanbevelingen', exact: true }),
  })
  const aiProjectCardBounds = await aiProjectCard.boundingBox()
  expect(aiProjectCardBounds).not.toBeNull()
  expect(aiProjectCardBounds!.width).toBeCloseTo(normalProjectCardWidth, 0)
  await expect(
    work.getByRole('heading', { name: 'CRM-analyse en aanbevelingen' }),
  ).toBeVisible()
  await work.getByRole('link', { name: 'Bekijk de casestudy' }).click()
  await expect(page).toHaveURL(/siemens\?focus=ai$/)
  await page.getByRole('link', { name: '03 De workflow' }).click()
  await expect(page).toHaveURL(/\?focus=ai#architecture$/)
  await page.getByRole('link', { name: 'Terug naar projecten' }).click()
  await expect(page).toHaveURL(/\?focus=ai#work$/)
  if (isMobile) await page.getByRole('button', { name: 'Navigatie openen' }).click()
  await page
    .getByRole('navigation', { name: 'Hoofdnavigatie' })
    .getByRole('link', { name: 'Expertise' })
    .click()
  await expect(page).toHaveURL(/\?focus=ai#skills$/)
  await expect(skills.getByRole('heading', { name: 'AI Engineering', exact: true })).toBeVisible()

  const areas = ['Software Engineering', 'AI Engineering']
  await expect(skills.getByRole('navigation')).toHaveCount(0)
  await expect(skills.getByRole('heading', { level: 3 })).toHaveText(areas)
  await expect(page.locator('#about h3')).toHaveCount(0)
  await expect(page.locator('#about')).toContainText('Data Driven Business')
  await projectFilters.getByRole('link', { name: 'Alles', exact: true }).click()
  await expect(page).toHaveURL('/#work')
})

test('all portfolio pages have no WCAG A/AA violations', async ({ page }) => {
  const issues = []
  for (const route of ['/', '/projects', ...focusPaths, ...projectPaths]) {
    await page.goto(route)
    await page.addScriptTag({ content: axe.source })
    const violations = await page.evaluate(async () => {
      const result = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      })
      return result.violations.map((violation) => ({
        id: violation.id,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          summary: node.failureSummary,
        })),
      }))
    })
    if (violations.length) issues.push({ route, violations })
  }
  expect(issues).toEqual([])
})

test('GitHub Pages has static route entries with matching metadata and root assets', async () => {
  const homeHtml = await readFile('dist/index.html', 'utf8')
  expect(homeHtml).toContain('<title>Kaan Bas</title>')
  expect(homeHtml).toMatch(/src="\/assets\//)
  expect(homeHtml).toContain('href="/favicon.svg"')
  expect(homeHtml).toContain('rel="canonical" href="https://kaan-bas.nl/"')
  expect(homeHtml).toContain('content="https://kaan-bas.nl/og-image.png"')
  for (const route of ['/projects', ...projectPaths]) {
    const html = await readFile(`dist${route}/index.html`, 'utf8')
    expect(html).toContain(`rel="canonical" href="https://kaan-bas.nl${route}"`)
    expect(html).toContain(`property="og:url" content="https://kaan-bas.nl${route}"`)
    expect(html).toContain('property="og:locale" content="nl_NL"')
    expect(html).toMatch(/src="\/assets\//)
  }
  const sitemap = await readFile('dist/sitemap.xml', 'utf8')
  expect(sitemap).toContain('<loc>https://kaan-bas.nl/siemens</loc>')
  expect(sitemap).toContain('<loc>https://kaan-bas.nl/projects</loc>')
  expect(sitemap).not.toContain('/#/')
})
