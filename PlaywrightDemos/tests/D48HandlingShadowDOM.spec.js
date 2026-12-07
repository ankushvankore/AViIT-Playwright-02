import {test} from "@playwright/test"

test("Handling Shadow DOM controls", async({page})=>{
    await page.goto("https://selectorshub.com/xpath-practice-page/");

    let userName = page.locator("#kils");
    await userName.scrollIntoViewIfNeeded();
    await userName.fill("Supriya!!!");

    await page.locator("#pizza").fill("Paneer Pizza");

    await page.waitForTimeout(2000);
})