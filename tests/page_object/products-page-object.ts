
import { Locator, Page } from "@playwright/test";
import { expect } from "../fixtures";

export class ProductPage {
    readonly page: Page
    readonly title: Locator
    readonly topic: Locator
    readonly cartIcon: Locator
    readonly hamburgerIcon: Locator
    readonly addItemButtons: Locator
    readonly removeItemButtons: Locator
    readonly countItem: Locator



    constructor(page: Page) {
        this.page = page
        this.title = this.page.getByTestId('shop-title')
        this.topic = this.page.getByText('products')
        this.cartIcon = this.page.getByTestId("cart").locator("path")
        this.hamburgerIcon = this.page.getByRole("menu")
        this.addItemButtons = this.page.getByTestId("add-to-cart-button")
        this.removeItemButtons = this.page.getByTestId("remove-from-cart-button")
        this.countItem = this.page.getByTestId("cart-items-count")
    }

    async shouldBeDisplayed() {
        await expect(this.title).toBeVisible()
        await expect(this.topic).toBeVisible()
    }

  async addItem(index: number = 0) {
        const button = this.addItemButtons.nth(index)
        await expect(button).toBeVisible()
        await button.click()
    }

    async removeItem(index: number = 0) {
        const button = this.removeItemButtons.nth(index)
        await expect(button).toBeVisible()
        await button.click()
    }

    async cartIconDisplayCount(number: number) {
        await expect(this.countItem).toHaveText(`${number}`)
    }

    async clickCartIcon(){
        await this.cartIcon.click()
    }

}

