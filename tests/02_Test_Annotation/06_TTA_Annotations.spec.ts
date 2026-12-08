import {test, expect} from '@playwright/test';

test("Verify", async({page})=>{});

test.skip('checkout with paypal', async ({page})=>{
     // never executes
});

// Use test.only(...) temporarily to focus a test; remove .only before committing.
test('login as purva', async ({page})=>{
      // This runs with the rest of the suite, including on CI.
})

test.fail('cart total is wrong, BUG-451',async ()=>{
 expect(90).toBe(100);// actually returns 90
});

test.fixme('upload 2GB file', async () =>
{
 // skipped, but flagged as "needs fixing"
});

test('full regression report', async()=>{
    test.slow();
    console.log(test.info().timeout);
})

test('mobile layout', async ({page, browserName})=>{
test.fixme(browserName === 'webkit', 'Safari renders menu wrong');
await page.goto("https://sdet.live");
})