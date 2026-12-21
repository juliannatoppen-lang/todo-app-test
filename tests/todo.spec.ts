import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/todo.page';

let todo: TodoPage;

test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
});

test('1. Создать один элемент списка', async () => {
    await todo.add('Купить молоко');
    await expect(todo.labels).toHaveText(['Купить молоко']);
});

test('2. Создать два элемента списка', async () => {
    await todo.add('Задача 1', 'Задача 2');
    await expect(todo.labels).toHaveText(['Задача 1', 'Задача 2']);
});

test('3. Создать элемент и активировать его', async () => {
    await todo.add('Задача 1');
    await todo.complete(0);
    await expect(todo.items.first()).toHaveClass(/completed/);
});

test('4. Создать элемент и удалить его', async () => {
    await todo.add('Задача 1');
    await todo.delete(0);
    await expect(todo.items).toHaveCount(0);
});

test('5. Создать два, активировать один, нажать Clear completed', async () => {
    await todo.add('Задача 1', 'Задача 2');
    await todo.complete(0);
    await todo.clearCompletedBtn.click();
    await expect(todo.labels).toHaveText(['Задача 2']);
});

test('6. Фильтр Completed', async () => {
    await todo.add('Задача 1', 'Задача 2');
    await todo.complete(0);
    await todo.filter('Completed');
    await expect(todo.labels).toHaveText(['Задача 1']);
});

test('7. Фильтр Active', async () => {
    await todo.add('Задача 1', 'Задача 2');
    await todo.complete(0);
    await todo.filter('Active');
    await expect(todo.labels).toHaveText(['Задача 2']);
});

test('8. Фильтр All', async () => {
    await todo.add('Задача 1', 'Задача 2');
    await todo.complete(0);
    await todo.filter('Active');
    await todo.filter('All');
    await expect(todo.labels).toHaveText(['Задача 1', 'Задача 2']);
});
