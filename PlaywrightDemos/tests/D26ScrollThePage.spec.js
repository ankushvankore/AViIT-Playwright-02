import test from "@playwright/test"
import { scrollThePage } from "./Utilities";

test("Scrolling the page", async({page})=>{
    await page.goto("https://demoqa.com/automation-practice-form");

    //page.evaluate() is the method to execute any JS commands
    // page.evaluate(()=>{
    //     //window.scrollTo(0, 50);
    //     window.scrollTo(0, window.document.body.scrollHeight);
    // })

    let submitBtn = page.locator("#submit");
    //This is the method from utility not from the Playwright
    scrollThePage(submitBtn);

    await page.waitForTimeout(4000);
})