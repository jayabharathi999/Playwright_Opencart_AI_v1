import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test.describe('User Registration', () => {
    test('Register a unique customer @master @sanity @regression @web', async ({
        homePage,
        registerPage,
        accountSuccessPage,
        accountPage,
    }) => {
        const firstName = RandomDataUtil.getFirstName();
        const lastName = RandomDataUtil.getLastName();
        const uniqueSuffix = `${Date.now()}-${RandomDataUtil.getNumber()}`;
        const email = `qa-${uniqueSuffix}@example.com`;
        const telephone = RandomDataUtil.getPhoneNumber();
        const password = RandomDataUtil.getPassword(12);

        await test.step('Open application and navigate to registration', async () => {
            expect(await homePage.isHomePageExists(), 'The storefront homepage should be displayed.').toBe(true);
            await homePage.navigateToRegisterPage();
        });

        await test.step('Verify registration page and enter unique customer data', async () => {
            expect(
                await registerPage.isRegisterPageExists(),
                'The Register Account page should be displayed.',
            ).toBe(true);

            await registerPage.fillRegistrationForm(
                firstName,
                lastName,
                email,
                password,
                telephone,
                password,
            );
            await registerPage.acceptPrivacyPolicy();
        });

        await test.step('Submit registration and verify account creation', async () => {
            await registerPage.completeRegistration(
                firstName,
                lastName,
                email,
                password,
                telephone,
                password,
            );

            expect(
                await accountSuccessPage.isSuccessMessageDisplayed(),
                'The account-created success message should be visible.',
            ).toBe(true);

            const headingText = await accountSuccessPage.getSuccessHeadingText();
            expect(headingText, 'The registration confirmation heading should be correct.')
                .toContain('Your Account Has Been Created!');
        });

        await test.step('Verify account navigation is available', async () => {
            await accountSuccessPage.clickContinue();

            expect(
                await accountPage.isMyAccountPageExists(),
                'The newly registered customer should reach the My Account area.',
            ).toBe(true);

            const accountHeading = await accountPage.getAccountHeadingText();
            expect(accountHeading, 'The account heading should confirm account access.')
                .toContain('My Account');
        });
    });
});
