import { expect, test } from '@playwright/test';
import path from 'node:path';

const VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 720 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
];

const SCREENSHOT_DIR =
  'C:\\Users\\mitul\\.gemini\\antigravity\\brain\\f92d4eb1-fc62-425d-8b53-a0242baebb5f\\scratch';

test.describe('DataWise Landing Page Verification', () => {
  test('renders key sections, interactive demo, CSV download, navbar, FAQ, and early access without console errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      consoleErrors.push(err.message);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    // Hero & primary heading
    await expect(page.getByRole('heading', { level: 1 })).toContainText('One platform.');
    await expect(page.getByRole('link', { name: 'Explore live demo' }).first()).toBeVisible();

    // Fixed background grid & grid-line dots stay locked on scroll
    const gridBeforeScroll = await page.evaluate(() => {
      const bg = document.querySelector('[data-testid="fixed-grid-bg"]');
      const dot = document.querySelector('[data-testid="grid-dot-h1"]');
      if (!bg || !dot) return null;
      return {
        position: getComputedStyle(bg).position,
        bgTop: bg.getBoundingClientRect().top,
        dotTop: dot.getBoundingClientRect().top,
      };
    });
    expect(gridBeforeScroll).not.toBeNull();
    expect(gridBeforeScroll!.position).toBe('fixed');
    expect(gridBeforeScroll!.bgTop).toBe(0);

    await page.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' }));
    await page.waitForTimeout(150);
    const gridAfterScroll = await page.evaluate(() => {
      const bg = document.querySelector('[data-testid="fixed-grid-bg"]');
      const dot = document.querySelector('[data-testid="grid-dot-h1"]');
      if (!bg || !dot) return null;
      return {
        bgTop: bg.getBoundingClientRect().top,
        dotTop: dot.getBoundingClientRect().top,
      };
    });
    expect(gridAfterScroll!.bgTop).toBe(0);
    expect(Math.abs(gridAfterScroll!.dotTop - gridBeforeScroll!.dotTop)).toBeLessThan(2);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

    // Navbar dropdown + Escape key behavior + direct FAQ link
    const productDropdownBtn = page.getByRole('button', { name: 'Product' });
    await productDropdownBtn.click();
    await expect(productDropdownBtn).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(productDropdownBtn).toHaveAttribute('aria-expanded', 'false');

    const resourcesBtn = page.getByRole('button', { name: 'Resources' });
    await resourcesBtn.click();
    await expect(page.getByRole('menuitem', { name: /FAQ/i })).toHaveCount(0);
    await page.keyboard.press('Escape');

    const navbarFaqLink = page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'FAQ' });
    await expect(navbarFaqLink).toBeVisible();
    await expect(page.getByRole('link', { name: 'Create account' }).first()).toBeVisible();

    // Interactive Demo: filter, CSV export, Data Quality, Forecast, Reset
    const monthFilter = page.getByLabel('Order Month');
    await monthFilter.selectOption('2026-01');
    await expect(page.getByText('Clear filters')).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export CSV Report' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('datawise-sample-report-2026-01');

    await page.getByRole('tab', { name: 'Data Quality' }).click();
    await expect(page.getByText('Controlled Cleaning Rules')).toBeVisible();

    await page.getByRole('tab', { name: 'Forecast' }).click();
    await expect(page.getByText('3-Month Moving Average Baseline')).toBeVisible();

    await page.getByRole('button', { name: 'Reset demo' }).click();
    await expect(page.getByLabel('Order Month')).toHaveValue('all');

    // FAQ accordion interaction
    const secondFaq = page.getByRole('button', { name: /Do I need programming/i });
    await secondFaq.click();
    await expect(secondFaq).toHaveAttribute('aria-expanded', 'true');

    // Early access validation + honest preview feedback
    await page.getByLabel('Email address').fill('owner@harborcafe.example');
    await page.getByLabel(/I understand this preview validates locally/i).check();
    await page.getByRole('button', { name: 'Join early access' }).click();
    await expect(page.getByRole('status')).toContainText('Preview validated locally');

    // Verify scroll showcase stays locked in middle-center of viewport with zero card overlap
    await page.evaluate(() => {
      const track = document.querySelector('[data-testid="showcase-track"]');
      if (!track) return;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      // Scroll to ~85% through the sticky track so all 6 modules & connectors are expanded
      window.scrollTo({
        top: trackTop - 74 + (track.getBoundingClientRect().height - window.innerHeight + 74) * 0.85,
        behavior: 'instant',
      });
    });
    await page.waitForTimeout(800);
    await expect(page.getByText('Smart Data Upload and Column Mapping')).toBeVisible();

    const layoutCheck = await page.evaluate(() => {
      const hubEl = document.querySelector('[data-testid="showcase-hub"]');
      const card1 = document.querySelector('[data-testid="showcase-card-1"]');
      const card2 = document.querySelector('[data-testid="showcase-card-2"]');
      const card3 = document.querySelector('[data-testid="showcase-card-3"]');
      if (!hubEl || !card1 || !card2 || !card3) return null;
      const hRect = hubEl.getBoundingClientRect();
      const c1 = card1.getBoundingClientRect();
      const c2 = card2.getBoundingClientRect();
      const c3 = card3.getBoundingClientRect();
      const usableCenterY = 74 + (window.innerHeight - 74) / 2;
      return {
        hubCenterY: hRect.top + hRect.height / 2,
        usableCenterY,
        hubBottomWithinViewport: hRect.bottom <= window.innerHeight,
        card1Opacity: Number(getComputedStyle(card1).opacity),
        card1To2Gap: c2.top - c1.bottom,
        card2To3Gap: c3.top - c2.bottom,
      };
    });
    expect(layoutCheck).not.toBeNull();
    expect(Math.abs(layoutCheck!.hubCenterY - layoutCheck!.usableCenterY)).toBeLessThan(25);
    expect(layoutCheck!.hubBottomWithinViewport).toBe(true);
    expect(layoutCheck!.card1Opacity).toBeGreaterThan(0.9);
    expect(layoutCheck!.card1To2Gap).toBeGreaterThan(10);
    expect(layoutCheck!.card2To3Gap).toBeGreaterThan(10);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-1440-showcase-exploded.png'),
      fullPage: false,
    });

    // Verify How It Works progressive step reveal on scroll (Step 1 first, then 2, 3, 4)
    await page.evaluate(() => {
      const track = document.querySelector('[data-testid="how-it-works-track"]');
      if (!track) return;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: trackTop - window.innerHeight * 0.72, behavior: 'instant' });
    });
    await page.waitForTimeout(750);
    const startStepOpacities = await page.evaluate(() => ({
      s1: Number(getComputedStyle(document.querySelector('[data-testid="workflow-step-1"]')!).opacity),
      s4: Number(getComputedStyle(document.querySelector('[data-testid="workflow-step-4"]')!).opacity),
    }));
    expect(startStepOpacities.s1).toBe(1);
    expect(startStepOpacities.s4).toBeLessThan(0.2);

    await page.evaluate(() => {
      const track = document.querySelector('[data-testid="how-it-works-track"]');
      if (!track) return;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const trackHeight = track.getBoundingClientRect().height;
      window.scrollTo({
        top: trackTop - 74 + (trackHeight - window.innerHeight + 74) * 0.95,
        behavior: 'instant',
      });
    });
    await page.waitForTimeout(750);
    const endStepOpacities = await page.evaluate(() => ({
      s1: Number(getComputedStyle(document.querySelector('[data-testid="workflow-step-1"]')!).opacity),
      s2: Number(getComputedStyle(document.querySelector('[data-testid="workflow-step-2"]')!).opacity),
      s3: Number(getComputedStyle(document.querySelector('[data-testid="workflow-step-3"]')!).opacity),
      s4: Number(getComputedStyle(document.querySelector('[data-testid="workflow-step-4"]')!).opacity),
    }));
    expect(endStepOpacities.s1).toBe(1);
    expect(endStepOpacities.s2).toBeGreaterThan(0.9);
    expect(endStepOpacities.s3).toBeGreaterThan(0.9);
    expect(endStepOpacities.s4).toBeGreaterThan(0.9);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-1440-how-it-works.png'),
      fullPage: false,
    });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(200);

    // Capture desktop full-page & hero screenshot
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-1440-hero.png'),
      fullPage: false,
    });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-1440-full.png'),
      fullPage: true,
    });

    await expect(page.getByText('Developed by: Mitul Vegad & Meet Chavada')).toBeVisible();

    // Footer & dedicated FAQ sub-pages resolve cleanly
    await page.goto('/faq');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Frequently Asked');
    await page.getByPlaceholder('Search CSV, forecasting, security...').fill('forecast');
    await expect(page.getByRole('button', { name: /Can DataWise forecast future sales/i })).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-1440-faq-page.png'),
      fullPage: false,
    });

    await page.goto('/privacy');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Privacy');
    await page.goto('/terms');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Terms');
    await page.goto('/login');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Authentication');
    await page.goto('/register');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Create Your DataWise Account');

    expect(consoleErrors).toEqual([]);
  });

  test('supports mobile drawer navigation and reduced motion', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('/');

    const menuBtn = page.getByRole('button', { name: 'Open navigation menu' });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'mobile-390-hero.png'),
      fullPage: false,
    });

    await context.close();
  });

  test('captures tablet layout cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'tablet-768-hero.png'),
      fullPage: false,
    });
  });

  for (const vp of VIEWPORTS) {
    test(`has zero horizontal overflow at ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(hasOverflow).toBe(false);
    });
  }
});
