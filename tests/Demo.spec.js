const { test, expect } = require ("@playwright/test");

test('login',async ({page})=>{
    await page.goto('https://bestitcourses.com/');

    await (page).click('id=login-btn-inner')
    await (page).fill('[name="userName"]', 'chaithanya.k@deccansoft.net')
    await (page).fill('[name="password"]', 'Deccansoft@123')
    await page.click('.login-btn')
    const welcome = page.getByText('Welcome To BestITCourses');
    //Display welcome message at top of the page
    await expect(welcome).toBeVisible();
    await page.waitForEvent('close');

    
})

