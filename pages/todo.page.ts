import { Page, Locator } from '@playwright/test';

export class TodoPage {
    readonly page: Page;
    readonly input: Locator;
    readonly items: Locator;
    readonly labels: Locator;
    readonly clearCompletedBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.input = page.getByTestId('text-input');
        this.items = page.getByTestId('todo-item');
        this.labels = page.getByTestId('todo-item-label');
        this.clearCompletedBtn = page.getByRole('button', { name: 'Clear completed' });
    }

    async goto() {
        await this.page.goto('/');
    }

    async add(...tasks: string[]) {
        for (const task of tasks) {
            await this.input.fill(task);
            await this.page.keyboard.press('Enter');
        }
    }

    async complete(index = 0) {
        await this.items.nth(index).getByTestId('todo-item-toggle').check();
    }

    async delete(index = 0) {
        const item = this.items.nth(index);
        await item.hover();
        await item.getByTestId('todo-item-button').click();
    }

    async filter(name: 'All' | 'Active' | 'Completed') {
        await this.page.getByRole('link', { name, exact: true }).click();
    }
}
