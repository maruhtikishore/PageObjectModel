import { Page } from "playwright";

let page:Page; //undefined

export const pageFixture = {
   //Typecasting 
   page : undefined as unknown as Page
   // page : Page
}