import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { readStep } from './activity'

// The laptop layout (≥1024px): the course sidebar beside a wider page, and no tab bar. Phones are covered by the rest of
// the suite, which runs at phone size.
test.use({ viewport: { width: 1440, height: 900 } })

const start = (page: Page, items: Record<string, string> = {}) =>
  page.addInitScript((items) => {
    if (!localStorage.getItem('profile:v1')) localStorage.setItem('profile:v1', JSON.stringify({ onboarded: true }))
    // The config presets 'lang' to 'en', so a 'lang' given here is set once per tab, not only when missing.
    for (const [k, v] of Object.entries(items))
      if (k === 'lang' ? !sessionStorage.getItem('e2e-lang') : !localStorage.getItem(k)) localStorage.setItem(k, v)
    if ('lang' in items) sessionStorage.setItem('e2e-lang', '1')
  }, items)

const outline = (page: Page) => page.getByRole('navigation', { name: 'Courses' })

test('Learn shows the sidebar, its outline marks finished lessons, and the tab bar is gone', async ({ page }) => {
  await start(page, { 'progress:v2': JSON.stringify({ bank: 1000, lessonsDone: ['investing/basics/why'] }) })
  await page.goto('course/investing')
  await expect(outline(page)).toBeVisible()
  // The tab bar's links now live in the sidebar
  await expect(page.getByRole('navigation', { name: 'Zubda' })).toHaveCount(1)
  await expect(page.getByRole('navigation', { name: 'Zubda' }).getByRole('link', { name: 'Me', exact: true })).toBeVisible()
  // The first chapter is done, the second is next and opens, the third is locked
  const unit = outline(page).getByRole('region', { name: /How investing works/ })
  await expect(unit.getByRole('link', { name: 'Why invest, and how money grows Completed' })).toBeVisible()
  await expect(unit.getByRole('link', { name: /Your first investment/ })).toHaveCount(0)
  await expect(unit.getByText('Your first investment')).toBeVisible()
  await unit.getByRole('link', { name: /Risk, return and getting ready/ }).click()
  await expect(page).toHaveURL(/basics\/learn\/risk-return$/)
  await expect(outline(page).getByRole('link', { name: /Risk, return and getting ready/ })).toHaveAttribute('aria-current', 'page')
  // The lesson's bottom bar lines up with the page, beside the sidebar, not under it
  const side = await page.locator('aside').filter({ has: page.getByRole('navigation') }).boundingBox()
  const next = await page.getByRole('button', { name: 'Continue reading', exact: true }).boundingBox()
  expect(next!.x).toBeGreaterThan(side!.x + side!.width)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

test('each course in the sidebar opens and closes; coming-soon courses are listed as Soon', async ({ page }) => {
  await start(page)
  await page.goto('course/investing')
  const row = outline(page).getByRole('button', { name: /Investing/ })
  // The active course starts open
  await expect(row).toHaveAttribute('aria-expanded', 'true')
  await expect(outline(page).getByRole('region', { name: /How investing works/ })).toBeVisible()
  await row.click()
  await expect(row).toHaveAttribute('aria-expanded', 'false')
  await expect(outline(page).getByRole('region', { name: /How investing works/ })).toHaveCount(0)
  await row.click()
  await expect(outline(page).getByRole('region', { name: /How investing works/ })).toBeVisible()
  // The course dropdown is gone from the sidebar; other courses show as "Soon"
  await expect(page.locator('aside').getByRole('button', { name: 'Switch course' })).toHaveCount(0)
  await expect(outline(page).getByText('Financial Management & Feasibility Study')).toBeVisible()
  await expect(outline(page).getByText('Soon').first()).toBeVisible()
})

test('in Arabic the sidebar sits on the right', async ({ page }) => {
  await start(page, { lang: 'ar' })
  await page.goto('course/investing')
  await expect(page.getByRole('navigation', { name: 'الدورات' })).toBeVisible()
  const side = await page.locator('aside').filter({ has: page.getByRole('navigation') }).boundingBox()
  expect(side!.x).toBeGreaterThan(1440 / 2)
})

test('Home lists the courses beside the sidebar; Welcome keeps its own column without the sidebar', async ({ page }) => {
  await start(page)
  await page.goto('./')
  await expect(page.getByRole('heading', { name: 'Courses', level: 1 })).toBeVisible()
  await expect(outline(page)).toBeVisible()
  await page.goto('welcome')
  await expect(page.locator('aside')).toHaveCount(0)
})

for (const theme of ['light', 'dark'] as const)
  test(`no serious accessibility violations with the sidebar (${theme})`, async ({ page }) => {
    await start(page, { 'theme:v1': theme })
    await page.goto('course/investing')
    await expect(outline(page)).toBeVisible()
    await page.waitForTimeout(300)
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(serious.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([])
  })

// Part 2: Learn, Me and the portfolio use the width
const box = async (locator: ReturnType<Page['locator']>) => (await locator.boundingBox())!

for (const lang of ['en', 'ar'] as const)
  test(`Learn is a dashboard: the Today card sits beside Up next (${lang})`, async ({ page }) => {
    await start(page, { lang })
    await page.goto('course/investing')
    const upNext = await box(page.getByRole('region', { name: lang === 'en' ? /Up next/ : /التالي/ }).first())
    const rail = page.getByRole('complementary', { name: lang === 'en' ? 'Your day' : 'يومك' })
    const today = await box(rail.getByRole('region').filter({ has: page.locator('#today-title') }))
    expect(Math.abs(today.y - upNext.y)).toBeLessThan(upNext.height) // the same row
    // Beside it: to its right in English, to its left in Arabic
    if (lang === 'en') expect(today.x).toBeGreaterThan(upNext.x + upNext.width)
    else expect(today.x + today.width).toBeLessThan(upNext.x)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  })

test('Me has two columns: This week beside the garden', async ({ page }) => {
  await start(page, { 'progress:v2': JSON.stringify({ bank: 1010, lessonsDone: ['investing/basics/why'] }) })
  await page.goto('me')
  const week = await box(page.getByText('This week', { exact: true }))
  const garden = await box(page.getByRole('heading', { name: 'Your garden' }))
  expect(garden.x).toBeGreaterThan(week.x + 100)
  expect(garden.y).toBeLessThan(week.y + 200)
})

test('the portfolio has two columns: what you own beside the chart', async ({ page }) => {
  await start(page, { 'progress:v2': JSON.stringify({ bank: 1000, lessonsDone: ['investing/basics/practice-first-buy'] }) })
  await page.goto('portfolio')
  await page.getByRole('button', { name: 'Buy Safe Savings' }).click()
  await page.getByRole('button', { name: '$100', exact: true }).click()
  await page.getByRole('button', { name: /^Buy .*100/ }).click()
  const money = await box(page.getByText('Your play money', { exact: true }))
  const own = await box(page.getByRole('heading', { name: 'What you own' }))
  expect(own.x).toBeGreaterThan(money.x + 300)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

for (const theme of ['light', 'dark'] as const)
  for (const route of ['me', 'portfolio'])
    test(`no serious accessibility violations on /${route} at laptop width (${theme})`, async ({ page }) => {
      await start(page, { 'theme:v1': theme, 'progress:v2': JSON.stringify({ bank: 1000, lessonsDone: ['investing/basics/practice-first-buy'] }) })
      await page.goto(route)
      await page.waitForTimeout(500)
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
      const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
      expect(serious.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([])
    })

// Part 3: a lesson reads as one page on a laptop
const current = (page: Page) => page.locator('section[aria-current="step"]')
const nextBtn = (page: Page) => page.getByRole('button', { name: 'Continue reading', exact: true })

/** Answer the activity on the current step, if any (first option; sort: everything in the first bucket). */
async function answerHere(page: Page) {
  const here = current(page)
  const sortItems = here.locator('section[aria-label="Sort it"] li button')
  if (await sortItems.count()) {
    for (let i = 0; i < 12 && (await sortItems.count()); i++) await sortItems.first().click()
    return
  }
  const option = here.locator('section[aria-label] [role="group"] button').first()
  if ((await option.count()) && (await option.isEnabled())) await option.click()
}

test('a lesson reads as one page: activities still wait, earlier steps stay, and scoring is the same as on a phone', async ({ page }) => {
  await start(page)
  await page.goto('course/investing/basics/learn/why')
  // The hook and its guess come first, and Continue reading waits for the guess
  await expect(current(page).getByRole('region', { name: 'Guess first' })).toBeVisible()
  await expect(nextBtn(page)).toBeDisabled()
  await answerHere(page)
  await nextBtn(page).click()
  // The page grew: the first step is still there, and more steps follow it
  await expect(page.locator('#step-0')).toBeAttached()
  expect(await page.locator('section[id^="step-"]').count()).toBeGreaterThan(1)
  await expect(page.getByRole('button', { name: 'Previous step' })).toHaveCount(0)
  // Read on to the first quick check
  for (let i = 0; i < 10 && !(await current(page).getByRole('radiogroup').count()); i++) {
    await answerHere(page)
    await nextBtn(page).click()
  }
  await expect(current(page).getByRole('heading', { name: /purchasing power/ })).toBeVisible()
  // A wrong first try, then the right one: it does not pay
  await current(page).getByRole('radio', { name: 'It grows by 1% a year' }).click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await page.getByRole('button', { name: 'Try again' }).click()
  await current(page).getByRole('radio', { name: 'It shrinks' }).click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  // The answered check stays above, read-only; the next one is right first time: it pays
  await expect(page.getByRole('radio', { name: 'It shrinks' })).toBeDisabled()
  await current(page).getByRole('radio', { name: 'An emergency fund you might need next month' }).click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  // The chapter reads on into its second part, to the end
  for (let i = 0; i < 40 && !(await page.getByRole('button', { name: 'Next lesson' }).isVisible()); i++) await readStep(page)
  await expect(page.getByRole('button', { name: 'Next lesson' })).toBeVisible()
  const saved = JSON.parse((await page.evaluate(() => localStorage.getItem('progress:v2')))!)
  expect(saved.lessonsDone).toContain('investing/basics/why')
  // Only right first tries pay, $10 each: the wrong first try above pays nothing
  const right = Object.values(saved.answers as Record<string, { correct: boolean }>).filter((a) => a.correct).length
  expect(saved.answers['invb-q001'].correct).toBe(false)
  expect(saved.bank).toBe(1000 + 10 * right)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

test('a half-read lesson resumes with its earlier steps on the page, and passes axe', async ({ page }) => {
  await start(page)
  await page.goto('course/investing/basics/learn/why')
  await expect(current(page).getByRole('region', { name: 'Guess first' })).toBeVisible()
  await answerHere(page)
  await nextBtn(page).click()
  await expect(page.locator('#step-1')).toBeAttached()
  const shown = await page.locator('section[id^="step-"]').count()
  await page.reload()
  await expect(page.locator('section[id^="step-"]')).toHaveCount(shown)
  await page.waitForTimeout(500) // the cards' entrance animation (a half-faded card fails contrast)
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
  expect(serious.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([])
})
