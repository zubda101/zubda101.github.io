import type { Page } from '@playwright/test'

/** Answers the activity on the current lesson step, if there is one (guess first, what would you do, sort, myth or
 *  fact), by taking the first option each time, so Continue can move on. A lesson reads as one page, so the current
 *  step's activity is the last one on it. */
export async function answerActivity(page: Page) {
  // Wait for the step to be drawn (briefly: after the last step there is no lesson any more)
  await page.getByRole('progressbar', { name: 'Lesson progress' }).waitFor({ timeout: 3000 }).catch(() => {})
  const activity = page.locator('section[aria-label="Guess first"], section[aria-label="What would you do?"], section[aria-label="Sort it"], section[aria-label="Myth or fact?"]')
  if (!(await activity.count())) return
  const current = activity.last()
  const label = await current.getAttribute('aria-label')
  if (label === 'Sort it') {
    for (let i = 0; i < 12; i++) {
      const buttons = current.locator('li button')
      if (!(await buttons.count())) break
      await buttons.first().click()
    }
  } else {
    const first = current.locator('[role="group"] button').first()
    if (await first.isEnabled()) await first.click()
  }
  // A focused option handles its own Enter (a choice stays tappable), so let Enter go back to the lesson
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
}

/** The button that moves a lesson on: "Continue reading" on a page of text, "Continue" or "Finish" after a question. */
export const readOn = (page: Page) => page.getByRole('button', { name: 'Continue reading', exact: true })

const LABELS = {
  en: { on: /^(Continue reading|Continue|Finish)$/, check: 'Check answer', again: 'Try again' },
  ar: { on: /^(تابع القراءة|متابعة|إنهاء)$/, check: 'تحقّق من الإجابة', again: 'حاول مرة أخرى' },
}

/** One move through a lesson read as one page: answer the current step's activity (English) or question (its first
 *  option, a second try when that was wrong), else read on. */
export async function readStep(page: Page, lang: 'en' | 'ar' = 'en') {
  const l = LABELS[lang]
  if (lang === 'en') await answerActivity(page)
  const check = page.getByRole('button', { name: l.check })
  if (await check.isVisible()) {
    await page.locator('[aria-current="step"]').getByRole('radio').first().click()
    await check.click()
    return
  }
  const again = page.getByRole('button', { name: l.again, exact: true })
  if (await again.isVisible()) return again.click()
  await page.getByRole('button', { name: l.on }).click()
}
