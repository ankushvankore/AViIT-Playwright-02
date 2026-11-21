import test from "@playwright/test"

test("Handling multiple windows", async({browser})=>{
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log("Title: " + await page.title());
    let homePageTitle = await page.title();
    
    await page.locator("//a[contains(@href, 'link')]").click();
    await page.locator("//a[contains(@href, 'twit')]").click();
    await page.locator("//a[contains(@href, 'facebook')]").click();
    await page.locator("//a[contains(@href, 'yout')]").click();

    await page.waitForTimeout(3000);

    let allPages = context.pages();
    console.log("Total pages opened: " + allPages.length);    

    for(let pg of allPages){
        console.log("Title: " + await pg.title());
        
        if(await pg.title() != homePageTitle){
            await page.waitForTimeout(2000);
            pg.close();
        }
    }

    await page.waitForTimeout(5000);
})