import {test} from "@playwright/test"
import { scrollThePage } from "./Utilities"

test("Handling pagination table test 2", async({page})=>{
    await page.goto("https://selectorshub.com/xpath-practice-page/");
    scrollThePage(page.locator("//span[text()='OS']"));
    
    let pageNo = 1;
    while(true){
        let controlFound = await page.locator("//td[contains(text(),'Ukraine')]").isVisible();
        if(controlFound){
            console.log("Control found on page no: " + pageNo);
            //Click on the checkbox of Ukrane
            await page.locator("//td[contains(text(),'Ukraine')]//preceding-sibling::td[4]//input").click();
            break;            
        }
        else{
            await page.locator("//button[@aria-label='Next']").click();
        }
    await page.waitForTimeout(500);
        pageNo++;
    }

    await page.waitForTimeout(2000);
})