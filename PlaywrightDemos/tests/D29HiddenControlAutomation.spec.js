import {test} from "@playwright/test"


test("Handling Hidden control via JS", async({page})=>{
    await page.goto("https://www.letskodeit.com/practice");

    //Hide the text box
    await page.locator("#hide-textbox").click();
    await page.waitForTimeout(2000);
    
    //This works only with CssSelector
    await page.evaluate(()=>{
        document.querySelector("#displayed-text").value = 'Welcome to Playwright!!!';
    })

    await page.locator("#show-textbox").click();

    await page.waitForTimeout(4000);
})

