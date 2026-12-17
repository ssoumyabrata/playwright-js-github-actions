import { Page, Locator } from '@playwright/test';
import { Endpoints } from '../api/endpoints';

export class HomePage {
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly sortDropdown: Locator;
    readonly productNames: Locator;
    readonly searchCaption: Locator;
    readonly results: Locator;
    readonly resultProductNames: Locator;

    constructor(private readonly page: Page) {
        this.searchBox = page.getByTestId('search-query');
        this.searchButton = page.getByTestId('search-submit');
        this.sortDropdown = page.getByTestId('sort');
        this.productNames = page.getByTestId('product-name');
        this.searchCaption = page.getByTestId('search-caption');
        this.results = page.getByTestId('search_completed');
        this.resultProductNames = this.results.getByTestId('product-name');
    }

    async goto() {
        await this.page.goto('/');
    }

    async search(term: string) {
        const response = this.page.waitForResponse((r) => {
            const request = r.request();
            return (
                request.method() === 'QUERY' &&
                new URL(r.url()).pathname.endsWith(Endpoints.productSearch) &&
                (request.postDataJSON() as { q?: string }) === term &&
                r.ok()
            );
        });
        await this.searchBox.fill(term);
        await this.searchButton.click();
        await response;
    }

    async sortBy(option: string) {
        await this.sortDropdown.selectOption(option);
    }

    async getProductNames() {
        return this.productNames.allTextContents();
    }
}
