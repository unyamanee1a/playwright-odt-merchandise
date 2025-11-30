import { expect, test } from "../fixtures";

test.describe("Customer manage shopping cart", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://merchandise-dev.odds.team/");
  });

  test("TC006: Add product to cart", async ({ loginPage, productPage }) => {
    await test.step("customer login", async () => {
      await loginPage.loginWith("customer1", "password");
    });

    await test.step("customer on the product detail page", async () => {
      await productPage.shouldBeDisplayed();
    });

    await test.step("customer click add to cart button", async () => {
      await productPage.addItem();
    });

    await test.step("Product should added to cart successfully customer should see  cart icon shows updated item count", async () => {
      await productPage.cartIconDisplayCount(1);
    });
  });

  test("TC007: Update product quantity in cart", async ({
    loginPage,
    productPage,
    cartPage,
  }) => {
    await test.step("customer login", async () => {
      await loginPage.loginWith("customer1", "password");
    });

    await test.step("customer on the product detail page", async () => {
      await productPage.shouldBeDisplayed();
    });

    await test.step("customer add product to cart", async () => {
      await productPage.addItem();
    });

    await test.step("customer go to cart page", async () => {
      await productPage.clickCartIcon();
    });

    await test.step("customer should taken to cart page", async () => {
      await cartPage.shouldBeDisplay();
    });

    await test.step("customer increase quantity", async () => {
      await cartPage.inputQuantity("3");
    });

    await test.step("quantity should updated successfully", async () => {
      const quantityValue = await cartPage.quantity.inputValue();
      expect(quantityValue).toBe("3");
    });

    await test.step("cart subtotal recalculated and total price should updated correctly", async () => {
      await cartPage.calculateSubtotalPrice();
    });
  });

  test("TC008: Remove product from cart", async ({
    loginPage,
    productPage,
    cartPage,
  }) => {
    await test.step("customer login", async () => {
      await loginPage.loginWith("customer1", "password");
    });

    await test.step("customer on the product detail page", async () => {
      await productPage.shouldBeDisplayed();
    });

    await test.step("customer add product to cart", async () => {
      await productPage.addItem();
    });

    await test.step("customer go to cart page", async () => {
      await productPage.clickCartIcon();
    });

    await test.step("customer should taken to cart page", async () => {
      await cartPage.shouldBeDisplay();
    });

    await test.step("customer click Remove from cart", async () => {
      await cartPage.removeItem();
    });

    await test.step("product should remove form cart", async () => {
      await cartPage.checkOutButtonDisappeared();
    });

    await test.step("total price should be updated", async () => {
      await cartPage.totalPriceShouldBeUpdatedTo("0.00");
    });

    await test.step("customer should see empty cart and message no item in cart", async () => {
      await cartPage.cartEmpty();
      await cartPage.emptyCartMassageShow("No item in cart.");
    });
  });

  test("TC009: View empty cart", async ({
    loginPage,
    productPage,
    cartPage,
  }) => {
    await test.step("customer login", async () => {
      await loginPage.loginWith("customer2", "password");
    });

    await test.step("customer on the product detail page", async () => {
      await productPage.shouldBeDisplayed();
    });

    await test.step("customer ensure cart is empty", async () => {
      await productPage.cartIconDisplayCount(0);
    });

    await test.step("customer go to cart page", async () => {
      await productPage.clickCartIcon();
    });

    await test.step("customer should see empty cart message  no item in cart", async () => {
      await cartPage.emptyCartMassageShow("No item in cart.");
    });

    await test.step("customer should see continue shopping button visible", async () => {
      await cartPage.continueMessageShow("continue shopping");
    });

    await test.step("customer should see cart shows 0 items", async () => {
      await cartPage.cartEmpty();
    });

    await test.step("customer should see total amount is 0", async () => {
      await cartPage.totalPriceShouldBeUpdatedTo("0");
    });
  });

  test("TC010: Add multiple products to cart", async ({
    loginPage,
    productPage,
    cartPage,
  }) => {
    await test.step("customer login", async () => {
      await loginPage.loginWith("customer1", "password");
    });

    await test.step("customer on the product detail page", async () => {
      await productPage.shouldBeDisplayed();
    });

    await test.step("customer add first product to cart", async () => {
      await productPage.addItem();
    });

    await test.step("customer add second product to cart", async () => {
      await productPage.addItem(1);
    });

    await test.step("customer go to cart page", async () => {
      await productPage.clickCartIcon();
    });

    await test.step("customer should taken to cart page", async () => {
      await cartPage.shouldBeDisplay();
    });

    await test.step("both products should displayed in cart", async () => {
      await cartPage.countProduct(2);
    });

    await test.step("cart count should shows correct number", async () => {
      await productPage.cartIconDisplayCount(2);
    });

    await test.step("individual prices and total should calculated correctly", async () => {
      await cartPage.individualPriceShow("79.69", 1);
      await cartPage.individualPriceShow("206.20", 2);
      await cartPage.totalSummaryShouldMatch(285.89);
    });
  });

  test("TC011: Checkout with all valid information", async ({
    loginPage,
    productPage,
    cartPage,
    checkoutPage,
    resultPage,
  }) => {
    await test.step("customer login with customer1", async () => {
      await loginPage.loginWith("customer1", "password");
    });
    await test.step("customer add product to cart", async () => {
      await productPage.addItem();
    });

    await test.step("customer proceed to checkout", async () => {
      await productPage.clickCartIcon();
      await cartPage.checkOut();
    });

    await test.step("customer fill in First name: Geeky", async () => {
      await checkoutPage.fillInformation("firstName", "Geeky");
    });

    await test.step("customer fill in Last name: Base", async () => {
      await checkoutPage.fillInformation("lastName", "Base");
    });

    await test.step("customer fill in Email address: test@mailinator.com", async () => {
      await checkoutPage.fillInformation("email", "test@mailinator.com");
    });

    await test.step("customer fill in Zip code: 12345", async () => {
      await checkoutPage.fillInformation("zipCode", "12345");
    });

    await test.step("customer click button confirm payment", async () => {
      await checkoutPage.confirmPayment();
    });

    await test.step("all fields should validated successfully", async () => {
      await checkoutPage.validateSuccessfully();
    });

    await test.step("user should redirected to order confirmation page", async () => {
      await resultPage.resultPageDisplay();
    });

    await test.step("order confirmation should displayed", async () => {
      await resultPage.confirmOrderMessageDisplay(
        "Your order confirmation has been sent to your mailbox."
      );
    });
  });

  test("TC012: Checkout with invalid email domain", async ({
    loginPage,
    productPage,
    cartPage,
    checkoutPage,
  }) => {
    await test.step("customer login with customer1", async () => {
      await loginPage.loginWith("customer1", "password");
    });

    await test.step("customer add product to cart", async () => {
      await productPage.addItem();
    });

    await test.step("customer proceed to checkout", async () => {
      await productPage.clickCartIcon();
      await cartPage.checkOut();
    });

    await test.step("customer fill in First name: Code", async () => {
      await checkoutPage.fillInformation("firstName", "Code");
    });

    await test.step("customer fill in Last name: Git", async () => {
      await checkoutPage.fillInformation("lastName", "Git");
    });

    await test.step("customer fill in Email address: test@gmail.com", async () => {
      await checkoutPage.fillInformation("email", "test@gmail.com");
    });

    await test.step("customer fill in Zip code: 54321", async () => {
      await checkoutPage.fillInformation("zipCode", "54321");
    });

    await test.step("customer click button confirm payment", async () => {
      await checkoutPage.confirmPayment();
    });

    await test.step("email validation error should displayed", async () => {
      await checkoutPage.errorMessageDisplay(
        "We support only email address with domain mailinator.com."
      );
    });
  });

  test("TC013: Checkout with invalid zip code format", async ({
    loginPage,
    productPage,
    cartPage,
    checkoutPage,
  }) => {
    await test.step("customer login with customer1", async () => {
      await loginPage.loginWith("customer1", "password");
    });

    await test.step("customer add product to cart", async () => {
      await productPage.addItem();
    });

    await test.step("customer proceed to checkout", async () => {
      await productPage.clickCartIcon();
      await cartPage.checkOut();
    });

    await test.step("customer fill in First name: Code", async () => {
      await checkoutPage.fillInformation("firstName", "Code");
    });

    await test.step("customer fill in Last name: Git", async () => {
      await checkoutPage.fillInformation("lastName", "Git");
    });

    await test.step("customer fill in Email address: test@mailinator.com", async () => {
      await checkoutPage.fillInformation("email", "test@mailinator.com");
    });

    await test.step("customer fill in Zip code: 543", async () => {
      await checkoutPage.fillInformation("zipCode", "543");
    });

    await test.step("customer click button confirm payment", async () => {
      await checkoutPage.confirmPayment();
    });

    await test.step("zip code validation error should displayed", async () => {
      await checkoutPage.errorMessageDisplay(
        "We support only 5 digits zip code."
      );
    });
  });

  test("TC014: Checkout with empty required fields", async ({
    loginPage,
    productPage,
    cartPage,
    checkoutPage,
    resultPage,
  }) => {
    await test.step("customer login with customer1", async () => {
      await loginPage.loginWith("customer1", "password");
    });

    await test.step("customer add product to cart", async () => {
      await productPage.addItem();
    });

    await test.step("customer proceed to checkout", async () => {
      await productPage.clickCartIcon();
      await cartPage.checkOut();
    });

    await test.step("customer leave First name field empty", async () => {
      await checkoutPage.fillInformation("firstName", "");
    });

    await test.step("customer leave Last name field empty", async () => {
      await checkoutPage.fillInformation("lastName", "");
    });

    await test.step("customer leave Email address field empty", async () => {
      await checkoutPage.fillInformation("email", "");
    });

    await test.step("customer leave Zip code field empty", async () => {
      await checkoutPage.fillInformation("zipCode", "");
    });

    await test.step("customer click button confirm payment", async () => {
      await checkoutPage.confirmPayment();
    });

    await test.step("validation errors should displayed for all empty required fields", async () => {
      await checkoutPage.errorMessageDisplay("First name is required");
      await checkoutPage.fillInformation("firstName", "Code");
      await checkoutPage.confirmPayment();
      await checkoutPage.errorMessageDisplay("Last name is required");
      await checkoutPage.fillInformation("lastName", "Git");
      await checkoutPage.confirmPayment();
      await checkoutPage.errorMessageDisplay("Email address is required");
      await checkoutPage.fillInformation("email", "test@mailinator.com");
      await checkoutPage.confirmPayment();
      await checkoutPage.errorMessageDisplay("Zip code is required.");
    });
  });

  test("TC015: Checkout with zip code containing non-numeric characters", async ({
    loginPage,
    productPage,
    cartPage,
    checkoutPage,
    resultPage,
  }) => {
    await test.step("customer login with customer2", async () => {
      await loginPage.loginWith("customer2", "password");
    });

    await test.step("customer add product to cart", async () => {
      await productPage.addItem();
    });

    await test.step("customer proceed to checkout", async () => {
      await productPage.clickCartIcon();
      await cartPage.checkOut();
    });

    await test.step("customer fill in First name: Sarah", async () => {
      await checkoutPage.fillInformation("firstName", "Sarah");
    });

    await test.step("customer fill in Last name: Williams", async () => {
      await checkoutPage.fillInformation("lastName", "Williams");
    });

    await test.step("customer fill in Email address: sarah@mailinator.com", async () => {
      await checkoutPage.fillInformation("email", "sarah@mailinator.com");
    });

    await test.step("customer fill in Zip code: 12A45", async () => {
      await checkoutPage.fillInformation("zipCode", "12A45");
    });

    await test.step("customer click button confirm payment", async () => {
      await checkoutPage.confirmPayment();
    });

    await test.step("zip code validation error should displayed", async () => {
      await checkoutPage.errorMessageDisplay(
        "We support only 5 digits zip code."
      );
    });
  });
});
