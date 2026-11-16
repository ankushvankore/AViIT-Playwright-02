/*
On web page we may have 2 types of drop down list
1. Select based - having <select> tag
2. Non Select base - generally having <div> tag
*/
import test from "@playwright/test"

test("Select base drop down list automation", async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

    let drpList = page.locator("#country");
    /*
    You can select the option using 3 ways
    although there is only one method ie selectOption
    we need to pass the parameters accordingly
    1. selectByValue
    2. selectByText
    3. selectByIndex(zero based)
    */
    //await drpList.selectOption("Australia");
    //console.log("Selected Option: " + await drpList.textContent());
    
    //await drpList.selectOption("Australia");
    //await drpList.selectOption({label: "Australia"});

    await drpList.selectOption({index: 22});

    //Display total no of options / elements
    let options = await page.locator("//select[@id='country']//option").all();
    console.log("Total countries: " + options.length);
    
    //Display all countries
    for(let o of options){
        console.log(await o.innerText());        
    }

    await page.waitForTimeout(5000);
})