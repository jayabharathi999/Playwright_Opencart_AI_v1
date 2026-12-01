import { Page, Locator } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly productHeading: Locator;
    private readonly quantityTxt: Locator;
    private readonly addToCartBtn: Locator;
    private readonly productPrice: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.productHeading = page.getByRole('heading', { level: 1, name: 'MacBook' });
        this.quantityTxt = page.getByRole('textbox', { name: 'Qty', exact: true });
        this.addToCartBtn = page.getByRole('button', { name: 'Add to Cart', exact: true });
        this.productPrice = page.locator('h2:has-text("$")').first();
    }

    /**
     * Sets the product quantity
     * @param qty - Quantity to set
     */
    async setQuantity(qty: string): Promise<void> {
        await this.quantityTxt.fill(qty);
    }

    /**
     * Clicks the Add to Cart button
     */
    async clickAddToCart(): Promise<void> {
        await this.addToCartBtn.click();
    }

    /**
     * Gets the product name
     * @returns Promise<string> - the product heading text
     */
    async getProductName(): Promise<string> {
        return await this.productHeading.textContent() || '';
    }

    /**
     * Gets the product price text
     * @returns Promise<string> - the product price text
     */
    async getProductPrice(): Promise<string> {
        return await this.productPrice.textContent() || '';
    }

    /**
         * Waits for the success alert after adding product to cart
         */
        async waitForAddToCartAlert(): Promise<void> {
            await this.page.waitForSelector('.alert-success', { timeout: 5000 });
        }

        /**
     * Verifies the product page is displayed
     * @returns Promise<boolean> - true if the product page exists
     */
    async isProductPageExists(): Promise<boolean> {
        try {
            await this.page.waitForURL(/route=product\/product/, { timeout: 10_000 });
            return await this.productHeading.isVisible();
        } catch (error) {
            console.log(`Error checking product page: ${error}`);
            return false;
        }
    }
}