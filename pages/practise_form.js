const{expect} = require('@playwright/test');
exports.practise_form = class practise_form {

    constructor(page) {
        this.page= page;
        this.firstname= "#firstName";
        this.lastname ="#lastName";
        this.email="//input[@id='userEmail']"
        this.gender="//label[@for='gender-radio-1']";
        this.mobilenumber="#userNumber";
        this.date="#dateOfBirthInput";
        this.hobbies="//label[@for='hobbies-checkbox-2']";
        this.address="#currentAddress";
        //this.uploadfiles="#uploadPicture";
        this.state='//div[@class=" css-yk16xz-control"]/div[@class=" css-1wy0on6"]';
        this.city='//div[@id="city"]/div/div/div[@class=" css-tlfecz-indicatorContainer"]';

        this.submit="[id='submit']";
    }
    async LaunchURL(){
        await this.page.goto("https://demoqa.com/automation-practice-form");
    }
    async FillDetails(){
        await this.page.locator(this.firstname).fill("Madhu");
        await this.page.locator(this.lastname).fill("gunasekaran");
        await this.page.locator(this.email).fill("abc@yyy.com");
        await this.page.click(this.gender);
        await this.page.locator(this.mobilenumber).fill("1234567890");
        await this.page.locator(this.date).fill("2025-12-25");
        //await expect this.page.locator(this.date).toHaveValue("2025-12-25");
        await this.page.click(this.hobbies);
        await this.page.locator(this.address).fill("chennai");
        
    }
    async Dropdown(){
        
        await this.page.locator(this.state).click();
        await this.page.getByText('NCR',{exact:true}).click();
        await this.page.locator(this.city).click();
        await this.page.getByText('Delhi',{exact:true}).click();
        
    }
    async submitform(){
        //await this.page.locator(this.dropdown).click();
        await this.page.locator(this.submit).click();
    }
}
