import test from "@playwright/test"

test("Calendar Automation", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    let calendar = page.locator("//input[@id='datepicker']");
    calendar.scrollIntoViewIfNeeded();

    calendar.click();

    let month = "Dec";
    let day = "25";

    while(!(await page.locator("//span[@class='ui-datepicker-month']").innerText()).includes(month)){
        await page.locator("//span[text()='Next']").click();
    }
    
    let allDay = await page.locator("//table[@class='ui-datepicker-calendar']//tbody//tr//td").all();
    for(let d of allDay){
        if((await d.innerText()).includes(day)){
            await d.click();
            break;
        }
    }

    //await page.locator("//a[text()='"+day+"']").click();

    await page.waitForTimeout(2000);
})