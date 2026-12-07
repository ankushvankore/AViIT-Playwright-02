import {test, expect} from "@playwright/test"

/*
Assertion - An assertion in automation testing is a validation step 
that verifies whether the actual outcome of a 
test matches the expected result, ensuring software behaves as intended.

This will mark your test case as pass or fail

Types:
1. Hard: Will terminate the execution
2. Soft: Will continue the execution (Varification)
*/

test("Hard assertion", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    await expect(page).toHaveTitle("Automation Testing Practice");
    console.log("Validating title-pass!!!");    

    //Partial match
    await expect(page).toHaveTitle(/Automation/);
    console.log("Validating partial title-pass!!!");

    //Validating URL
    await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/?m=1");
    console.log("Validating URL - Pass!!!");

    await expect(page).toHaveURL(/testautomationpractice/);
    console.log("Validating Partial URL - Pass!!!");
    
    //Validating WebElement
    let fullName = page.locator("#name");

    await expect(fullName).toBeVisible();
    await expect(fullName).toBeEnabled();
    await expect(fullName).toBeEditable();

    if(fullName.isVisible() && fullName.isEnabled() && fullName.isEditable()){
        //Action
        await fullName.fill("Rani Mukharjee");
    }

    await expect(fullName).toHaveValue("Rani Mukharjee");

    //Assertion on Attribute of any WebElement
    await expect(fullName).toHaveAttribute('placeholder', 'Enter Name')

    //Assertion on CSS Values
    await expect(fullName).toHaveCSS('border-left-style', 'solid');

    //Assertion on No of checkboxes
    let daysCheckboxes = await page.locator("(//div[@class='form-group'])[4]//div//input").all();
    expect(daysCheckboxes).toHaveLength(7);

    //OR
    let daysCheckboxes1 = page.locator("(//div[@class='form-group'])[4]//div//input");
    await expect (daysCheckboxes1).toHaveCount(7);

    await page.waitForTimeout(2000);
})

test.only("Test for soft assertion", async({page})=>{
    await page.goto("https://www.iplt20.com/points-table");
    console.log("Title: " + await page.title());

    await expect.soft(page).toHaveTitle("Points Table");

    await expect.soft(page).toHaveURL("https://www.iplt20.com/points-table");
    
    console.log("Test ends...");    

    await page.waitForTimeout(2000);

    //Screenshot assertion
    await expect(page).toHaveScreenshot();

    /*
    First time this will capture the screenshot and will store but test will fail
    Second time when you will execute the same test, then it will catprure the screenshot
    and then it will compair with earlier screenshot and then it will pass.
    */

    await page.waitForTimeout(2000);
})