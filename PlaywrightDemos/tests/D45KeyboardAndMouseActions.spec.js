import test from "@playwright/test"

test("Handling right click", async({page})=>{
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");

    await page.getByText("right click me").click({button: 'right'});

    let allMenus = await page.locator("//ul[@class='context-menu-list context-menu-root']//li//span").all();
    for(let a of allMenus){
        console.log(await a.innerText());        
    }

    page.on("dialog", async(alt)=>{
        console.log("Type: " + alt.type());
        console.log("Alert says: " + alt.message());
        alt.accept();        
    })

    for(let a of allMenus){
        if((await a.innerText()).includes('Paste')){
            await a.click();
            break;
        }
    }

    await page.waitForTimeout(5000);
})

test("Handling double click", async({page})=>{
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");

    page.on("dialog", async(alt)=>{
        console.log("Alert Type: " + alt.type());
        console.log("Alert says: " + alt.message());
        alt.accept();        
    })

    await page.getByText("Double-Click Me To See Alert").dblclick();

    await page.waitForTimeout(3000);
})

/*
For capturing screenshots and recording videos you need to set 
video: 'on',
screenshot: 'on'

inside playwright.config.js file after 
trace: 'on-first-retry',
*/

test("Mouse hover action", async({page})=>{
    await page.goto("https://www.naukri.com/");

    await page.locator("//span[text()='Jobs']").hover();
    let allMenus = await page.locator("//div[@class='nI-gNb-dropdown undefined nI-gNb-dropdown__c3 nI-gNb-dropdown--expand nI-gNb-Jobs']//ul//li").allInnerTexts();
    console.log("Total no of menus: " + allMenus.length);
    
    for(let m of allMenus)
        console.log(m);        

    await page.waitForTimeout(2000);
})

test("Handling drag and drop", async({page})=>{
    await page.goto("https://jqueryui.com/droppable/");

    let frame = page.frameLocator(".demo-frame")
    let source = frame.locator("#draggable");
    let target = frame.locator("#droppable");

    source.dragTo(target);

   // page.dragAndDrop()

    await page.waitForTimeout(3000);
})

test("Handling Slider automation.", async({page})=>{
    await page.goto("https://jqueryui.com/slider/");

    let frame = page.frameLocator(".demo-frame");
    let slider = frame.locator("#slider");
    let sliderBox = frame.locator(".ui-slider-handle");

    await sliderBox.dragTo(slider, {targetPosition: {
        x: 100, y: 0
    }})

    await page.waitForTimeout(3000);
})

test("Keyboard action for copy paste", async({page})=>{
    await page.goto("https://www.saucedemo.com/");

    let textToInsert = "standard_user";
    //Set the focus to the textbox
    await page.locator("#user-name").focus();
    await page.keyboard.insertText(textToInsert);

    //press() method is used to press the keys from keyboard
    await page.locator("#user-name").press("ControlOrMeta+A");
    await page.locator("#user-name").press("ControlOrMeta+C");

    await page.locator("#password").press("ControlOrMeta+V");

    await page.waitForTimeout(2000);
})

test.only("Keyboard action - Keys - Tab", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    await page.locator("#name").focus();
    await page.locator("#name").pressSequentially("Supriya", {delay:500});

    await page.keyboard.press('Tab');
    await page.keyboard.type("supriya@gmail.com");

    await page.keyboard.press('Tab');
    await page.keyboard.type("9898989898");

    await page.keyboard.press('Tab');
    await page.keyboard.type("Delhi");

    await page.keyboard.press('Tab');
    await page.keyboard.press("ArrowRight");

    /*
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Space");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Escape");
    */

    await page.waitForTimeout(2000);
})