import {expect, test} from "@playwright/test";



test("Register user", async ({ browser }) =>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator('.text-reset').click();
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/auth/register');

    await page.locator('#firstName').fill('John');
    await page.locator('#lastName').fill('Don');
    await page.locator('#userEmail').fill('johndon420@gmail.com');
    await page.locator('#userMobile').fill('9876543210');
    await page.locator('.custom-select').selectOption({label: 'Engineer'});
    await page.locator('input[type="radio"][value="Male"]').check();
    await page.locator('#userPassword').fill('Johnhaidon@123');
    await page.locator('#confirmPassword').fill('Johnhaidon@123');
    await page.locator('input[type="checkbox"]').check();
    await page.locator('#login').click();

    await page.waitForLoadState('networkidle');

    // console.log(page.url());
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/auth/register');
    await page.locator('.text-reset').click();
    
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill('johndon420@gmail.com');
    await page.locator('#userPassword').fill('Johnhaidon@123');
    await page.locator('#login').click();


});

test.only("All button amazon", async ({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto("https://www.amazon.in", {
        waitUntil: "domcontentloaded",
        timeout: 60000,

    });

    const allBtn = page.locator("#searchDropdownBox");
    await expect(allBtn).toBeVisible();

    await allBtn.click();
    console.log(await allBtn.allTextContents());


});