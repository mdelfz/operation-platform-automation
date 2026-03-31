import { test } from '@playwright/test';
import { env } from '@automation/common-module/config/index.js';
import KeycloakLoginPage from '@common/utils/helpers/playwright-keycloack-login.js';
import NavigationPage from '../pom/navigation-page.js';
import AddContentPage from '../pom/content-management/add-content-page.js';
import ContentDetailPage from '../pom/content-management/content-detail-page.js';

const OPERATION = env.OPERATION_PLATFORM;

test.describe('Content Management', () => {
  test.beforeEach(async ({ page }) => {
    const keyCloakLoginPage = new KeycloakLoginPage(page);
    const navigationPage = new NavigationPage(page);

    await keyCloakLoginPage.loginAction({
      platformUrl: OPERATION.BASE_URL,
      username: OPERATION.USER.ADMIN_TOOLS,
      password: OPERATION.USER.DEFAULT_PASSWORD
    });

    await navigationPage.goToMenuAction('content-management');
  });

  test('should be able to add new content', async ({ page }) => {
    const addContentPage = new AddContentPage(page);
    await addContentPage.addContentAction();
  });

  test('should be able to edit content', async ({ page }) => {
    const addContentPage = new AddContentPage(page);
    const contentDetailPage = new ContentDetailPage(page);
    const judul = await addContentPage.addContentAction();
    await contentDetailPage.ubahContentAction({ judul });
  });

  test('should be able to hapus content', async ({ page }) => {
    const addContentPage = new AddContentPage(page);
    const contentDetailPage = new ContentDetailPage(page);
    const judul = await addContentPage.addContentAction();
    await contentDetailPage.hapusContentAction({ judul });
  });

  test('should be able to nonaktifkan content', async ({ page }) => {
    const addContentPage = new AddContentPage(page);
    const contentDetailPage = new ContentDetailPage(page);
    const judul = await addContentPage.addContentAction();
    await contentDetailPage.nonaktifkanContentAction({ judul });
  });

  test('should be able to aktifkan content', async ({ page }) => {
    const addContentPage = new AddContentPage(page);
    const contentDetailPage = new ContentDetailPage(page);
    const judul = await addContentPage.addContentAction();
    await contentDetailPage.nonaktifkanContentAction({ judul });
    await contentDetailPage.aktifkanContentAction({ judul });
  });
});
