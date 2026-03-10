import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/loginPage';
import { ConfigManager } from '../src/config/configManager';

test.describe('Login Feature - FashionHub', () => {

    test('As a customer, I want to verify I can log in successfully', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Given a valid user provides the right username & password', async () => {
            await loginPage.navigate();
            await expect(page).toHaveURL(/.*login\.html/);
        });

        await test.step('When the user tries to login', async () => {
            const username = ConfigManager.getTestUser();
            const password = ConfigManager.getTestPassword();

            await loginPage.login(username, password);
        });

        await test.step('Then user should see a welcome message somewhere with his username', async () => {
            await expect(loginPage.welcomeMessage).toBeVisible();

            const expectedName = ConfigManager.getDisplayName();
            await expect(loginPage.welcomeMessage).toContainText(expectedName);
        });
    });

});