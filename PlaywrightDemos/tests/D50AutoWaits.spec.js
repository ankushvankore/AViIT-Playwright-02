import {test, expect} from "@playwright/test"

/*
Autowaits in Playwright
1. Page Level Waits
2. Event Level Waits
3. Element Level Waits
*/

test("Autowaits in Playwright", async({page})=>{
    //If requre you can add test level waits or page level waits
    test.setTimeout(5000);
    page.setDefaultTimeout(2000);

    await page.goto("https://automationplayground.com/crm/login.html");

    // let mailId = page.locator("#email-id");
    // await mailId.fill("test@gmail.com");

    //let mailId = page.locator("#email-id12");
    //await mailId.fill("test@gmail.com");
    
    let mailId = page.locator("#email-id");
    mailId.waitFor({timeout:5000});
    await mailId.fill("test@gmail.com");

    let password = page.locator("#password");
    await password.fill("test");

    await page.locator("#submit-id").click();

    await expect(page).toHaveURL(/customers/);
    //await expect(page).toHaveURL(/products/);
    await page.waitForURL(/products/, {timeout:2000});

    await page.waitForTimeout(2000);
})