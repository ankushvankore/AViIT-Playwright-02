import test from "@playwright/test"

test("Handling the frame / iframe", async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");

    let frame1 = page.frameLocator("//frame[@src='frame_1.html']");
    await frame1.locator("//input[@name='mytext1']").fill("Sara Ali Khan");

    await page.frameLocator("//frame[@src='frame_2.html']").locator("//*[@name='mytext2']").fill("Gul Panang");

    let frame3 = page.frameLocator("//frame[@src='frame_3.html']");
    frame3.locator("//*[@name='mytext3']").fill("Shree Charani");

    //Handling nested frame
    let nestedFrmae = frame3.frameLocator("//iframe[contains(@src, 'https://docs.google.com/')]");
    nestedFrmae.locator("#i6").click();
    
    await page.waitForTimeout(5000);
})