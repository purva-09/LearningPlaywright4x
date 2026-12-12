import{test, expect, Locator} from '@playwright/test';

test('login test', async ({page})=>{

   await page.goto("https://app.wingify.com/");
    //css selector ->id->#value
    let userInput: Locator= page.locator("#login-username");
    await userInput.fill("test@gmail.com");

    let pwd: Locator= page.locator("#login-password");
    await pwd.fill("123");

    
    let signup:Locator = page.locator("#js-login-btn");
    await signup.click();
page.waitForTimeout(3000);
    let error_msg =page.locator("#js-notification-box-msg");
    
    expect(error_msg).toContainText("Your email, password, IP address or location did not match");

    await page.pause();

})