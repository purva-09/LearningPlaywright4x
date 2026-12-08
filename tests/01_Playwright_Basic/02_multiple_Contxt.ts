import { chromium } from "@playwright/test";

async function multiuserTest(){

    let browser = await chromium.launch({headless: false});
    let admincontext = await browser.newContext();
    let adminpage = await admincontext.newPage();
    console.log("Admin: to login page");

    //viewer

    let viewerconext = await browser.newContext();
    let viewerpage = await viewerconext.newPage();
    await viewerpage.goto("https://app.vwo.com/login");
    console.log("Viewer: to login page");

    await admincontext.close();
    await viewerconext.close();
    await browser.close();


}

multiuserTest();