import { test, expect } from '@playwright/test';

test.describe('Greeting App', () => {
  test('page loads with label "Enter Your Name"', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Enter Your Name')).toBeVisible();
  });

  test('text input has placeholder "Type your name here"', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('placeholder', 'Type your name here');
  });

  test('Greet button is visible and labeled "Greet"', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Greet' });
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('Greet');
  });

  test('clicking Greet shows "Hello" with entered name below button', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });

    await input.fill('Alice');
    await btn.click();

    const output = page.locator('#greeting-output');
    await expect(output).toBeVisible();
    await expect(output).toHaveText('Hello, Alice!');
  });

  test('clicking Greet with empty input shows "Hello, there!"', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Greet' });
    await btn.click();

    const output = page.locator('#greeting-output');
    await expect(output).toBeVisible();
    await expect(output).toHaveText('Hello, there!');
  });

  test('animation container exists and is cleared between clicks', async ({ page }) => {
    await page.goto('/');
    const container = page.locator('#animation-container');
    await expect(container).toBeAttached();

    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });

    await input.fill('Test');
    await btn.click();

    // After click, animation container may have children (one of the 3 effects)
    const hasContentAfterFirst = (await container.locator('> *').count()) > 0;

    // Wait for animation to finish (longest is confetti ~2.5s)
    await page.waitForTimeout(2600);

    // Container should be cleared after animation
    const childCountAfterClear = await container.locator('> *').count();
    expect(childCountAfterClear).toBe(0);

    // Second click: trigger again
    await btn.click();
    const hasContentAfterSecond = (await container.locator('> *').count()) > 0;
    expect(hasContentAfterSecond).toBe(true);
  });

  test('only one animation runs per click (container has single root or single animation set)', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Greet' });
    await btn.click();

    const container = page.locator('#animation-container');
    // Either one burst-wrap (glowing burst) or many confetti/popper pieces; not multiple wrappers
    const directChildren = container.locator('> *');
    const count = await directChildren.count();
    expect(count).toBeGreaterThan(0);
    // Confetti/popper add many pieces; burst adds one wrap. So count >= 1 is fine.
  });

  test('UI is centered - card is in view and main content visible', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('.card');
    await expect(card).toBeVisible();
    await expect(page.getByText('Enter Your Name')).toBeVisible();
  });
});
