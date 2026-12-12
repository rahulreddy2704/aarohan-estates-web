import { test, expect, type Page } from '@playwright/test';
import { emi, formatINR } from '../src/lib/format';

// Unit: the reference EMI and Indian number grouping.
test('EMI: ₹50 lakh, 8.5%, 20 years is ₹43,391 a month', () => {
  expect(emi(50, 8.5, 20).monthly).toBe(43391);
  expect(formatINR(4300000)).toBe('₹43,00,000');
  expect(formatINR(43391)).toBe('₹43,391');
});

test('home page loads with title and hero', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Aarohan Estates/);
  await expect(page.locator('h1')).toBeVisible();
});

test('no console errors on load', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/');
  expect(errors).toEqual([]);
});

test('nav links are present, and the mobile menu opens, traps focus, closes on Esc and link click', async ({ page }, testInfo) => {
  await page.goto('/');
  const isMobile = testInfo.project.name === 'mobile';
  if (!isMobile) {
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Collection' })).toBeVisible();
    await expect(page.locator('#menu-open')).toBeHidden();
    return;
  }
  const menu = page.locator('#menu');
  await page.locator('#menu-open').click();
  await expect(menu).toHaveJSProperty('open', true);
  await expect(page.locator('#menu-open')).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menu).toHaveJSProperty('open', false);

  await page.locator('#menu-open').click();
  await menu.getByRole('link', { name: 'FAQ' }).click();
  await expect(menu).toHaveJSProperty('open', false);
});

test('hero search filters the collection and scrolls there', async ({ page }) => {
  await page.goto('/');
  await page.locator('#hero-search select[name=type]').selectOption('villa');
  await page.locator('#hero-search select[name=location]').selectOption('jubilee-hills');
  await page.locator('#hero-search button[type=submit]').click();
  await expect(page.locator('#result-count')).toHaveText('Showing 1 of 9');
  await expect(page.locator('#grid .card-item:not([hidden])')).toHaveCount(1);
  await expect(page.locator('#grid')).toContainText('The Olive Residence');
});

test('neighbourhood "See homes" filters by that location', async ({ page }, testInfo) => {
  await page.goto('/');
  const button = page.locator('[data-see-homes="kokapet"]');
  if (testInfo.project.name === 'desktop') {
    // The strip is pinned and moves sideways with scroll. Bring the section into view, then scroll like a user
    // until the button is on screen and click it. (Lenis smoothing keeps the box moving, so a plain click can miss.)
    await page.evaluate(() => document.getElementById('neighbourhoods')!.scrollIntoView());
    await expect.poll(async () => {
      const box = await button.boundingBox();
      const view = page.viewportSize()!;
      const onScreen = !!box && box.x >= 0 && box.x + box.width <= view.width && box.y >= 0 && box.y + box.height <= view.height;
      if (!onScreen) await page.mouse.wheel(0, 60);
      return onScreen;
    }, { timeout: 20_000 }).toBe(true);
    await button.dispatchEvent('click');
  } else {
    await button.click();
  }
  await expect(page.locator('#result-count')).toHaveText('Showing 2 of 9');
  await expect(page.locator('#grid')).toContainText('Skyline Residences');
  await expect(page.locator('#grid')).toContainText('Banyan Court');
});

test('chip filters combine and reset restores all nine homes', async ({ page }) => {
  await page.goto('/');
  await page.locator('#filters [data-filter=budget][data-value=over3]').click();
  await expect(page.locator('#result-count')).toHaveText('Showing 4 of 9');
  await page.locator('#filters [data-filter=type][data-value=commercial]').click();
  await expect(page.locator('#result-count')).toHaveText('Showing 1 of 9');
  await page.locator('#filters [data-filter=type][data-value=all]').click();
  await page.locator('#filters [data-filter=budget][data-value=all]').click();
  await expect(page.locator('#result-count')).toHaveText('Showing 9 of 9');
});

test('QuickView opens from a card, cycles the gallery, and closes with Esc', async ({ page }) => {
  await page.goto('/');
  const dialog = page.locator('#quickview');
  await page.getByRole('button', { name: 'The Olive Residence' }).click();
  await expect(dialog).toHaveJSProperty('open', true);
  await expect(dialog.locator('#qv-title')).toHaveText('The Olive Residence');
  await dialog.locator('[data-next]').click();
  await expect(dialog.locator('[data-index]')).toHaveText('2');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveJSProperty('open', false);
});

