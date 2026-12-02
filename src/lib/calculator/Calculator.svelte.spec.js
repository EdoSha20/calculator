import { page } from 'vitest/browser';
import { test, expect } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Calculator from './Calculator.svelte';

test('correct result', async () => {
    render(Calculator);

    await page.getByRole('spinbutton').nth(0).fill('7');
    await page.getByRole('spinbutton').nth(1).fill('5');
    await page.getByRole('button', { name: 'Calculate' }).click();

    await expect.element(page.getByRole('heading')).toHaveTextContent('12');
});

test('incorrect result', async () => {
    render(Calculator);

    await page.getByRole('spinbutton').nth(0).fill('7');
    await page.getByRole('spinbutton').nth(1).fill('5');
    await page.getByRole('button', { name: 'Calculate' }).click();

    await expect.element(page.getByRole('heading')).not.toHaveTextContent('13');
});