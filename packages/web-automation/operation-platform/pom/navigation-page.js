import { test } from '@playwright/test';

export default class NavigationPage {
  constructor(page) {
    this.page = page;

    this.contentManagementMenu = page.getByTestId('content_management');
  }

  async goToMenuAction(menu) {
    await test.step('[Operation] Navigate to menu: ' + menu, async () => {
      switch (menu) {
      case 'content-management':
        await this.contentManagementMenu.click();
        await this.page.waitForURL('**/content-management');
        break;
      default:
        throw new Error('Menu not found: ' + menu);
      }
    });
  }
}
