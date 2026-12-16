import {test, expect} from "../../src/fixtures/test.fixture";


test('Product endpoints return data', async ({request}) => {
    const resp = await request.get('/products');
    expect(resp.status()).toBe(200);

    const body = await resp.json();
    expect(Array.isArray(body.data)).toBe(true);
});

test('Api lists products', async ({productsApi})  => {
    const body = await productsApi.getproducts();
    expect(body.data.length).toBeGreaterThan(0);

})