import { Page, Locator } from '@playwright/test';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly logoutHeading: Locator;
    private readonly continueBtn: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.logoutHeading = page.locator('h1:has-text("Account Logout")');
        this.continueBtn = page.locator('a:has-text("Continue")');
    }

    /**
     * Verifies the logout page is displayed
     * @returns Promise<boolean> - true if the logout page exists
     */
    async isLogoutPageExists(): Promise<boolean> {
        try {
            return await this.logoutHeading.isVisible();
        } catch (error) {
            console.log(`Error checking logout page: ${error}`);
            return false;
        }
    }

    /**
     * Clicks the Continue button to return to homepage
     */
    async clickContinue(): Promise<void> {
        await this.continueBtn.click();
    }
}