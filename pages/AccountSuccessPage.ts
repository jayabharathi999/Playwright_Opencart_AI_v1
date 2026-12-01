import { Page, Locator } from '@playwright/test';

export class AccountSuccessPage {
    private readonly page: Page;

    // Locators
    private readonly successHeading: Locator;
    private readonly continueBtn: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.successHeading = page.locator('h1:has-text("Your Account Has Been Created!")');
        this.continueBtn = page.locator('a:has-text("Continue")');
    }

    /**
     * Verifies the success page heading is displayed
     * @returns Promise<boolean> - true if success message is visible
     */
    async isSuccessMessageDisplayed(): Promise<boolean> {
        try {
            return await this.successHeading.isVisible();
        } catch (error) {
            console.log(`Error checking success message: ${error}`);
            return false;
        }
    }

    /**
     * Gets the success heading text
     * @returns Promise<string> - the success heading text
     */
    async getSuccessHeadingText(): Promise<string> {
        return await this.successHeading.textContent() || '';
    }

    /**
     * Clicks the Continue button to proceed to account page
     */
    async clickContinue(): Promise<void> {
        await this.continueBtn.click();
    }
}