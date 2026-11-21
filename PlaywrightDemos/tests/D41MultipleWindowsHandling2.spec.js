import {test, expect} from "@playwright/test"

test("Multiple tab automation", async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    console.log("Title: " + await page.title());
    
    let [linkTab] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//a[contains(@href, 'link')]").click()
    ])
    console.log("Title of this page: " + await linkTab.title());
    expect(await linkTab.title()).toContain("LinkedIn");

    
    await page.bringToFront();
    await page.getByPlaceholder("Username").fill("admin");

    let [twitTab] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//a[contains(@href, 'twit')]").click()
    ])
    console.log("Title: " + await twitTab.title());
    
    await page.waitForTimeout(2000);

    await page.bringToFront();
    await page.getByPlaceholder("Password").fill("admin123");

    await page.waitForTimeout(10000);
    
})