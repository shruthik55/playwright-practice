
import { test, expect } from '@playwright/test';

test.describe('SauceDemo E2E Scenarios', () => {

  test('Scenario 1 - Login and complete a successful purchase', async ({ page }) => {

    // Step 1: Launch the application
    await page.goto('/');

    // Step 2: Login with valid credentials
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    // Step 3: Verify successful login
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');

    // Step 4: Add product to cart
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    // Step 5: Verify cart count
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    // Step 6: Open shopping cart
    await page.getByTestId('shopping-cart-link').click();

    // Step 7: Verify selected product
    await expect(page.getByTestId('title')).toHaveText('Your Cart');

    await expect(page.getByTestId('inventory-item-name'))
      .toHaveText('Sauce Labs Backpack');

    // Step 8: Click Checkout
    await page.getByTestId('checkout').click();

    // Step 9: Enter customer details
    await page.getByTestId('firstName').fill('John');
    await page.getByTestId('lastName').fill('Tester');
    await page.getByTestId('postalCode').fill('500001');

    // Step 10: Click Continue
    await page.getByTestId('continue').click();

    // Step 11: Verify checkout overview
    await expect(page.getByTestId('title'))
      .toHaveText('Checkout: Overview');

    await expect(page.getByTestId('inventory-item-name'))
      .toHaveText('Sauce Labs Backpack');

    // Step 12: Verify order amount
    await expect(page.getByTestId('subtotal-label'))
      .toHaveText('Item total: $29.99');

    await expect(page.getByTestId('tax-label'))
      .toHaveText('Tax: $2.40');

    await expect(page.getByTestId('total-label'))
      .toHaveText('Total: $32.39');

    // Step 13: Finish purchase
    await page.getByTestId('finish').click();

    // Step 14: Verify successful order confirmation
    await expect(page.getByTestId('complete-header'))
      .toHaveText('Thank you for your order!');

    await expect(page).toHaveURL(/checkout-complete\.html/);

  });

  test('Scenario 2 - Remove a product and complete checkout', async ({ page }) => {

    // Step 1: Launch the application
    await page.goto('/');

    // Step 2: Login with valid credentials
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    // Step 3: Verify successful login
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');

    // Step 4: Add two products
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();

    // Step 5: Verify cart count
    await expect(page.getByTestId('shopping-cart-badge'))
      .toHaveText('2');

    // Step 6: Open shopping cart
    await page.getByTestId('shopping-cart-link').click();

    await expect(page.getByTestId('title'))
      .toHaveText('Your Cart');

    await expect(page.getByTestId('inventory-item'))
      .toHaveCount(2);

    // Step 7: Remove Backpack from cart
    await page.getByTestId('remove-sauce-labs-backpack').click();

    // Step 8: Verify updated cart
    await expect(page.getByTestId('shopping-cart-badge'))
      .toHaveText('1');

    await expect(page.getByTestId('inventory-item'))
      .toHaveCount(1);

    await expect(page.getByTestId('inventory-item-name'))
      .toHaveText('Sauce Labs Bike Light');

    // Step 9: Proceed to checkout
    await page.getByTestId('checkout').click();

    // Step 10: Enter customer details
    await page.getByTestId('firstName').fill('John');
    await page.getByTestId('lastName').fill('Tester');
    await page.getByTestId('postalCode').fill('500001');

    await page.getByTestId('continue').click();

    // Step 11: Verify checkout overview
    await expect(page.getByTestId('title'))
      .toHaveText('Checkout: Overview');

    await expect(page.getByTestId('inventory-item'))
      .toHaveCount(1);

    await expect(page.getByTestId('inventory-item-name'))
      .toHaveText('Sauce Labs Bike Light');

    // Step 12: Verify price, tax and total
    await expect(page.getByTestId('subtotal-label'))
      .toHaveText('Item total: $9.99');

    await expect(page.getByTestId('tax-label'))
      .toHaveText('Tax: $0.80');

    await expect(page.getByTestId('total-label'))
      .toHaveText('Total: $10.79');

    // Step 13: Complete purchase
    await page.getByTestId('finish').click();

    // Step 14: Verify order confirmation
    await expect(page.getByTestId('complete-header'))
      .toHaveText('Thank you for your order!');

    await expect(page).toHaveURL(/checkout-complete\.html/);

  });

});