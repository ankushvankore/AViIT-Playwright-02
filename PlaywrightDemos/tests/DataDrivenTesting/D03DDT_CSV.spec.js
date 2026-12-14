import {test, expect} from "@playwright/test"
import Papa from "papaparse"    //papaparase library to read data from csv file
import fs from "fs" //fs library to handle the file (any kind of file)

function readFromCSV(){
    //Open file
    let file = fs.readFileSync("tests\\DataDrivenTesting\\TestData\\LoginData_CSV.csv", "utf-8");

    //Read data
    let testData = Papa.parse(file, {header: true, skipEmptyLines: true, dynamicTyping:false});
    //header:true - will treat 1st row as header row
    //dynamicCasting:true - will avoid casting the data, all the data will be treated as string

    return testData.data;
}

let testData = readFromCSV();

for(let td of testData){
    test("Data driven testing using CSV File" + td.ID, async({page})=>{
        await page.goto("https://automationplayground.com/crm/login.html");
        
        await page.locator("#email-id").fill(td.UserName);
        await page.locator("#password").fill(td.Password);
        await page.locator("#submit-id").click();
        
        await expect(page).toHaveURL(/customer/);
        
        await page.waitForTimeout(2000);
    })
}