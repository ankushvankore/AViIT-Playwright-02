import test from "@playwright/test"

test("Handling Nested Frames", async({page})=>{
    await page.goto("https://selectorshub.com/iframe-scenario/");
    
    //1st Text box - frame --> Text box
    let frame1 = page.frameLocator("(//iframe[@id='pact1'])[1]");
    await frame1.locator("#inp_val").fill("Preeti Zinta");

    //2nd Text box  frame1 --> frame2 --> text box
    let frame2 = frame1.frameLocator("(//iframe[@src='https://selectorshub.com/input-box/'])[1]");
    frame2.locator("#jex").fill("Rani Mukharjee");

    //3rd Text box frame1 --> frame2 --> frame3 --> text box

    frame2.frameLocator("(//iframe[@src='https://selectorshub.com/input-box-copy/'])[1]").locator("#glaf").fill("Gul Panang")

    await page.waitForTimeout(5000);
})