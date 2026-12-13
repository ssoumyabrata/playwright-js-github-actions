import {test, expect} from "@playwright/test";

test('Product endpoints return data', async ({request}) => {
    const resp = await request.get('/products');
    expect(resp.status()).toBe(200);

    const body = await resp.json();
    expect(Array.isArray(body.data)).toBe(true);
});