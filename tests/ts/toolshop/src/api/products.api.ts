import { APIRequestContext } from '@playwright/test';
import { Endpoints } from './endpoints';

export interface Product {
    id: string;
    name: string;
    price: number;
}

export interface ProductPage {
    data: Product[];
    total: number;
    current_page: number;
}

export class ProductsApi {
    constructor(private readonly request: APIRequestContext) {}

    async getproducts(): Promise<ProductPage> {
        const res = await this.request.get(Endpoints.products);

        if (!res.ok()) {
            throw new Error(`Get /products failed: ${res.status()}`);
        }
        return (await res.json()) as ProductPage;
    }
}
