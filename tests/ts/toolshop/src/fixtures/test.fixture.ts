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

    productsApi: async ({ request }, use) => {
        const productsApi = new ProductsApi(request);
        await use(productsApi);
    },
});

export { expect } from '@playwright/test';
