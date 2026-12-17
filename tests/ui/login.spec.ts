import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('invalid_user', 'invalid_password');

    await expect(
        page.locator('[data-test="error"]')
    ).toHaveText(
        'Epic sadface: Username and password do not match any user in this service'
    );
});

test('successful login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await expect(page).toHaveURL(/inventory.html/);

});

test('login with empty username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('', 'secret_sauce');

    await expect(
        page.locator('[data-test="error"]')
    ).toHaveText('Epic sadface: Username is required');
});