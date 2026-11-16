import {test, expect} from "@playwright/test"

test("Handling simple alert", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on("dialog", (alt)=>{
        console.log("Type of alert: " + alt.type());
        console.log("Alert says   : " + alt.message());
        alt.accept();       //Will click on Ok button
    })

    await page.getByText("Click for JS Alert").click();

    let message = await page.locator("#result").innerText();
    console.log("Message: " + message);
    expect(message).toEqual("You successfully clicked an alert");    

    await page.waitForTimeout(5000);
})

test("Handling confirmation alert", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on("dialog", (alt)=>{
        console.log("Type of alert: " + alt.type());
        console.log("Alert says   : " + alt.message());
        alt.dismiss();      //Will click on Cancel button
    })

    await page.getByText("Click for JS Confirm").click();

    let message = await page.locator("#result").innerText();
    console.log("Message: " + message);
    expect(message).toEqual("You clicked: Cancel");   

    await page.waitForTimeout(2000);
})

test("Handling prompt box / input box", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on("dialog", (alt)=>{
        console.log("Type of alert: " + alt.type());
        console.log("Alert says   : " + alt.message());
        alt.accept("Welcome to Playwright!!!");      //Will enter the text and click on Ok button
    })

    await page.getByText("Click for JS Prompt").click();

    let message = await page.locator("#result").innerText();
    console.log("Message: " + message);
    expect(message).toEqual("You entered: Welcome to Playwright!!!");   

    await page.waitForTimeout(2000);
})

test.only("Handling alerts via Listners", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on("dialog", (alt)=>{
        if(alt.type().includes('alert')){
            console.log("This is simple alert");
            console.log("Type of alert: " + alt.type());
            console.log("Alert says   : " + alt.message());
            alt.accept();
        }
        else if(alt.type().includes('confirm')){
            console.log("This is confirmarion alert!!!");
            console.log("Type of alert: " + alt.type());
            console.log("Alert says   : " + alt.message());
            alt.dismiss();
        }
        else if(alt.type().includes('prompt')){
            console.log("This is prompt alert / input box");
            console.log("Type of alert: " + alt.type());
            console.log("Alert says   : " + alt.message());
            alt.accept("Welcome to Playwright!!!");
        }
    })

    console.log("--------------- Handling simple alert------------"); 

    await page.getByText("Click for JS Alert").click();
    let message = await page.locator("#result").innerText();
    console.log("Message: " + message);
    expect(message).toEqual("You successfully clicked an alert"); 

    console.log("--------------- Handling Confirmation alert------------");

    await page.getByText("Click for JS Confirm").click();
    message = await page.locator("#result").innerText();
    console.log("Message: " + message);
    expect(message).toEqual("You clicked: Cancel");

    console.log("--------------- Handling prompt alert------------");

    await page.getByText("Click for JS Prompt").click();
    message = await page.locator("#result").innerText();
    console.log("Message: " + message);
    expect(message).toEqual("You entered: Welcome to Playwright!!!"); 

    await page.waitForTimeout(5000);
})