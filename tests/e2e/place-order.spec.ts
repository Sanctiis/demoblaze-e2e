import { test, expect, Page, Dialog } from '@playwright/test';

const ORDER = {
  name: 'John Doe',
  country: 'US',
  city: 'LA',
  card: '4111111111111111',
  month: '10',
  year: '2025',
};

const createUser = () => ({
  name: `autouser-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  pass: 'Playwr1ght!',
});


var testes = "autouser-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);

async function signUp(page: Page, user: { name: string; pass: string }) {
  await page.click('#signin2');
  const modal = page.locator('#signInModal');
  await expect(modal).toBeVisible();
  await page.fill('#sign-username', user.name);
  await page.fill('#sign-password', user.pass);
  const dialogPromise = page.waitForEvent('dialog');
  await page.click('button:has-text("Sign up")');
  const dialog = await dialogPromise;
  await dialog.accept();
  await expect(modal).toBeHidden();
}

async function login(page: Page, user: { name: string; pass: string }) {
  await page.click('#login2');
  const modal = page.locator('#logInModal');
  await expect(modal).toBeVisible();
  await page.fill('#loginusername', user.name);
  await page.fill('#loginpassword', user.pass);
  await page.click('button:has-text("Log in")');
  await expect(modal).toBeHidden();
  await expect(page.locator('#nameofuser')).toContainText(`Welcome ${user.name}`);
}

test('TC-02: add item and complete purchase', async ({ page }) => {
  const user = createUser();
  await page.goto('/');
  await signUp(page, user);
  await login(page, user);

  await page.click('a:has-text("Phones")');
  await page.click('a:has-text("Samsung galaxy s6")');

  page.once('dialog', (dialog: Dialog) => dialog.accept());
  await page.click('a:has-text("Add to cart")');

  await page.click('#cartur');
  await expect(page.locator('#tbodyid tr')).toHaveCount(1);

  await page.click('button:has-text("Place Order")');
  await page.fill('#name', ORDER.name);
  await page.fill('#country', ORDER.country);
  await page.fill('#city', ORDER.city);
  await page.fill('#card', ORDER.card);
  await page.fill('#month', ORDER.month);
  await page.fill('#year', ORDER.year);
  await page.click('button:has-text("Purchase")');

  const confirmation = page.locator('.sweet-alert');
  await expect(confirmation).toBeVisible();
  await expect(confirmation).toContainText('Id:');
  await expect(confirmation).toContainText('Amount:');

  await page.click('button:has-text("OK")');
  await page.goto('/cart.html');
  await expect(page.locator('#tbodyid tr')).toHaveCount(0);
});
