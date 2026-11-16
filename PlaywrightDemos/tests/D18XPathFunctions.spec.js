import test from "@playwright/test"

/*
In XPath we can use 3 functions
1. text() - will locate a control using the text on that control
2. contains() - used in the case where attribute is dynamic
3. normalize-space() - if the control's attribute is having space before and after
                        then this function will remove the space
                        it will ignore such spaces
*/

test("Locate using XPath functions", async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

    await page.locator("//h2[text()='Create a Rediffmail account']").highlight();
    await page.locator("(//input[contains(@name, 'name')])[1]").fill("Supriya Mehar");

    await page.locator("//label[normalize-space()='Full Name']").highlight();

    await page.waitForTimeout(2000);
})