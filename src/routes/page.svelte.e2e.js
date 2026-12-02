import { test, expect } from '@playwright/test';

test('positive numbers', async ({ page }) => {
    await page.goto('/');

    await page.locator('input').nth(0).fill('7');
    await page.locator('input').nth(1).fill('5');
    await page.getByRole('button', { name: 'Calculate' }).click();

    await expect(page.locator('h1')).toHaveText('12');
});

test('negative numbers', async ({ page }) => {
    await page.goto('/');

    await page.locator('input').nth(0).fill('-5');
    await page.locator('input').nth(1).fill('-3');
    await page.getByRole('button', { name: 'Calculate' }).click();

    await expect(page.locator('h1')).toHaveText('-8');
});

test('incorrect result', async ({ page }) => {
    await page.goto('/');

    await page.locator('input').nth(0).fill('7');
    await page.locator('input').nth(1).fill('5');
    await page.getByRole('button', { name: 'Calculate' }).click();

    await expect(page.locator('h1')).not.toHaveText('13');
});