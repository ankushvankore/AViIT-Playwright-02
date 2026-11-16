import {test} from "@playwright/test"

test("Understanding XPath Axis", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    await page.locator("//h2[contains(text(), 'Static')]").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);
/*
    //Highligh the table that contains Learn Java
    await page.locator("//td[text()='Learn Java']//ancestor::table").highlight();
    await page.waitForTimeout(2000);

    //Highlight the parent tag / node of Learn Java
    await page.locator("//td[text()='Learn Java']//parent::tr").highlight();
    await page.waitForTimeout(2000);

    //Highligh the child tags of 5th row
    await page.locator("//table[@name='BookTable']//tbody//tr[5]//child::td").highlight();
    await page.waitForTimeout(2000);

    //Highlight the folowing rows
    await page.locator("//table[@name='BookTable']//tbody//tr[3]//following-sibling::tr").highlight()
    await page.waitForTimeout(2000);
*/
    await page.locator("//table[@name='BookTable']//tbody//tr[7]//preceding::tr").highlight();

    await page.waitForTimeout(4000);
})