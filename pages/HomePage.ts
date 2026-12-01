import { Page, Locator } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly myAccountBtn: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly searchTxt: Locator;
    private readonly searchBtn: Locator;
    private readonly macBookLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // OpenCart renders My Account as a link in the top navigation.
        this.myAccountBtn = page.getByRole('link', { name: 'My Account', exact: true });
        this.registerLink = page.locator('#top a:has-text("Register")');
        this.loginLink = page.locator('#top a:has-text("Login")');
        this.logoutLink = page.locator('#top a:has-text("Logout")');
        this.searchTxt = page.getByPlaceholder('Search');
        this.searchBtn = page.locator('button:has-text("Search")');
        this.macBookLink = page.locator('a:has-text("MacBook")').first();
    }

    /**
     * Clicks the My Account dropdown button
     */
    async clickMyAccount(): Promise<void> {
        await this.myAccountBtn.click();
    }

    /**
     * Clicks the Register link from My Account dropdown
     */
    async clickRegister(): Promise<void> {
        await this.registerLink.click();
    }

    /**
     * Clicks the Login link from My Account dropdown
     */
    async clickLogin(): Promise<void> {
        await this.loginLink.click();
    }

    /**
     * Clicks the Logout link from My Account dropdown
     */
    async clickLogout(): Promise<void> {
        await this.logoutLink.click();
    }

    /**
     * Searches for a product
     * @param productName - Product to search for
     */
    async searchProduct(productName: string): Promise<void> {
        await this.searchTxt.fill(productName);
            await this.page.keyboard.press('Enter');
    }

    /**
     * Opens the MacBook product page from featured section
     */
    async openMacBook(): Promise<void> {
        await this.macBookLink.click();
    }

    /**
     * Navigates to the registration page
     */
    async navigateToRegisterPage(): Promise<void> {
        await this.navigateToRoute('account/register');
    }

    /**
     * Navigates to the login page
     */
    async navigateToLoginPage(): Promise<void> {
        await this.navigateToRoute('account/login');
    }

    /**
     * Navigates to the logout page
     */
    async navigateToLogoutPage(): Promise<void> {
        await this.navigateToRoute('account/logout');
    }

    private async navigateToRoute(route: string): Promise<void> {
        const currentUrl = new URL(this.page.url());
        const appPath = currentUrl.pathname.replace(/\/[^/]*$/, '/index.php');
        await this.page.goto(`${currentUrl.origin}${appPath}?route=${route}`);
    }

    /**
     * Verifies the homepage is displayed
     * @returns Promise<boolean> - true if the page exists
     */
    async isHomePageExists(): Promise<boolean> {
        try {
            return await this.searchTxt.isVisible();
        } catch (error) {
            console.log(`Error checking homepage: ${error}`);
            return false;
        }
    }
}