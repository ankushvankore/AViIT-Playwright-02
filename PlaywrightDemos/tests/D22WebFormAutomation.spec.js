import test from "@playwright/test"

test("Web Form Automation", async({page})=>{
    await page.goto("https://formy-project.herokuapp.com/form");

    let firstName = page.getByPlaceholder("Enter first name");
    console.log("Visible : " + await firstName.isVisible());
    console.log("Enable  : " + await firstName.isEnabled());
    console.log("Editable: " + await firstName.isEditable());
    
    if(await firstName.isVisible() && await firstName.isEditable && await firstName.isEnabled){
        await firstName.fill("Supriya");
    }
    let lastName = page.getByPlaceholder("Enter last name")
    await lastName.fill("Mehar");

    let myTitle = page.getByPlaceholder("Enter your job title")
    await myTitle .fill("Sr. QA Engineer");

    await page.locator("#radio-button-2").click();
    await page.locator("#checkbox-2").check();

    //Dropdown list
    let experince = page.locator("#select-menu");
    await experince.scrollIntoViewIfNeeded();
    await experince.selectOption("5-9");

    //Calender
    await page.locator("#datepicker").fill("10/24/2026");
    await page.keyboard.press("Enter");


    await page.waitForTimeout(5000);
})