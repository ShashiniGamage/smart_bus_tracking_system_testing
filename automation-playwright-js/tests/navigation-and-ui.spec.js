const { test, expect } = require('../fixtures/customFixtures');

test.describe('Public pages & navigation', () => {
  test('home page loads with hero, nav and footer @smoke', async ({ homePage }) => {
    await homePage.open();
    await expect(homePage.hero).toBeVisible();
    await expect(homePage.nav).toBeVisible();
    await expect(homePage.footer).toBeVisible();
  });

  for (const [label, url] of [['About', /\/about$/], ['Services', /\/services$/], ['Contact', /\/contact$/], ['Home', /\/$/]]) {
    test(`navbar link "${label}" opens the right page`, async ({ page, homePage }) => {
      await homePage.open();
      await homePage.navLink(label).click();
      await expect(page).toHaveURL(url);
    });
  }

  test('"Register" call-to-action on home opens /register', async ({ page, homePage }) => {
    await homePage.open();
    await page.locator('main a[href="/register"]').first().click();
    await expect(page).toHaveURL(/\/register$/);
  });

  test('live tracking page is public and loads', async ({ liveRoute }) => {
    await liveRoute.open();
    await expect(liveRoute.heading).toBeVisible();
  });

  test('privacy page loads', async ({ page }) => {
    await page.goto('/privacy');
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test('unknown URL redirects to home for visitors', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page).toHaveURL(/\/$/);
  });

  test('unknown URL redirects a logged-in passenger to their dashboard', async ({ page, loginAs }) => {
    const { users } = require('../fixtures/testData');
    await loginAs(users.passenger);
    await page.goto('/nope');
    await expect(page).toHaveURL(/\/passenger$/);
  });

  test('mobile viewport: home page has no horizontal scroll', async ({ page, homePage }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await homePage.open();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
