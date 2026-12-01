import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly emailTxt: Locator;
    private readonly passwordTxt: Locator;
    private readonly loginBtn: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
            this.emailTxt = page.getByRole('textbox', { name: 'E-Mail Address', exact: true });
            this.passwordTxt = page.getByPlaceholder('Password', { exact: true });
            this.loginBtn = page.getByRole('button', { name: 'Login', exact: true });
    }

    /**
     * Fills the login form
     * @param email - Customer email
     * @param password - Customer password
     */
    async fillLoginForm(email: string, password: string): Promise<void> {
        await this.emailTxt.fill(email);
        await this.passwordTxt.fill(password);
    }

    /**
     * Clicks the Login button
     */
    async clickLogin(): Promise<void> {
        await this.loginBtn.click();
    }

    /**
     * Completes the full login flow
     * @param email - Customer email
     * @param password - Customer password
     */
    async login(email: string, password: string): Promise<void> {
        await this.fillLoginForm(email, password);
        await this.clickLogin();
    }

    /**
     * Verifies the login page is displayed
     * @returns Promise<boolean> - true if the page exists
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            const heading = this.page.locator('h2:has-text("Returning Customer")');
            return await heading.isVisible();
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }
}