import { expect, test } from "../fixtures";

test.describe("Customer login to ODT X Merchandise website", () => {

  test.beforeEach(async ({ page }) => {
    await page.goto("https://merchandise-dev.odds.team/index.html");
  });

  test("TC001: Login with valid credentials (customer1)", async ({ loginPage, productPage }) => {
    await test.step("customer on the login page", async () => {
      await loginPage.shouldBeDisplayed();
    });

    await test.step("customer fill in valid username and password", async () => {
      await loginPage.fillUsername("customer1");
      await loginPage.fillPassword("password");
    });

    await test.step("customer click login button", async () => {
      await loginPage.clickLoginButton();
    });

    await test.step("customer should be taken to homepage", async () => {
      await productPage.shouldBeDisplayed();
    });
  });
  test("TC002: Login with valid credentials (customer2)", async ({ loginPage, productPage }) => {
    await test.step("customer on the login page", async () => {
      await loginPage.shouldBeDisplayed();
    });

    await test.step("customer fill in valid username and password", async () => {
      await loginPage.fillUsername("customer2");
      await loginPage.fillPassword("password");
    });

    await test.step("customer click login button", async () => {
      await loginPage.clickLoginButton();
    });

    await test.step("customer should be taken to homepage", async () => {
      await productPage.shouldBeDisplayed();
    });
  });
  test("TC003: Login with invalid username", async ({ loginPage }) => {
    await test.step("customer on the login page", async () => {
      await loginPage.shouldBeDisplayed();
    });

    await test.step("customer fill in invalid username", async () => {
      await loginPage.fillUsername("invaliduser");
      await loginPage.fillPassword("password");
    });

    await test.step("customer click login button", async () => {
      await loginPage.clickLoginButton();
    });

    await test.step("customer should see error message", async () => {
      await loginPage.errorMessageDisplay();
      await expect(loginPage.errorMessage).toHaveText("Invalid username or password.");
    });

    await test.step("customer should remains on login page" , async () => {
        await loginPage.shouldBeDisplayed();
    })
  });
  test("TC004: Login with invalid password", async ({ loginPage }) => {
    await test.step("customer on the login page", async () => {
      await loginPage.shouldBeDisplayed();
    });

    await test.step("customer fill in invalid username", async () => {
      await loginPage.fillUsername("customer1");
      await loginPage.fillPassword("wrongpassword");
    });

    await test.step("customer click login button", async () => {
      await loginPage.clickLoginButton();
    });

    await test.step("customer should see error message", async () => {
      await loginPage.errorMessageDisplay();
      await expect(loginPage.errorMessage).toHaveText("Invalid username or password.");
    });

    await test.step("customer should remains on login page" , async () => {
        await loginPage.shouldBeDisplayed();
    })
  });
  test("TC005: Login with empty credentials", async ({ loginPage }) => {
    await test.step("customer on the login page", async () => {
      await loginPage.shouldBeDisplayed();
    });

    await test.step("customer click login button", async () => {
      await loginPage.clickLoginButton();
    });

    await test.step("customer should see error message", async () => {
      await loginPage.errorMessageDisplay();
      await expect(loginPage.errorMessage).toHaveText("Invalid username or password.");
    });

    await test.step("customer should remains on login page" , async () => {
        await loginPage.shouldBeDisplayed();
    })
  });

});
