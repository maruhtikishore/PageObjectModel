import { expect } from "playwright/test"
import { pageFixture } from "../Utils/PageFixture"

export class RegisterPage{
    private RegisterDetail ={
           FirstScreenShot: {path:'../../screenshot/FirstRegister.png'},
           RegisterButton : "//div[@class='list-group mb-3']//child::a[text()=' Register']",
           SecondScreenShot: {path:'../../screenshot/Second.png'},
           FirstName: "First Name",
           LastName: "Last Name",
           Email: "E-Mail",
           Telephone:"Telephone",
           Password:"//input[@name='password']",
           ConfirmPassword:"//input[@name='confirm']",
           NewsRadio:"//label[@for='input-newsletter-yes']",
           AgreementCheck:"//label[@for='input-agree']",
           Continue:"//input[@value='Continue']",
           ThirdScreenShot:{path:'../../screenshot/result.png'}
           

    }

    async Title(Title:string) {
        await expect(pageFixture.page).toHaveTitle(Title);
    }
    async URL (URL:string){
        await expect(pageFixture.page).toHaveURL(URL);
    }
    async FirstScreenshot()
    {
        await pageFixture.page.screenshot(this.RegisterDetail.FirstScreenShot)
    }
    async RegisterButton()
    {
        await pageFixture.page.locator(this.RegisterDetail.RegisterButton).click()
    }
    async SecondScreenShot() {
    await pageFixture.page.screenshot(this.RegisterDetail.SecondScreenShot);
    }
    async FirstName(FirstName:string)
    {
    await pageFixture.page.getByPlaceholder(this.RegisterDetail.FirstName).fill(FirstName);
    }
     async LastName(LastName:string)
     {
    await pageFixture.page.getByPlaceholder(this.RegisterDetail.LastName).fill(LastName);
     }
      async Email(Email:string)
      {
    await pageFixture.page.getByPlaceholder(this.RegisterDetail.Email).fill(Email);
      }
       async PhoneNumber(PhoneNumber:string)
       {
    await pageFixture.page.getByPlaceholder(this.RegisterDetail.Telephone).pressSequentially(PhoneNumber);
       }
    async password(password:string)
    {
    await pageFixture.page.locator(this.RegisterDetail.Password).fill(password);
    }
    async Conpassword(Conpassword:string)
    {
    await pageFixture.page.locator(this.RegisterDetail.ConfirmPassword).fill(Conpassword);
    }
    async Submit()
    {
    await pageFixture.page.locator(this.RegisterDetail.NewsRadio).click();
    await pageFixture.page.locator(this.RegisterDetail.AgreementCheck).click();
    await pageFixture.page.locator(this.RegisterDetail.Continue).click();
    }

    async ThirdScreenShot()
    {
    await pageFixture.page.screenshot(this.RegisterDetail.ThirdScreenShot);
    }


}