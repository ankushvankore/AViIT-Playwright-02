import test from "@playwright/test"

test("Capturing screenshot", async({page})=>{
    await page.goto("https://selectorshub.com/xpath-practice-page/");

    await page.screenshot({path: "./Screenshots/SelectorsHubSS.jpeg"});

    //Full page screenshot
    await page.screenshot({path: "./Screenshots/FullPage.jpeg", fullPage:true});

    //Screenshot of any specific control
    //This will atomatically scroll till the control
    await page.locator("#tablepress-1").screenshot({path: "./Screenshots/Table.jpeg"});

    await page.waitForTimeout(2000);
})