import test, { expect } from "@playwright/test"

test("Handling checkbox", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/checkboxes");

    /*
    nth() - gets the the control using index (zero based)
    first() - returns 1st control
    last() - returns last contrl
    */

    
    let ch1 = page.locator("//input[@type='checkbox']").first();
    let ch2 = page.locator("//input[@type='checkbox']").last();

    /*if((await ch1.isChecked()) == false)
        await ch1.check();
    */

    await expect(ch1).not.toBeChecked();
    await ch1.check();

    /*if(await ch2.isChecked())
        ch2.uncheck();
    */

    await expect(ch2).toBeChecked();
    ch2.click();
    await page.waitForTimeout(2000);
})