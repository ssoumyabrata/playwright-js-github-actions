const base = require('@playwright/test');


exports.customtest = base.test.extend({

    authenticatedPage : async ({browser}, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();
        const lUsername = page.locator('#userEmail')
        const lPassword = page.locator('#userPassword')
        const lSignIn = page.locator("#login")
        const lProduct = page.locator(".card-body")
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        console.log(await page.title());
        //await expect(page).toHaveTitle("Let's Shop")
        await lUsername.fill('soumyabratasaha8@gmail.com');
        await lPassword.fill('Password@1');
        await lSignIn.click();

        await lProduct.first().waitFor();
        console.log(await lProduct.allTextContents());

        await use(page);
// tear down
        await context.close();
    },

    createOrder : async({}, use) =>{

    }

})
