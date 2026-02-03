const{expect} = require('@playwright/test');
exports.homepage= class homepage {

constructor(page){
    this.page= page;
    this.username= "#username";
    this.password="//input[@type='password']";
    this.login="//span[text()='Sign in']";

}
async launchurl(){
    await this.page.goto("https://adminpanel.orderbit.app/");
    //await expect(await this.page.tohaveURL("https://adminpanel.orderbit.app/"));
}

async loginfunction(){
    await this.page.locator(this.username).fill("arshiya@yyy.com");
    await this.page.locator(this.password).fill("Zaina#786");
    await this.page.locator(this.login).click();

}
}