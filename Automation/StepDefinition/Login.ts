import { Given, Then, When } from "@cucumber/cucumber";
import {login} from '../TestData/ecommerce.json'
import {URL} from '../TestData/Config.json'
import {LoginPage} from '../PageObjectmodel/LoginPage'

let lp= new LoginPage();

// Interface: Browser, BrowserContext, Page
// let browser:Browser;
// let context:BrowserContext;
// let page:Page; //undefined->page

// Im going to call browser from hook.ts and pagfixture.ts

// let browser: Browser, context: BrowserContext, page: Page;

// Given("I launch the chrome broswer", async () => {
//   //1. Launch chrome/firefox/webkit browser -> browser: default in headless (true)
//   browser = await chromium.launch({
//     headless: false,
//     args: ["--start-maximized"],
//   });
//   //2. Choose incognito window
//   context = await browser.newContext({ viewport: null });
//   //3. Launch the webpage
//   //page = await browser.newPage(); //via browser
//   page = await context.newPage(); //via incognito window
// });

// # rocky@testing.com
// # Gps2345
When("I navigate to ecommerce test website", async function () {
  // Write code
   await lp.NavigateUrl(URL.loginurl);
});

Then("I enter username", async function () {
  // Write code
  await lp.Email(login.username);
});

Then("I enter password", async function () {
  // Write code
  await lp.Password(login.password);
});

Then("I click login button", async function () {
   await lp.Submit();
});