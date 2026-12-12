import{test, Page,expect,Locator} from '@playwright/test';

test('Error Message Validation', async ({page})=>{

  await page.goto("https://wingify.com/free-trial/");
 
  let emailInput:Locator = page.locator("#free-trial-step1-email");
  await emailInput.fill("abc");

  await page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox").check();
  await page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox").check();

  await page.getByText("Create a Free Trial Account").click();

 let err_msg = await page.getByText("The email address you entered is incorrect.").textContent();
 console.log(err_msg);

 expect(err_msg).toContain("The email address you entered is incorrect.");
  await page.pause();
});