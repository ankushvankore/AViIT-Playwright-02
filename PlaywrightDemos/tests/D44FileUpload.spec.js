import test from "@playwright/test"

test("Handling file upload control", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/?m=1");

    await page.locator("//*[text()='Upload Files']").scrollIntoViewIfNeeded();

    //If the control is having <type = "file"> attribute then such control is treated as 
    //File Upload
    let fileUpload1 = page.locator("#singleFileInput");
    //fileUpload1.setInputFiles("Files\\Ankush.jpeg");
    fileUpload1.setInputFiles("C:\\Users\\Dell\\Downloads\\C Programming_ Loops and Patterns.png");

    let fileUpload2 = page.locator("#multipleFilesInput");
    //While uploading multiple files, pass the path of files in the form of array ie. []
    fileUpload2.setInputFiles(["Files\\C Programming_ Loops, Break & Continue.png", "Files\\Functions in C_ Complete Concept Demo.png"]);

    await page.waitForTimeout(5000);
})