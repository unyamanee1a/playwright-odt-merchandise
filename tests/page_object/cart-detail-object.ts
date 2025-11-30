import { Locator, Page, expect } from "@playwright/test";

export class CartDetailPage {
  readonly page: Page;
  readonly title: Locator;
  readonly quantity: Locator;
  readonly price: Locator;
  readonly subtotal: Locator;
  readonly cartItem: Locator;
  readonly checkOutButton: Locator;
  readonly summaryTitle: Locator;
  readonly removeItemButton: Locator;
  readonly emptyCartContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = this.page.getByText("your cart");
    this.quantity = this.page.getByTestId("quantity");
    this.price = this.page.getByTestId("price");
    this.subtotal = this.page.getByTestId("subtotal-price");
    this.cartItem = page.getByTestId("cart-item");
    this.checkOutButton = this.page.getByTestId("checkout-button");
    this.summaryTitle = this.page.getByTestId("cart-summary-title");
    this.removeItemButton = this.page.getByTestId("remove-from-cart-button");
    this.emptyCartContainer = this.page.getByTestId("empty-cart-container");
  }

  async shouldBeDisplay() {
    await expect(this.title).toBeVisible();
  }

  async inputQuantity(amount: string) {
    await this.quantity.fill(amount);
    await this.quantity.press("Enter");
  }

  async calculateSubtotalPrice() {
    const priceStr = await this.price.textContent();
    const quantityStr = await this.quantity.inputValue();
    const price = parseFloat((priceStr ?? "0").replace(/[^0-9.-]+/g, "")) || 0;
    const quantity = parseInt(quantityStr ?? "0", 10) || 0;

    const expectedSubtotal = price * quantity;

    const subtotalStr = await this.subtotal.textContent();
    const subtotal = parseFloat(subtotalStr ?? "0") || 0;

    await expect(subtotal).toBe(expectedSubtotal);
  }

  async getPriceFormProduct(index: number) {
    const price = await this.price.nth(index - 1).textContent();
    return price;
  }

  async totalSummaryShouldMatch(expectedTotal: number) {
    const summary = await this.page.getByTestId("subtotal-price").textContent();
    const total = parseFloat(summary ?? "0");
    expect(total).toBe(expectedTotal);
  }

  async removeItem() {
    await expect(this.removeItemButton).toBeVisible();
    await this.removeItemButton.click();
  }

  async emptyCartMassageShow(msg: string) {
    await expect(this.page.getByText(msg)).toBeVisible();
  }

  async continueMessageShow(msg: string) {
    const button = await this.page.getByText(msg).first();
    await expect(button).toBeVisible();
  }

  async cartEmpty() {
    await expect(this.emptyCartContainer).toBeVisible();
  }

  async checkOut(){
     await expect(this.checkOutButton).toBeVisible();
     await this.checkOutButton.click()
  }

  async checkOutButtonDisappeared() {
    await expect(this.checkOutButton).not.toBeVisible();
  }

  async totalPriceShouldBeUpdatedTo(price: string) {
    const p = await this.subtotal.textContent();
    await expect(p).toContain(price);
  }

  async countProduct(amount: number) {
    await expect(this.cartItem).toHaveCount(amount);

    // const productAmount = await this.cartItem.count()
    // expect(productAmount).toBe(amount)
  }

  async individualPriceShow(price: string, index: number = 0) {
    const priceValue = await this.price.nth(index - 1).textContent();
    expect(priceValue?.trim()).toBe(price);
  }
}
