import {test, expect} from "@playwright/test";
import { ProductsApi } from "../../src/api/products.api";


test('Product endpoints return data', async ({request}) => {
    const resp = await request.get('/products');
    expect(resp.status()).toBe(200);

    const body = await resp.json();
    expect(Array.isArray(body.data)).toBe(true);
});

test('Api lists products', async ({request})  => {
    const api = new ProductsApi(request);
    const body = await api.getproducts();
    expect(body.data.length).toBeGreaterThan(0);

})