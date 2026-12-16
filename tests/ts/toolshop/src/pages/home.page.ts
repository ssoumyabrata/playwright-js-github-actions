import { Page, Locator } from "@playwright/test";

export class HomePage {
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly sortDropdown: Locator;
    readonly productNames: Locator;

    constructor(private readonly page: Page) {
        this.searchBox = page.getByTestId('search-query');
        this.searchButton = page.getByTestId('search-submit');
        this.sortDropdown = page.getByTestId('sort');
        this.productNames = page.getByTestId('product-name');
    }

    async goto() {
        await this.page.goto('/');
    }

    async search(term: string){
        await this.searchBox.fill(term);
        await this.searchButton.click();
    }

    async sortBy(option: string){
        await this.sortDropdown.selectOption(option);
    }

    async getProductNames(){
        return this.productNames.allTextContents();
    }
}