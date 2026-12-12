import {Page} from '@playwright/test';

export async function login(page: Page){
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

    await page.locator("[name='username']").fill('Admin');
    await page.locator("[type='password']").fill('admin123');
    await page.locator('.oxd-button').click();
    await page.waitForURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

}