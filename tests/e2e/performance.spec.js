import { test, expect } from '@playwright/test';
import { categoryRadios, selectCategory } from './helpers/category.js';
import { grossPill, formatBdt, setMonthlyBasic, setMonthlyTds, setInvestment, calcHeadings } from './helpers/fa2026-inputs.js';

// WebKit on Linux (software rendering) delivers almost no animation frames for the first few seconds
// after a load: measured requestAnimationFrame gaps of 1-6s, then a steady 60fps. Playwright waits for
// two frames before every click/fill ("stable"), so a timed budget that starts inside that window
// measures the browser warming up, not the app (the app itself answers in ~20ms). Wait until frames
// flow normally, then time. This is a readiness wait, not a loosened budget.
async function waitForRenderingToSettle(page) {
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        let steady = 0;
        let last = performance.now();
        const tick = (now) => {
          steady = now - last < 40 ? steady + 1 : 0;
          last = now;
          if (steady >= 15) resolve();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      })
  );
}

// Wall-clock budgets are written for desktop Chromium. Other engines/emulations get a documented
// multiplier because they are measurably slower on the shared Linux runner (software rendering,
// emulated mobile CPU/viewport), not because the app regressed: chromium 1x, Mobile Chrome 1.5x,
// firefox/webkit/Mobile Safari 2x. Every budget still fails if the app gets >=2x slower.
const BUDGET_FACTOR = { chromium: 1, 'Mobile Chrome': 1.5, firefox: 2, webkit: 2, 'Mobile Safari': 2 };
const budget = (ms) => ms * (BUDGET_FACTOR[test.info().project.name] ?? 1);

