import { Locator, Page } from "@playwright/test";
import { expect } from "../fixtures";

export class ResultPage {
  readonly page: Page;
  readonly thankyouMessage: Locator;
  readonly shippingDetailMessage: Locator;
  readonly sendEmailMessage: Locator;
  readonly backToStoreButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.thankyouMessage = this.page.getByText("Thank you for your order.");
    this.shippingDetailMessage = this.page.getByText(
      "Your order will be shipped within today."
    );
    this.sendEmailMessage = this.page.getByText(
      "Your order confirmation has been sent to your mailbox."
    );
    this.backToStoreButton = this.page.getByTestId("back-to-store-button");
  }

  async resultPageDisplay() {
    await expect(this.thankyouMessage).toBeVisible();
  }

  async confirmOrderMessageDisplay(message: string) {
    await expect(this.sendEmailMessage).toContainText(message);
  }
}
