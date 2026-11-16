import test from "@playwright/test"

test("Footer links validation on Flipkart", async({page})=>{
    await page.goto("https://www.flipkart.com/");

    let allLinks = await page.locator("//div[@class='x3q9HG']//div//following::a").all();
    console.log("Total links: " + allLinks.length);
    
    for(let link of allLinks)
        console.log(await link.innerText());
        

    await page.waitForTimeout(2000);
})