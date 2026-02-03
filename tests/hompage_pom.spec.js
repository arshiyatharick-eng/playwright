const{test,expect}=require('@playwright/test');
const { homepage } = require('../pages/homepage');

test("homepage",async({page})=>{
    const Homepage = new homepage(page);
    await Homepage.launchurl();
    await Homepage.loginfunction();
    await page.waitForTimeout(2000);
    

});