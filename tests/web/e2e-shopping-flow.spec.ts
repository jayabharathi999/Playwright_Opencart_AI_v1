/**
 * Test Case: End-to-End Shopping Flow
 *
 * Tags: @master @sanity @end-to-end @web
 *
 * Steps:
 * 1) Open the application
 * 2) Register a new customer using dynamically generated data
 * 3) Verify successful registration
 * 4) Log out
 * 5) Log in again using newly created credentials
 * 6) Verify successful authentication
 * 7) Search for a known product (MacBook)
 * 8) Open the product details page
 * 9) Add the product to the cart
 * 10) Open the shopping cart
 * 11) Verify the correct product
 * 12) Verify the quantity
 * 13) Verify the product price
 * 14) Verify the applicable cart total
 * 15) Verify the complete journey finishes without errors
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test.setTimeout(120_000);

test('End-to-End Shopping Flow @master @sanity @end-to-end', async ({
    homePage, registerPage, accountSuccessPage, loginPage, accountPage, logoutPage, productPage, cartPage
}) => {
    // Generate unique customer data
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = RandomDataUtil.getEmail();
    const password = RandomDataUtil.getPassword();
    const expectedProduct = 'MacBook';
    const expectedQuantity = '1';
    const expectedPrice = '$602.00';

    await test.step('1) Open the application', async () => {
        const isHome = await homePage.isHomePageExists();
        expect(isHome).toBeTruthy();
    });

    await test.step('2) Register a new customer', async () => {
        await homePage.navigateToRegisterPage();
        const isRegister = await registerPage.isRegisterPageExists();
        expect(isRegister).toBeTruthy();
        await registerPage.completeRegistration(firstName, lastName, email, password);
    });

    await test.step('3) Verify successful registration', async () => {
        const success = await accountSuccessPage.isSuccessMessageDisplayed();
        expect(success).toBeTruthy();
        const headingText = await accountSuccessPage.getSuccessHeadingText();
        expect(headingText).toContain('Your Account Has Been Created!');
        await accountSuccessPage.clickContinue();
    });

    await test.step('4) Log out', async () => {
        await homePage.navigateToLogoutPage();
        const isLogout = await logoutPage.isLogoutPageExists();
        expect(isLogout).toBeTruthy();
        await logoutPage.clickContinue();
        const isHome = await homePage.isHomePageExists();
        expect(isHome).toBeTruthy();
    });

    await test.step('5) Log in again', async () => {
        await homePage.navigateToLoginPage();
        const isLogin = await loginPage.isLoginPageExists();
        expect(isLogin).toBeTruthy();
        await loginPage.login(email, password);
    });

    await test.step('6) Verify successful authentication', async () => {
        const isAccount = await accountPage.isMyAccountPageExists();
        expect(isAccount).toBeTruthy();
    });

    await test.step('7) Search for MacBook', async () => {
        await homePage.searchProduct(expectedProduct);
    });

    await test.step('8) Open product details page', async () => {
        await homePage.openMacBook();
        const isProduct = await productPage.isProductPageExists();
        expect(isProduct).toBeTruthy();
        const name = await productPage.getProductName();
        expect(name).toContain(expectedProduct);
    });

    await test.step('9) Add product to the cart', async () => {
        await productPage.setQuantity(expectedQuantity);
        await productPage.clickAddToCart();
        await productPage.waitForAddToCartAlert();
    });

    await test.step('10) Open the shopping cart', async () => {
        await cartPage.navigateToCart();
        const isCart = await cartPage.isCartPageExists();
        expect(isCart).toBeTruthy();
    });

    await test.step('11) Verify the correct product', async () => {
        const product = await cartPage.getProductName();
        expect(product).toContain(expectedProduct);
    });

    await test.step('12) Verify the quantity', async () => {
        const qty = await cartPage.getQuantity();
        expect(qty).toBe(expectedQuantity);
    });

    await test.step('13) Verify the product price', async () => {
        const price = await cartPage.getUnitPrice();
        expect(price).toContain(expectedPrice);
    });

    await test.step('14) Verify the applicable cart total', async () => {
        const total = await cartPage.getCartTotal();
        const totalAmounts = total.match(/\$[\d,]+(?:\.\d{2})?/g);
        expect(totalAmounts, `Expected a currency amount in cart total: ${total}`).not.toBeNull();

        const totalAmount = Number(totalAmounts![totalAmounts!.length - 1].replace(/[$,]/g, ''));
        const productAmount = Number(expectedPrice.replace(/[$,]/g, ''));
        expect(totalAmount).toBeGreaterThanOrEqual(productAmount);
    });

    await test.step('15) Journey completes without errors', async () => {
        console.log('✅ End-to-End Shopping Flow completed successfully!');
    });
});