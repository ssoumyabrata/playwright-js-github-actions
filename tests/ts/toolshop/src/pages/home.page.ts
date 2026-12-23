import { Page, Locator, expect } from '@playwright/test';
import { Endpoints } from '../api/endpoints';
import { env } from '../../config/env';

export class HomePage {
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly sortDropdown: Locator;
    readonly productNames: Locator;
    readonly searchCaption: Locator;
    readonly results: Locator;
    readonly resultProductNames: Locator;
    readonly logInUser: Locator;

    constructor(private readonly page: Page) {
        this.searchBox = page.getByTestId('search-query');
        this.searchButton = page.getByTestId('search-submit');
        this.sortDropdown = page.getByTestId('sort');
        this.productNames = page.getByTestId('product-name');
        this.searchCaption = page.getByTestId('search-caption');
        this.results = page.getByTestId('search_completed');
        this.resultProductNames = this.results.getByTestId('product-name');
        this.logInUser = page.getByTestId('nav-menu');
    }

    async goto() {
        await this.page.goto('/');
    }

    async search(term: string) {
        const searchUrl = env.apiUrl + Endpoints.productSearch;

        const responsePromise = this.page.waitForResponse(searchUrl, { timeout: 15_000 });

        // const responsePromise = this.page.waitForResponse((r) => {
        //     const c1 = r.url() === searchUrl;
        //     const c2 = r.ok();
        //     console.log(`url matches: ${c1} | url: ${r.url()}`);
        //     console.log(`response ok: ${c2} | status: ${r.status()}`);
        //     return c1 && c2;
        // }, { timeout: 15_000 });

        await this.searchBox.fill(term);
        await this.searchButton.click();

        await responsePromise;
        await this.results.waitFor({ state: 'visible' });
    }

    async sortBy(option: string) {
        await this.sortDropdown.selectOption(option);
    }

    async getProductNames() {
        return this.productNames.allTextContents();
    }

    async verifyUserLoggedIn(fullName: string) {
        await expect(this.logInUser).toContainText(fullName);
    }
}
