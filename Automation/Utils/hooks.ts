import { After, Before, Given, setDefaultTimeout } from "@cucumber/cucumber";
import { Browser, BrowserContext, chromium, Page } from "playwright";
import { pageFixture } from "./PageFixture";


let browser: Browser, context: BrowserContext,page:Page

/*Given("I launch the chrome broswer", async () => {
  //1. Launch chrome/firefox/webkit browser -> browser: default in headless (true)
  browser = await chromium.launch({
    headless: false,
    args: ["--start-maximized"],
  });
  //2. Choose incognito window
  context = await browser.newContext({ viewport: null });

  //3. call pageFixture
    page = await context.newPage();
    //pageFixture.page = await context.newPage();
    pageFixture.page =  page
    
});*/
// Before hooks syntax: Before(logic),After(login)
 Before(async () => {
  //1. Launch chrome/firefox/webkit browser -> browser: default in headless (true)
  browser = await chromium.launch({
    headless: false,
    args: ["--start-maximized"],
  });
  //2. Choose incognito window
  context = await browser.newContext({ viewport: null });

  //3. call pageFixture
    page = await context.newPage();
    //pageFixture.page = await context.newPage();
    pageFixture.page =  page
    
});


After(async () => {
     setDefaultTimeout(70 * 1000)
     await pageFixture.page.close();
     await context.close();
     await browser.close();
})


