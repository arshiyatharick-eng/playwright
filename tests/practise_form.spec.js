const{test,expect}= require('@playwright/test');

const { practise_form } = require("../pages/practise_form");


test("practise_form",async({page})=>{

    const Practise_form = new practise_form(page);
    await Practise_form.LaunchURL();
    await Practise_form.FillDetails();
    await page.waitForTimeout(2000);
    await page.locator("#uploadPicture").click();
    await page.locator("#uploadPicture").setInputFiles(["tests/uploadfiles/alerts ss1.png"]);
    await page.waitForTimeout(2000);
    await Practise_form.Dropdown();
    await Practise_form.submitform();
    await page.waitForTimeout(4000);



});