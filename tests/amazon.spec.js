const{test,expect}= require('@playwright/test');
const { amazon } = require('../pages/amazon');

test("amazonclick",async({page})=>{
    const amazonpage= new amazon(page);
    await amazonpage.LaunchURL();
    await page.waitForTimeout(2000);
    await amazonpage.SearchBar();
    await amazonpage.productclick();
    await page.waitForTimeout(2000);



});