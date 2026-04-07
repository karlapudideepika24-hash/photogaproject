export default class PageObj {
   constructor(page) {
    this.page = page;
    //signup locators
    this.signuplink = page.getByText('Sign Up');
    this.signupusername  = page.getByPlaceholder('Enter your user name');
    this.signupemail = page.getByPlaceholder('Enter your email');
    this.signupnewpassword = page.locator('.flex-1.outline-none');
    this.signupconfirmnewpassword = page.locator('.flex-1 outline-none');
    this.singupbutton = page.getByRole('button'  , {name: 'Sign up'});

    //sign in locators
    this.singinlink = page.getByText('Sign In');
    this.singinemail = page.getByPlaceholder('Enter your email');
    this.signinpassword = page.locator('.flex-1.outline-none');
    this.signinbutton = page.getByRole('button',{name: 'Sing in' });

   }

   //signup actions
    async gotoSingUp() {
        await this.page.goto('https://13.127.122.73.nip.io/',{ timeout: 30000 });
        await this.page.signuplink.click();
       
    }

   async fillSignUpForm(username, email, password) {
        await this.signuplink.click({ timeout: 30000 });
        await this.signupusername.fill('karlapudi deepika');
        await this.signupemail.fill('Deepika@24');
        await this.signupnewpassword.fill('Deepika@24');
        await this.signupconfirmnewpassword.fill('Deepika@24');
        await this.singupbutton.click();
    }
    async gotoSignIn(email , password) {
        await this.singinlink.click({ timeout: 30000 });
        await this.singinemail.fill('karlapudideepika24@gmail.com');
        await this.signinpassword.fill('Deepika@24');
        await this.signinbutton.click();
    }
    
}

