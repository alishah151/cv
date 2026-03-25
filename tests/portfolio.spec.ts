import { test, expect } from '@playwright/test';

test.describe('Portfolio page', () => {
  test('loads home page correctly', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { level: 1, name: /muhammad ali/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 2, name: /professional skills demonstrated/i }),
    ).toBeVisible();
  });

  const headerLinks = [
    { name: 'LinkedIn', href: 'https://www.linkedin.com' },
    { name: 'Upwork', href: 'https://www.upwork.com' },
    { name: 'GitHub', href: 'https://www.github.com' },
    { name: 'Website', href: 'https://www.website.com' },
  ];

  test('header profile links open correct URLs', async ({ page }) => {
    await page.goto('/');

    for (const { name, href } of headerLinks) {
      const link = page.getByRole('link', { name });
      await expect(link).toHaveAttribute('href', href);

      const [popup] = await Promise.all([
        page.waitForEvent('popup'),
        link.click(),
      ]);

      await expect(popup).toHaveURL(new RegExp(href.replace('https://', '').replace('/', '')));
      await popup.close();
    }
  });
});

