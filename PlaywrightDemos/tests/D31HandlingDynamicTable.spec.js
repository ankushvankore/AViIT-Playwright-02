import test from "@playwright/test"
import { scrollThePage } from "./Utilities"

test("Test to handle dynamic web table", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    scrollThePage(page.locator("//h2[text()='Dynamic Web Table']"));

    let allHeaders = await page.locator("//tr[@id='headers']//th").allInnerTexts();
    console.log("Total no of headers: " + allHeaders.length);
    
    console.log("--------------- All Headers -------------------");
    for(let h of allHeaders)
        console.log(h);
        
    console.log("--------------- Display data of Row Chrome ---------------");

    let colIndex = 1;
    for(let h of allHeaders){
        if(h.includes("Name")){
            break;
        }
        colIndex++;
    }
    console.log("Column Index: " + colIndex);

    let columnData = await page.locator("//tbody[@id='rows']//tr//td["+colIndex+"]").allInnerTexts();
    let rowIndex = 1;
    for(let c of columnData){
        console.log(c);
        if(c.includes("Chrome")){
            break;
        }
        rowIndex++;
    }
    console.log("Row Index: " + rowIndex);    
    let chromeRow = await page.locator("//tbody[@id='rows']//tr["+rowIndex+"]").allInnerTexts();

    for(let c of chromeRow){
        console.log(c);        
    }

    console.log("----------------CPU load of Chrome process-------------");
    
    let cpuIndex = 1;
    for(let h of allHeaders){
        if(h.includes("CPU")){
            break;
        }
        cpuIndex++;
    }
    console.log("CPU Index: " + cpuIndex);
    
    let cpuValue = await page.locator("//tbody[@id='rows']//tr["+rowIndex+"]//td["+cpuIndex+"]").innerText();
    console.log("CPU Value of Chrome: " + cpuValue);
  
    let expCPUValue = await page.locator("(//div[@id='displayValues']//p//strong)[1]").innerText();

    if(cpuValue.includes(expCPUValue))
        console.log("Both values matching!!! Test case pass");
    else
        console.log("Both values NOT matching!!! Test case fail");

    await page.waitForTimeout(4000);
    /*
    Check following
    Memory Size of Firefox process: 89.2 MB

    Network speed of Chrome process: 3.1 Mbps

    Disk space of Firefox process: 0.33 MB/s

    1. Display list of all teams
    RCB LWW  L=1, W-2, N-0
    */
})