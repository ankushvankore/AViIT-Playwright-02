import {test} from "@playwright/test"


test("Handling Disabled control via JS", async({page})=>{
    await page.goto("https://formy-project.herokuapp.com/enabled");

    let textBox = page.locator("#disabledInput");
    console.log("Enabled: " + await textBox.isEnabled());
    console.log("Disable: " + await textBox.isDisabled());
    
    //This works only with CssSelector
    await page.evaluate(()=>{
        document.querySelector("#disabledInput").value = 'Welcome to Playwright!!!';
    })

    await page.waitForTimeout(4000);
})

