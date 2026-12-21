import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
});

test('1. Создать один элемент списка', async ({ page }) => {
    await page.getByTestId('text-input').fill('Купить молоко');
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('todo-item-label')).toHaveText(['Купить молоко']);
});

test('2. Создать два элемента списка', async ({ page }) => {
    const input = page.getByTestId('text-input');
    await input.fill('Задача 1');
    await page.keyboard.press('Enter');
    await input.fill('Задача 2');
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('todo-item-label')).toHaveText(['Задача 1', 'Задача 2']);
});

test('3. Создать элемент и активировать его', async ({ page }) => {
    await page.getByTestId('text-input').fill('Задача 1');
    await page.keyboard.press('Enter');
    await page.getByTestId('todo-item-toggle').check();

    await expect(page.getByTestId('todo-item')).toHaveClass(/completed/);
});

test('4. Создать элемент и удалить его', async ({ page }) => {
    await page.getByTestId('text-input').fill('Задача 1');
    await page.keyboard.press('Enter');
    const item = page.getByTestId('todo-item');
    await item.hover();
    await page.getByTestId('todo-item-button').click();

    await expect(item).toHaveCount(0);
});

test('5. Создать два, активировать один, нажать Clear completed', async ({ page }) => {
    const input = page.getByTestId('text-input');
    await input.fill('Задача 1');
    await page.keyboard.press('Enter');
    await input.fill('Задача 2');
    await page.keyboard.press('Enter');

    await page.getByTestId('todo-item-toggle').first().check();
    await page.getByRole('button', { name: 'Clear completed' }).click();

    await expect(page.getByTestId('todo-item-label')).toHaveText(['Задача 2']);
});

test('6. Создать два, активировать один, нажать Completed', async ({ page }) => {
    const input = page.getByTestId('text-input');
    await input.fill('Задача 1');
    await page.keyboard.press('Enter');
    await input.fill('Задача 2');
    await page.keyboard.press('Enter');

    await page.getByTestId('todo-item-toggle').first().check();
    await page.getByRole('link', { name: 'Completed' }).click();

    await expect(page.getByTestId('todo-item-label')).toHaveText(['Задача 1']);
});
