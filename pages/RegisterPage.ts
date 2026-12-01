import { Page, Locator } from '@playwright/test';

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly firstNameTxt: Locator;
    private readonly lastNameTxt: Locator;
    private readonly emailTxt: Locator;
    private readonly telephoneTxt: Locator;
    private readonly passwordTxt: Locator;
    private readonly passwordConfirmTxt: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueBtn: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
            this.firstNameTxt = page.locator('input#input-firstname');
            this.lastNameTxt = page.locator('input#input-lastname');
            this.emailTxt = page.locator('input#input-email');
            this.telephoneTxt = page.locator('input#input-telephone');
            this.passwordTxt = page.locator('input#input-password');
            this.passwordConfirmTxt = page.locator('input#input-confirm');
            this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
        this.continueBtn = page.getByRole('button', { name: 'Continue', exact: true });
    }

    /**
     * Fills the registration form
     * @param firstName - Customer first name
     * @param lastName - Customer last name
     * @param email - Customer email
     * @param password - Customer password
     */
    async fillRegistrationForm(
        firstName: string,
        lastName: string,
        email: string,
        password: string,
        telephone?: string,
        passwordConfirmation?: string,
    ): Promise<void> {
        await this.firstNameTxt.fill(firstName);
        await this.lastNameTxt.fill(lastName);
        await this.emailTxt.fill(email);
        if (telephone && await this.telephoneTxt.count()) {
            await this.telephoneTxt.fill(telephone);
        }
        await this.passwordTxt.fill(password);
        if (passwordConfirmation && await this.passwordConfirmTxt.count()) {
            await this.passwordConfirmTxt.fill(passwordConfirmation);
        }
    }

    /**
     * Checks the Privacy Policy checkbox
     */
    async acceptPrivacyPolicy(): Promise<void> {
            await this.privacyPolicyCheckbox.check();
    }

    /**
     * Completes the full registration flow
     * @param firstName - Customer first name
     * @param lastName - Customer last name
     * @param email - Customer email
     * @param password - Customer password
     */
    async completeRegistration(
        firstName: string,
        lastName: string,
        email: string,
        password: string,
        telephone?: string,
        passwordConfirmation?: string,
    ): Promise<void> {
        await this.fillRegistrationForm(
            firstName,
            lastName,
            email,
            password,
            telephone || '1234567890',
            passwordConfirmation || password,
        );
        await this.acceptPrivacyPolicy();
        await this.continueBtn.click();
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Verifies the register page is displayed
     * @returns Promise<boolean> - true if the page exists
     */
    async isRegisterPageExists(): Promise<boolean> {
        try {
            const heading = this.page.locator('h1:has-text("Register Account")');
            return await heading.isVisible();
        } catch (error) {
            console.log(`Error checking register page: ${error}`);
            return false;
        }
    }
}