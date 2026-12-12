import{test, expect} from '@playwright/test';

test('verify page loaded', async ({page})=>{

    await page.goto(
        "https://app.thetestingacademy.com/playwright/multiple_element_filter",
        {
            timeout : 3000,
            waitUntil:'load',//default is load, networkidle when we want wholepage loaded and othing to load
            referer: 'https://google.com'
        }
    );
})