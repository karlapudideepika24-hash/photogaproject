import {Given , When, Then } from '@cucumber/cucumber';
import {test , expect } from '@playwright/test';
import signinpage from '../pages/singinpage';

let pageobj;

Given('user goes to sign up with valid credentials' , async function (){
    pageobj = new signinpage(this.page);
    await pageobj.gotosinup ();
    await auth.singup('karlapudideepika', 
        'karlapudideepika24@gmail.com' ,
        ' Deepika@24'
    );
});

 When ('user navigates to sign in page',async function () {
    pageobj =new signinpage(this.page);
    await pageobj.gotosingin();
 });

 When('user signs in with valid credentials',async function () {
    await pageobj.singin(
        'karlapudideepika24@gmail.com',
        'Deepika@24'
    );
 });

 Then(' user went to home page',async function () {
    await expect(pageobj.homepage).toBeVisible();
 });
