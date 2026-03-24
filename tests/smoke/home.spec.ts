import { test, expect } from '@playwright/test'

test('Verify home page loads successfully', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/AskOmDch/i)
})
