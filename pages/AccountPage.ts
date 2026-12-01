import { Page, Locator } from '@playwright/test';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly myAccountHeading: Locator;
    private readonly myAccountLinks: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
            this.myAccountHeading = page.locator('h1');
        this.myAccountLinks = page.locator('h2:has-text("My Account")');
    }

    /**
     * Verifies the My Account page is displayed
     * @returns Promise<boolean> - true if the account page exists
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
                const currentUrl = this.page.url();
                if (currentUrl.includes('route=account/account')) {
                    return true;
                }
                await this.page.waitForURL('**/route=account/account**', { timeout: 3000 }).catch(() => {});
                return this.page.url().includes('route=account/account');
        } catch (error) {
            console.log(`Error checking My Account page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the page heading text
     * @returns Promise<string> - the heading text
     */
    async getAccountHeadingText(): Promise<string> {
        return await this.page.locator('h1').textContent() || '';
    }
}