test.describe('Performance Testing - Dual Tax Calculator', () => {
  test.beforeEach(async ({ page }) => {
    // Disable star modal before loading page
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('tax-calculator-never-star', 'true');
    });
    await page.reload();
    await expect(page.locator('.main-content')).toBeVisible();
    await waitForRenderingToSettle(page);
    
    // Close star modal if it still appears
    const closeButton = page.locator('.star-modal .close-btn');
    if (await closeButton.isVisible({ timeout: 1000 }).catch(() => false)) {
      await closeButton.click();
      await page.waitForTimeout(300);
    }
  });

  test('should load page within reasonable time', async ({ page }) => {
    const startTime = Date.now();
    
    // Page should already be loaded from beforeEach, but let's reload to measure
    await page.reload();
    await expect(page.locator('.main-content')).toBeVisible();
    
    // Check that both calculation sections are visible
    const comparisonSection = page.locator('.tax-comparison-section');
    await expect(comparisonSection).toBeVisible();
    
    const loadTime = Date.now() - startTime;
    
    // Page should load within 5 seconds even on slower connections
    expect(loadTime).toBeLessThan(budget(5000));
    console.log(`Page load time: ${loadTime}ms`);
  });

  test('should calculate taxes quickly when salary input changes', async ({ page }) => {
    const calculationTimes = [];
    const testSalaries = [30000, 50000, 75000, 100000, 150000];

    for (const salary of testSalaries) {
      const startTime = Date.now();
      await setMonthlyBasic(page, salary);
      await expect(grossPill(page)).toContainText(formatBdt(salary * 12), { timeout: 2000 });
      calculationTimes.push(Date.now() - startTime);
    }

    const avgTime = calculationTimes.reduce((a, b) => a + b, 0) / calculationTimes.length;
    expect(avgTime).toBeLessThan(budget(500));

    const maxTime = Math.max(...calculationTimes);
    expect(maxTime).toBeLessThan(budget(1000));

    console.log(`Average calculation time: ${avgTime.toFixed(2)}ms`);
    console.log(`Max calculation time: ${maxTime}ms`);
  });

  test('should handle rapid input changes without performance degradation', async ({ page }) => {
    const startTime = Date.now();
    const rapidInputs = [25000, 35000, 45000, 55000, 65000, 75000, 85000];

    for (const salary of rapidInputs) {
      await setMonthlyBasic(page, salary);
      await page.waitForTimeout(50);
    }

    await expect(grossPill(page)).toContainText(formatBdt(85000 * 12), { timeout: 2000 });

    const totalTime = Date.now() - startTime;
    expect(totalTime).toBeLessThan(budget(2000));

    console.log(`Rapid input changes completed in: ${totalTime}ms`);
  });

  test('should handle taxpayer profile changes efficiently', async ({ page }) => {
    await expect(categoryRadios(page).first()).toBeAttached();
    await setMonthlyBasic(page, 60000);
    await expect(grossPill(page)).toContainText(formatBdt(60000 * 12));

    const profileChangeTimes = [];
    const categories = ['general', 'female', 'disabled', 'freedom_fighter', 'general'];

    for (const category of categories) {
      const startTime = Date.now();

      // force: skip Playwright's "stable" wait, which needs two painted frames. WebKit software
      // rendering needs ~0.5-1s per frame after each change (mostly box-shadow paint), so that wait
      // would time the browser's paint, not the app's response to the click.
      await page.locator(`input[type="radio"][name="taxpayer-category"][value="${category}"]`).click({ force: true });
      await expect(
        page.locator(`input[type="radio"][name="taxpayer-category"][value="${category}"]`)
      ).toBeChecked({ timeout: 1500 });
      await expect(calcHeadings(page)).toHaveCount(2, { timeout: 1500 });

      profileChangeTimes.push(Date.now() - startTime);
    }

    const avgTime = profileChangeTimes.reduce((a, b) => a + b, 0) / profileChangeTimes.length;
    expect(avgTime).toBeLessThan(budget(300));

    console.log(`Average profile change time: ${avgTime.toFixed(2)}ms`);
  });

  test('should maintain responsive performance on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(300);

    const startTime = Date.now();

    await setMonthlyBasic(page, 80000);
    await expect(grossPill(page)).toContainText(formatBdt(80000 * 12), { timeout: 2000 });

    const mobileCalculationTime = Date.now() - startTime;
    expect(mobileCalculationTime).toBeLessThan(budget(800));

    console.log(`Mobile calculation time: ${mobileCalculationTime}ms`);
  });

  test('should handle investment input changes efficiently', async ({ page }) => {
    await setMonthlyBasic(page, 100000);
    await expect(grossPill(page)).toContainText(formatBdt(100000 * 12));

    const investmentAmounts = [0, 50000, 100000, 150000, 200000];
    const investmentTimes = [];

    for (const amount of investmentAmounts) {
      const startTime = Date.now();

      await setInvestment(page, 'DPS', amount);
      await expect(page.getByRole('row', { name: /^Total Investment/ })).toContainText(
        amount.toLocaleString('en-US'),
        { timeout: 1500 }
      );

      investmentTimes.push(Date.now() - startTime);
    }

    const avgTime = investmentTimes.reduce((a, b) => a + b, 0) / investmentTimes.length;
    expect(avgTime).toBeLessThan(budget(400));

    console.log(`Average investment calculation time: ${avgTime.toFixed(2)}ms`);
  });

  test('should not have memory leaks with repeated calculations', async ({ page }) => {
    const iterations = 20;
    const salaries = [25000, 35000, 45000, 55000, 65000];

    const startTime = Date.now();

    for (let i = 0; i < iterations; i++) {
      await setMonthlyBasic(page, salaries[i % salaries.length]);
      await page.waitForTimeout(50);
    }

    await expect(grossPill(page)).toContainText(formatBdt(salaries[(iterations - 1) % salaries.length] * 12), { timeout: 2000 });

    const totalTime = Date.now() - startTime;
    expect(totalTime).toBeLessThan(budget(5000));

    await setMonthlyBasic(page, 99999);
    await expect(grossPill(page)).toContainText(formatBdt(99999 * 12));

    console.log(`${iterations} calculations completed in: ${totalTime}ms`);
  });

  test('should handle complex scenarios without performance issues', async ({ page }) => {
    const startTime = Date.now();

    await selectCategory(page, 'female');
    await setMonthlyBasic(page, 120000);
    await setInvestment(page, 'DPS', 200000);
    await setMonthlyTds(page, 15000);

    await expect(grossPill(page)).toContainText(formatBdt(120000 * 12), { timeout: 2000 });
    await expect(calcHeadings(page)).toHaveCount(2);
    await expect(calcHeadings(page).first()).toContainText(/\d/);
    await expect(calcHeadings(page).nth(1)).toContainText(/\d/);

    const complexScenarioTime = Date.now() - startTime;
    expect(complexScenarioTime).toBeLessThan(budget(1500));

    console.log(`Complex scenario completed in: ${complexScenarioTime}ms`);
  });

  test('should render tables efficiently with dual calculations', async ({ page }) => {
    const startTime = Date.now();
    // Gross 6M -> taxable 5.5M, so the top 30% slab (1.9M above 36 lakh = 570,000) applies
    await setMonthlyBasic(page, 500000);

    const invoices = page.locator('table.invoice');
    await expect(invoices).toHaveCount(2, { timeout: 3000 });
    await expect(invoices.nth(0)).toContainText('Total tax', { timeout: 3000 });
    await expect(invoices.nth(1)).toContainText('Total tax', { timeout: 3000 });
    for (const i of [0, 1]) {
      const topSlab = invoices.nth(i).locator('tr').filter({ hasText: 'Above' });
      await expect(topSlab.locator('td').nth(1)).toHaveText('30', { timeout: 3000 });
      await expect(topSlab.locator('td').last()).toHaveText('570000', { timeout: 3000 });
    }

    const renderTime = Date.now() - startTime;
    expect(renderTime).toBeLessThan(budget(2000));

    console.log(`Dual table rendering completed in: ${renderTime}ms`);
  });

  test('should maintain performance with large numbers', async ({ page }) => {
    const largeSalaries = [500000, 1000000, 5000000];

    for (const salary of largeSalaries) {
      const startTime = Date.now();

      await setMonthlyBasic(page, salary);
      await expect(grossPill(page)).toContainText(formatBdt(salary * 12), { timeout: 2000 });

      const calculationTime = Date.now() - startTime;
      expect(calculationTime).toBeLessThan(budget(800));

      console.log(`Large number (${salary}) calculation time: ${calculationTime}ms`);
    }
  });
});