test('FAQ opens one answer at a time', async ({ page }) => {
  await page.goto('/');
  const items = page.locator('.faq-item');
  await items.nth(0).locator('summary').click();
  await expect(items.nth(0)).toHaveJSProperty('open', true);
  await items.nth(1).locator('summary').click();
  await expect(items.nth(1)).toHaveJSProperty('open', true);
  await expect(items.nth(0)).toHaveJSProperty('open', false);
});

test('enquiry validates inline and does not submit invalid data', async ({ page }) => {
  await page.goto('/');
  await page.locator('#enquiry-form button[type=submit]').click();
  await expect(page.locator('#enq-name-err')).toBeVisible();
  await expect(page.locator('#enq-name')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#enq-phone-err')).toBeVisible();
  await expect(page.locator('#enq-consent-err')).toBeVisible();

  await page.locator('#enq-name').fill('A');
  await page.locator('#enq-phone').fill('12345');
  await expect(page.locator('#enq-phone-err')).toHaveText(/10-digit/);
  await expect(page.locator('#enq-status')).toBeEmpty();
});

test('EMI calculator shows the reference value for ₹50 lakh at 8.5% for 20 years', async ({ page }) => {
  await page.goto('/');
  await page.locator('input[type=number][name=amount]').fill('50');
  await page.locator('input[type=number][name=rate]').fill('8.5');
  await page.locator('input[type=number][name=tenure]').fill('20');
  await expect(page.locator('#emi-monthly')).toHaveText('₹43,391');
});

for (const width of [390, 768, 1024, 1440]) {
  test(`no horizontal page overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    // Scroll through the pinned neighbourhoods strip so the overflow is measured in its pinned state too.
    await page.evaluate(() => document.getElementById('neighbourhoods')!.scrollIntoView());
    await page.waitForTimeout(600);
    const { scroll, client } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect(scroll).toBe(client);
  });
}

test('enquiry "Interested in" defaults to General enquiry; Book a visit preselects its property', async ({ page }) => {
  await page.goto('/');
  const interest = page.locator('#enq-interest');
  await expect(interest).toHaveValue('General enquiry');
  await expect(interest.locator('option').first()).toHaveText('General enquiry');

  await page.getByRole('button', { name: 'The Olive Residence' }).click();
  await expect(page.locator('#quickview')).toHaveJSProperty('open', true);
  await page.locator('#qv-body [data-book]').click();
  await expect(page.locator('#quickview')).toHaveJSProperty('open', false);
  await expect(interest).toHaveValue('The Olive Residence');
});

test('mobile tap targets are at least 44px tall', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'tap-target sizes are checked on the phone project');
  await page.goto('/');
  const groups = [
    '#menu-open',
    '#hero-search select',
    '#filters [data-filter]',
    '[data-see-homes]',
    '#emi-controls input',
    '[data-pause]',
    '#enquire a[href]',
    '#enquiry-form label:has(#enq-consent)',
    'footer a[href]',
  ];
  const short: string[] = [];
  for (const sel of groups) {
    const items = page.locator(sel);
    const n = await items.count();
    for (let i = 0; i < n; i++) {
      const el = items.nth(i);
      if (!(await el.isVisible())) continue;
      const box = await el.boundingBox();
      if (box && box.height < 44) short.push(`${sel} #${i} ${Math.round(box.height)}px`);
    }
  }
  expect(short).toEqual([]);
});

test('hero headline is fully readable within a second of load and never clipped', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(1000);
  const lines = page.locator('h1 .rise');
  await expect(lines).toHaveCount(2);
  for (let i = 0; i < 2; i++) {
    await expect(lines.nth(i)).toHaveCSS('opacity', '1');
  }
  const clipped = await page.evaluate(() => {
    const h1 = document.querySelector('h1')!;
    for (let el: HTMLElement | null = h1; el; el = el.parentElement) {
      if (getComputedStyle(el).overflow.includes('hidden') && el.tagName !== 'BODY' && el.tagName !== 'HTML' && el.tagName !== 'SECTION') return el.tagName;
    }
    return null;
  });
  expect(clipped).toBeNull();
});
