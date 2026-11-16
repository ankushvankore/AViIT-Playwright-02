import {test} from "@playwright/test"
import { scrollThePage } from "./Utilities";



test("Handling Hidden control via JS", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    /*
    Scenarios
    1. Total no of rows
    2. Total no of columns
    3. Get specific row
    4. Get specific column
    5. Get all data
    */

    //await page.locator("//*[text()='Static Web Table']").scrollIntoViewIfNeeded();
    scrollThePage(page.locator("//*[text()='Static Web Table']"));
    
    //get total no of rows
    let rows = await page.locator("//table[@name='BookTable']//tbody//tr").allInnerTexts();
    console.log("Total no of Rows: " + rows.length);

    //Get total no of columns and header list
    let headers = await page.locator("//table[@name='BookTable']//tbody//tr[1]//th").allInnerTexts();
    console.log("Total no of Columns: " + headers.length);
    console.log("Headers are...");
    for(let h of headers)
        console.log(h);

    //Get single row
    let msInJS = page.locator("//table[@name='BookTable']//tbody//tr[7]");
    console.log(await msInJS.innerText());    

    let msInSl = await page.locator("//table[@name='BookTable']//tbody//tr[5]//td").allInnerTexts();
    console.log(msInSl);    

    console.log("----------------- Book Name -------------");

    let allBooks = await page.locator("//table[@name='BookTable']//tbody//tr//td[1]").allInnerTexts();
    for(let ab of allBooks)
        console.log(ab);        

    await page.waitForTimeout(4000);
})

