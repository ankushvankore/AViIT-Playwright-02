import {expect, test} from "@playwright/test"

let testData = [
    {'testId': '1', 'userName': 'test101@gmail.com', 'password': 'test101'},
    {'testId': '2', 'userName': 'test102@gmail.com', 'password': 'test102'},
    {'testId': '3', 'userName': 'test103@gmail.com', 'password': 'test103'},
]

for(let td of testData){
    test("Data driven testing using Array" + td.userName, async({page})=>{
        await page.goto("https://automationplayground.com/crm/login.html");

        await page.locator("#email-id").fill(td.userName);
        await page.locator("#password").fill(td.password);
        await page.locator("#submit-id").click();

        await expect(page).toHaveURL(/customer/);

        await page.waitForTimeout(2000);
    })
}