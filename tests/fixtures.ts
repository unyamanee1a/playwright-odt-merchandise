import { test as base } from "@playwright/test";
import { CartDetailPage } from "./page_object/cart-detail-object";
import { CheckoutPage } from "./page_object/checkout-ogject";
import { LoginPage } from "./page_object/login-object";
import { ProductPage } from "./page_object/products-page-object";
import { ResultPage } from "./page_object/result-object";

type Fixtures = {
  loginPage: LoginPage;
  productPage: ProductPage;
  cartPage: CartDetailPage
  checkoutPage: CheckoutPage
  resultPage: ResultPage
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartDetailPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  resultPage: async ({ page }, use) => {
    await use(new ResultPage(page));
  },
  
});

export { expect } from "@playwright/test";
