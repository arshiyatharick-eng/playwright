const{expect}= require('@playwright/test');

exports.amazon= class amazon{
constructor(page){
    this.page=page;
    this.searchbar="//input[@id='twotabsearchtextbox']";
    this.submit='[id="nav-search-submit-button"]';
    this.product='//h2[@aria-label="Sponsored Ad - iPhone 17 Pro 512 GB: 15.93 cm (6.3″) Display with Promotion up to 120Hz, A19 Pro Chip, Breakthrough Battery Life, Pro Fusion Camera System with Center Stage Front Camera; Cosmic Orange"]/span[text()="iPhone 17 Pro 512 GB: 15.93 cm (6.3″) Display with Promotion up to 120Hz, A19 Pro Chip, Breakthrough Battery Life, Pro Fusion Camera System with Center Stage Front Camera; Cosmic Orange"]'
}
async LaunchURL(){
    await this.page.goto("https://www.amazon.in/");

}
async SearchBar(){
    await this.page.locator(this.searchbar).fill("iphone");
    await this.page.locator(this.submit).click();
}
async productclick(){
    await this.page.locator(this.product).click();
}

}