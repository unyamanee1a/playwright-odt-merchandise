import { Locator, Page } from "@playwright/test";
import { expect } from "../fixtures";
type InputField = "firstName" | "lastName" | "email" | "zipCode";
export class CheckoutPage {
  readonly page: Page;
  readonly title: Locator;
  readonly shippingDetailTitle: Locator;
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly emailField: Locator;
  readonly zipCodeField: Locator;
  readonly confirmPaymentButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = this.page.getByText("check out");
    this.shippingDetailTitle = this.page.getByTestId("shipping-address-title");
    this.firstNameField = this.page.getByTestId("firstname-field");
    this.lastNameField = this.page.getByTestId("lastname-field");
    this.emailField = this.page.getByTestId("email-field");
    this.zipCodeField = this.page.getByTestId("zipcode-field");
    this.confirmPaymentButton = this.page.getByTestId("confirm-payment-button");
    this.errorMessage = this.page.getByTestId("error-message-label")
  }

  async fillInformation(input: InputField, value: string) {
    switch (input) {
      case "firstName":
        await expect(this.firstNameField).toBeVisible();
        await this.firstNameField.fill(value);
        break;
      case "lastName":
        await expect(this.lastNameField).toBeVisible();
        await this.lastNameField.fill(value);
        break;
      case "email":
        await expect(this.emailField).toBeVisible();
        await this.emailField.fill(value);
        break;
      case "zipCode":
        await expect(this.zipCodeField).toBeVisible();
        await this.zipCodeField.fill(value);
        break;
      default:
        throw new Error(`Unknown input field: ${input}`);
    }
  }

  async confirmPayment(){
   await expect(this.confirmPaymentButton).toBeVisible()
   await this.confirmPaymentButton.click()
  }

  async validateSuccessfully(){
   await expect(this.errorMessage).not.toBeVisible()
  }
  
  async errorMessageDisplay(message: string){
    const msg = await this.errorMessage.textContent()
    await expect(this.errorMessage).toBeVisible()
    await expect(msg).toContain(message)
    
  }

}
