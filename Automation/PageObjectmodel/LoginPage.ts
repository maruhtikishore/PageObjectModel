import { pageFixture } from "../Utils/PageFixture"


export class LoginPage{
   private Elementlocator = {
    email :'E-Mail Address',  
    password:'Password', 
    submit:"//input[@value='Login']"    
   }

   async NavigateUrl(url:string)
   {
     await pageFixture.page.goto(url);
   }

   async Email(email:string)
   {
    await pageFixture.page.getByPlaceholder(this.Elementlocator.email).fill(email);
   }

   async Password(password:string)
   {
    await pageFixture.page.getByPlaceholder(this.Elementlocator.password).fill(password);
   }

   async Submit()
   {
     await pageFixture.page.click(this.Elementlocator.submit);
   }
}