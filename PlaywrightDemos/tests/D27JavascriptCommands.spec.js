import {test} from "@playwright/test"

test("Read the title", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    let title = await page.evaluate(()=>{
        return document.title;
    })

    console.log("Title: " + title);
    
    await page.waitForTimeout(2000);
})


test("Refresh the page", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    await page.evaluate(()=>{
        window.history.go(0);
    })

    await page.waitForTimeout(2000);
})

test.only("Handling WebElements via JS", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    //This works only with CssSelector
    await page.evaluate(()=>{
        document.querySelector("#name").value = 'Supriya';

        document.querySelector(".start").click();
    })

    await page.waitForTimeout(2000);
})

