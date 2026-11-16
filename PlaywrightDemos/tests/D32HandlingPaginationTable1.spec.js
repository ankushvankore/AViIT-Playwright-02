import test from "@playwright/test"
import { scrollThePage } from "./Utilities"

test("Test to handle pagination web table", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");
    scrollThePage(page.locator("//h2[contains(text(), 'Pagi')]"));

    console.log("------------ Total no of Pages ---------------");
    let allPages = await page.locator("//ul[@id='pagination']//li//a").all();
    /*
    all() will return the controls (locator)
    (You can perform any action on the control)
    allInnerTexts() will return the text on that controls. 
    (You are not allowedd to perform any action on the control) 
    */
    console.log("Total no of pages: " + allPages.length);    
    
    console.log("------------- Navigate throught all pages -------------");
    let totalRows = 0;
    for(let a of allPages){
        console.log("Page: " + await a.innerText());
        
        await a.click();
        await page.waitForTimeout(500);   
        
        let rows = await page.locator("//table[@id='productTable']/tbody//tr").allInnerTexts();
        for(let r of rows)
            console.log(r);
            
        let noOfRows = rows.length;
        totalRows = totalRows + noOfRows;

        let allCheckBoxes = await page.locator("//table[@id='productTable']//tbody//tr//td[4]//input").all();
        for(let cb of allCheckBoxes){
            await cb.click();
            await page.waitForTimeout(100);
        }
    }
    console.log("Total no of Rows: " + totalRows);

    await page.waitForTimeout(2000);
})