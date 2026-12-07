import test from "@playwright/test"

test("Handling basic authentaction popup", async({page})=>{
    await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");

    /*
    here we need to add the credtionals to the url after https://username:password@
    This will only if you are having the plain text user name and password (no any special characters or numbers)

    but if you are having user name or password containing digits or special characters
    then you need to use browser context
    */
    
    await page.waitForTimeout(2000);
})

test.only("Authentaction popup handling special characters", async({browser})=>{
    let context = await browser.newContext({httpCredentials:{
        username: "admin",
        password: "admin123"
    }});
    let page = await context.newPage();

    await page.goto("https://the-internet.herokuapp.com/basic_auth");

    await page.waitForTimeout(2000);
})