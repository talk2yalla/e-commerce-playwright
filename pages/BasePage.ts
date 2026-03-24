import { Page, Locator, expect } from '@playwright/test'

export class BasePage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async navigate(path: string = ''): Promise<void> {
    await this.page.goto(path)
  }
  async getPageTitle(): Promise<string> {
    return await this.page.title()
  }
  async getPageUrl(): Promise<string> {
    return this.page.url()
  }
}
