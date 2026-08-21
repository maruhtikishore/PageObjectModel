import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "playwright/test";
import { pageFixture } from "../Utils/PageFixture";
import {Register} from "../TestData/ecommerce.json"
import{URL,Assertion} from '../TestData/Config.json'
import { RegisterPage } from "../PageObjectmodel/RegiaterPage";

// let browser: Browser, context: BrowserContext, page: Page
// Given('I Launch Browser', async function () {
//   browser = await chromium.launch({ headless: false,
//     args:["--start-maximized"]
//    })
//   context = await browser.newContext({ viewport: null })
//   page = await context.newPage()
// });

let details =new RegisterPage();
When('I Naviagte to the URL.', async function () {
  await pageFixture.page.goto(URL.Register);
});

Then('Assert Title and URL and took Screenshot', async function () {
  await details.Title(Assertion.Title);
  await details.URL(URL.Register);
  await details.FirstScreenshot();
});

Then('Click on the Register Button', async () => {
    await details.RegisterButton();
    await details.SecondScreenShot();
    await details.FirstName(Register.Firstname);
    await details.LastName(Register.Lastname);
    await details.Email(Register.Email);
    await details.PhoneNumber(Register.Phoneno);
    await details.password(Register.password);
    await details.Conpassword(Register.Conpassword);
    await details.Submit();
    await details.ThirdScreenShot();
    
})