import {test, expect} from "@playwright/test"
import testData from "./TestData/CRMLoginData.json"

for(let td of testData){
    test("Data driven testing using JSON" + td.id, async({page})=>{
        await page.goto("https://automationplayground.com/crm/login.html");
        await page.locator("#email-id").fill(td.userName);
        await page.locator("#password").fill(td.password);
        await page.locator("#submit-id").click();
        
        await expect(page).toHaveURL(/customer/);
        
        await page.waitForTimeout(2000);
    })
}