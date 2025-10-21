import { test, expect, Page, Dialog } from '@playwright/test';

const createUser = () => ({
  name: `autouser-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  pass: 'Playwr1ght!',
});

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

test('TC-03: required First Name blocks purchase', async ({ page }) => {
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
  await page.fill('#name', '');
  await page.fill('#country', 'US');
  await page.fill('#city', 'LA');
  await page.fill('#card', '4111111111111111');
  await page.fill('#month', '10');
  await page.fill('#year', '2025');

  const alertMessage = await new Promise<string>(resolve => {
    page.once('dialog', async (dialog: Dialog) => {
      const message = dialog.message();
      await dialog.accept().catch(() => {
        // Alert may already be auto-handled by the browser.
      });
      resolve(message);
    });
    void page.click('button:has-text("Purchase")');
  });
  expect(alertMessage).toContain('Please fill out Name and Creditcard');

  await expect(page.locator('.sweet-alert')).toHaveCount(0);
  await expect(page.locator('#orderModal')).toBeVisible();
});
