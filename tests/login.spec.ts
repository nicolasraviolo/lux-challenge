import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/loginPage';

test.describe('Login Feature - FashionHub', () => {

    test('As a customer, I want to verify I can log in successfully', async ({ page }) => {
        // Initialize the Page Object
        const loginPage = new LoginPage(page);

        await test.step('Given a valid user provides the right username & password', async () => {
            await loginPage.navigate();

            // Validate we are on the correct page before proceeding
            await expect(page).toHaveURL(/.*login\.html/);
        });

        await test.step('When the user tries to login', async () => {
            // Using the exact credentials provided in the challenge
            await loginPage.login('demouser', 'fashion123');
        });

        await test.step('Then user should see a welcome message somewhere with his username', async () => {
            // Validate the welcome message is visible and contains the username
            await expect(loginPage.welcomeMessage).toBeVisible();

            await expect(loginPage.welcomeMessage).toContainText('testUser');
        });
    });

});