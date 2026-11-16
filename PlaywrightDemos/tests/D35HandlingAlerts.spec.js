import test from "@playwright/test"

test("Handling Alert", async({page})=>{
    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");

    await page.locator("#login1").fill("supriya");
    await page.getByText("Log In").click();

    await page.waitForTimeout(2000);
})

test.only("Manual Triger for Handling Alert", async({page})=>{
    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");

    //For manually handling any alert you need to wright on triger ie. page.on
    //This trigger needs to written before alert is displayed
    page.on("dialog", (alertBox)=>{
        console.log("Type of alert: " + alertBox.type());        
        console.log("Alert says: " + alertBox.message());
        
        alertBox.accept();
    })

    await page.locator("#login1").fill("supriya");
    await page.getByText("Log In").click();

    await page.waitForTimeout(2000);
})