import {expect, test} from '@playwright/test';
import { login } from '../pages/login';



test.skip('error login', async ({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    //here we will write our test code
    await page.locator("[name='username']").fill('admn');
    await page.locator("[type='password']").fill('adm3');
    await page.locator('.oxd-button').click();
    console.log(await page.locator('.oxd-alert-content-text').textContent());
    await expect(page.locator('.oxd-alert-content-text')).toContainText('Invalid credentials');
    

});
test.skip('day1 with page fixtures login to orangehrm', async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });
    console.log(await page.title());
    // await expect(page).toHaveTitle("Google");
    // await page.pause();

    await page.locator("[name='username']").fill('Admin');
    await page.locator("[type='password']").fill('admin123');
    await page.locator('.oxd-button').click();
    
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

    const dashboardHeader = page.locator('[class="orangehrm-dashboard-widget-header"]');

    // console.log(await dashboardHeader.first().textContent());
    // console.log(await dashboardHeader.nth(1).textContent());
    // console.log(await dashboardHeader.last().textContent());
    await page.waitForLoadState('networkidle'); // wait for network to be idle
    console.log(await dashboardHeader.allTextContents());
});

test.skip("UI validation", async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

    await page.locator("[name='username']").fill('Admin');
    await page.locator("[type='password']").fill('admin123');
    await page.locator('.oxd-button').click();
    await page.waitForURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
    await page.locator(".oxd-select-text-input").first().click();
    await page.locator(".oxd-select-option").filter({hasText: 'Admin'}).click();
    await expect(page.locator(".oxd-select-text-input").first()).toHaveText('Admin');

});

test.skip('check box testcase', async ({page})=>{

    await login(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers')
    await page.locator('.oxd-checkbox-input--active').last().click();
    await expect(page.locator('.oxd-checkbox-input--active').last()).toBeChecked();
    console.log(await page.locator('.oxd-checkbox-input--active').last().isChecked());

    await page.locator('.oxd-checkbox-input--active').last().uncheck();
    expect(await page.locator('.oxd-checkbox-input--active').last().isChecked()).toBeFalsy();
    console.log(await page.locator('.oxd-checkbox-input--active').last().isChecked());

});

test.skip('new page navigation', async ({context})=>{

    
    const page = await context.newPage();
    await login(page);

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator(".oxd-glass-button").click(),
    ]);

    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL("https://orangehrm.com/open-source/upgrade-to-advanced");
    // console.log()


});
