import { expect, test, type Page } from '@playwright/test'
import { readOn, readStep } from './activity'

// Lesson activities: guess first, sort, what would you do, myth or fact. Not scored. An Investing chapter reads as one
// page, and "Continue reading" waits for each activity the first time through.
const onboarded = (page: Page) =>
  page.addInitScript(() => {
    if (!localStorage.getItem('profile:v1')) localStorage.setItem('profile:v1', JSON.stringify({ onboarded: true }))
  })

test('guess first: Continue reading waits for the guess, which then shows how close it was', async ({ page }) => {
  await onboarded(page)
  await page.goto('course/investing/basics/learn/why')
  const guess = page.getByRole('region', { name: 'Guess first' })
  await expect(guess).toContainText('In 24 years')
  await expect(readOn(page)).toBeDisabled()
  // The text after the guess, which gives the answer away, waits for it too
  await expect(page.getByText('That silent loss is')).toHaveCount(0)
  await guess.getByRole('button', { name: 'About 750 worth' }).click()
  await expect(guess.getByRole('status')).toContainText('Close!')
  await expect(guess.getByRole('status')).toContainText('About 492 worth')
  await expect(guess.getByRole('button', { name: /About 500 worth/ })).toBeDisabled()
  await expect(readOn(page)).toBeEnabled()
  await readOn(page).click()
  await expect(page.getByText('That silent loss is')).toBeVisible()
})

test('sort: each item shows right or where it belongs, then the tally', async ({ page }) => {
  await onboarded(page)
  await page.goto('course/investing/basics/learn/why')
  await page.getByRole('region', { name: 'Guess first' }).getByRole('button').first().click()
  const sort = page.getByRole('region', { name: 'Sort it' })
  for (let i = 0; i < 4 && !(await sort.isVisible()); i++) await readOn(page).click()
  await expect(readOn(page)).toBeDisabled()
  // Everything into "Saving": two right, two wrong
  for (let i = 0; i < 4; i++) await sort.getByRole('button', { name: 'Saving' }).first().click()
  await expect(sort).toContainText('Belongs in: Investing')
  await expect(sort.getByRole('status')).toContainText('2 of 4 right')
  await expect(readOn(page)).toBeEnabled()
})

test('what would you do: each option shows where it leads, and another can be compared', async ({ page }) => {
  await onboarded(page)
  await page.goto('course/investing/basics/learn/risk-return')
  const choice = page.getByRole('region', { name: 'What would you do?' })
  await expect(readOn(page)).toBeDisabled()
  await choice.getByRole('button', { name: /Sell everything/ }).click()
  await expect(choice.getByRole('status')).toContainText('real loss')
  await choice.getByRole('button', { name: /Hold and wait/ }).click()
  await expect(choice.getByRole('status')).toContainText('no guarantee')
  await expect(readOn(page)).toBeEnabled()
})

test('myth or fact, in Arabic', async ({ page }) => {
  await onboarded(page)
  // A chapter already read never waits, so the page can be read straight down to the myth
  await page.addInitScript(() => {
    localStorage.setItem('lang', 'ar')
    localStorage.setItem('progress:v2', JSON.stringify({ bank: 1000, lessonsDone: ['investing/basics/why'] }))
  })
  await page.goto('course/investing/basics/learn/why')
  const myth = page.getByRole('region', { name: 'خرافة أم حقيقة؟' })
  for (let i = 0; i < 16 && !(await myth.isVisible()); i++) await readStep(page, 'ar')
  await myth.getByRole('button', { name: 'حقيقة' }).click()
  await expect(myth.getByRole('status')).toContainText('إنها خرافة')
})

test('a finished lesson never waits on its activities', async ({ page }) => {
  await onboarded(page)
  await page.addInitScript(() => localStorage.setItem('progress:v2', JSON.stringify({ bank: 1000, lessonsDone: ['investing/basics/why'] })))
  await page.goto('course/investing/basics/learn/why')
  await expect(readOn(page)).toBeEnabled()
})
