import { test as base } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { ProductsApi } from '../api/products.api';

type ToolshopFixtures = {
    home: HomePage;
    productsApi: ProductsApi;
};

export const test = base.extend<ToolshopFixtures>({
    home: async ({ page }, use) => {
        const home = new HomePage(page);
        await use(home);
    },

    /*
    Passing function 'use' inside another unnamed function here - is called CALLBACK Function.
    You are essentially telling Playwright:
    - Before use() — I have created this object for your test.
    - await use(home) — Take this object, execute your test, and return control to me when finished.
    - After use() — I will perform any necessary cleanup.
    One small correction: Playwright doesn't give back the object. It returns control to the fixture function.
    Also, explicit object destruction is not required here.JavaScript handles memory cleanup through garbage collection when the object is no longer reachable.
    This entire mechanism is called Fixture Lifecycle Management — Setup → Test Execution → Teardown.
    */

    productsApi: async ({ request }, use) => {
        const productsApi = new ProductsApi(request);
        await use(productsApi);
    },
});

export { expect } from '@playwright/test';
