import { Locator, Page } from "@playwright/test";
import { expect } from "../fixtures";
export class LoginPage {
  readonly page: Page;
  readonly title: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = this.page.getByText("ODT x merchandise");
    this.usernameInput = this.page.getByTestId("login-field");
    this.passwordInput = this.page.getByTestId("password-field");
    this.submitButton = this.page.getByTestId("submit-button");
    this.errorMessage = this.page.getByTestId("error-message-label");
  }

  async shouldBeDisplayed() {
    await expect(this.title).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async loginWith(username: string, password: string) {
    await this.shouldBeDisplayed();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.clickLoginButton();
  }
  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLoginButton() {
    await this.submitButton.click();
  }

  async errorMessageDisplay() {
    await expect(this.errorMessage).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.shouldBeDisplayed();
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }
}
