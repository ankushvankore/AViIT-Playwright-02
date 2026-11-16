import {test} from "@playwright/test"

test("Handling non select based drop down list", async({page})=>{
    await page.goto("https://demoqa.com/automation-practice-form");

    let drpBox = page.locator("(//div[@class='css-19bb58m'])[1]");
    //await drpBox.scrollIntoViewIfNeeded();

    await drpBox.click();
    await page.locator("//div[text()='Rajasthan']").click();

    await page.waitForTimeout(2000);
})