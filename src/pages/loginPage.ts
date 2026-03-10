import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly welcomeMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        
        // Locators initialization
        // Note: I am using generic locators like placeholders. If the real page 
        // uses different attributes, we will need to inspect the DOM and adjust them.
        this.usernameInput = page.getByPlaceholder('Username'); 
        this.passwordInput = page.getByPlaceholder('Password'); 
        this.loginButton = page.locator('button[type="submit"], input[type="submit"], button:has-text("Login")'); 
        
        // The challenge says "see a welcome message somewhere". 
        // We use a flexible locator for headings or elements with a 'welcome' class.
        this.welcomeMessage = page.getByRole('heading', { name: /Welcome/i });
    }

    /**
     * Navigates to the login page.
     * We only use the relative path ('login.html') because our ConfigManager 
     * already handles the Base URL (Local, Staging, or Prod).
     */
    async navigate(): Promise<void> {
        await this.page.goto('login.html');
    }

    /**
     * Fills the credentials and submits the login form.
     * @param username The user's username
     * @param password The user's password
     */
    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}