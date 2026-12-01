import { Page, Locator } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly cartHeading: Locator;
    private readonly productNameCell: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.cartHeading = page.getByRole('heading', { name: /Shopping Cart/ });
        this.productNameCell = page.getByRole('row').filter({ hasText: 'MacBook' }).getByRole('link').last();
    }

    /**
     * Verifies the cart page is displayed
     * @returns Promise<boolean> - true if the cart page exists
     */
    async isCartPageExists(): Promise<boolean> {
        try {
            return await this.cartHeading.isVisible();
        } catch (error) {
            console.log(`Error checking cart page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product name in the cart
     * @returns Promise<string> - the product name text
     */
    async getProductName(): Promise<string> {
        await this.productNameCell.waitFor({ state: 'visible', timeout: 10_000 });
        return await this.productNameCell.textContent() || '';
    }

    /**
     * Gets the quantity value for the first product row
     * @returns Promise<string> - the quantity value
     */
    async getQuantity(): Promise<string> {
            return await this.page.getByRole('row').filter({ hasText: 'MacBook' }).getByRole('textbox').inputValue();
    }

    /**
         * Gets the unit price from the cart table
     * @returns Promise<string> - the unit price text
     */
    async getUnitPrice(): Promise<string> {
            const cell = this.page.getByRole('row').filter({ hasText: 'MacBook' }).locator('td').nth(4);
            return await cell.textContent() || '';
    }

    /**
         * Gets the cart total amount from the totals table (last row value column)
     * @returns Promise<string> - the grand total text
     */
    async getCartTotal(): Promise<string> {
            const totalRow = this.page.locator('table').last().getByText('Total:', { exact: true }).locator('..').locator('..');
            return await totalRow.locator('td').last().textContent() || '';
    }

    /**
     * Checks if the cart has any items
     * @returns Promise<boolean> - true if products exist in cart
     */
    async hasProducts(): Promise<boolean> {
        try {
            return await this.productNameCell.isVisible();
        } catch (error) {
            return false;
        }
    }

        /**
         * Navigates to the shopping cart page
         */
        async navigateToCart(): Promise<void> {
            const currentUrl = new URL(this.page.url());
            await this.page.goto(`${currentUrl.origin}/ui/index.php?route=checkout/cart&language=en-gb`);
        }
}