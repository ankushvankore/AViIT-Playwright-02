import test from "@playwright/test"
import { selectByIndex, selectByText, selectByValue } from "./Utilities";

test("Handling multiple dropdown list via utility", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com");

    let country = page.locator("#dep-country");
    let state = page.locator("#dep-state");
    let city = page.locator("#dep-city");

    await country.scrollIntoViewIfNeeded();

    //Select By Text
    //await country.selectOption("India");

    //Select By Value
    //await country.selectOption("india");
    //await country.selectOption({value: 'india'});

    //Select By Index
    //await country.selectOption({index: 1});

    //Select using utility
    //selectByValue(country, 'India');
    //selectByText(page.locator("#dep-country"), 'India');
    await selectByIndex(country, 1);

    await page.waitForTimeout(2000);

    let states = await page.locator("//select[@id='dep-state']//option").all();
    let i = 0;
    for(let c of states){
        console.log(i + ". " + await c.innerText());        
        i++;
    }

    await selectByIndex(state, 3);
    await selectByValue(city, 'nagpur');


    
    await page.waitForTimeout(2000);
})