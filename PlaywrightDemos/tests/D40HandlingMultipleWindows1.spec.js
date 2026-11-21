import test from "@playwright/test"

test("Handling multiple windows", async({page})=>{
    await page.goto("https://www.naukri.com/");

    let [newTab] = await Promise.all([
        page.waitForEvent('popup'),
        //Click on Remote button
        await page.locator("//span[text()='Remote']").click()
    ])

    console.log("Title of home page: " + await page.title());
    await page.waitForTimeout(3000);
    console.log("Title of new page: " + await newTab.title());

    await newTab.locator("(//main[@id='search-result-container']//div//div//div//div//div[2]//div//div//div//div[1]//label//i)[1]").click();
    await page.waitForTimeout(2000);
    newTab.close();

    await page.locator("//a[text()='Login']").click();

    await page.waitForTimeout(2000);
})