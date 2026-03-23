import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import ContentListPage from './content-list-page.js';

export default class ContentDetailPage {
  constructor(page) {
    this.page = page;
    this.contentListPage = new ContentListPage(page);

    this.nonaktifkanButton = page.getByRole('button', { name: 'Nonaktifkan' });
    this.aktifkanButton = page.getByRole('button', { name: 'Aktifkan' });
    this.hapusButton = page.getByRole('button', { name: 'Hapus' });
    this.ubahButton = page.getByRole('button', { name: 'Ubah' });
    this.deskripsiField = page.getByTestId('inputDescription');
    this.simpanButton = page.getByRole('button', { name: 'Simpan' });
  }

  async nonaktifkanContentAction() {
    await test.step('[Content Management] Nonaktifkan content', async () => {
      await this.setRowsPerPage();
      await this.goToNextPageIfNotFound(this.contentListPage.firstRilisRow);
      const judul = await this.contentListPage.firstRilisRow.locator('td').first().innerText();
      await this.contentListPage.lihatButtonRilis.click();
      await this.page.waitForURL('**/content-management/**');
      await this.nonaktifkanButton.click();
      await this.page.getByTestId('confirmationButtonSubmit').click();
      await expect(this.page.getByTestId('toastSuccess')).toBeVisible();
      await this.page.goBack();
      await expect(
        this.page.locator('[data-testid^="tableRow"]').filter({ hasText: judul })
      ).toContainText('Tidak Aktif');
    });
  }

  async hapusContentAction() {
    await test.step('[Content Management] Hapus content', async () => {
      await this.setRowsPerPage();
      await this.goToNextPageIfNotFound(this.contentListPage.firstRilisRow);
      const judul = await this.contentListPage.firstRilisRow.locator('td').first().innerText();
      await this.contentListPage.lihatButtonRilis.click();
      await this.page.waitForURL('**/content-management/**');
      await this.hapusButton.click();
      await this.page.getByTestId('confirmationButtonSubmit').click();
      await expect(this.page.getByTestId('toastSuccess')).toBeVisible();
      await this.page.waitForURL('**/content-management');
      await expect(
        this.page.locator('[data-testid^="tableRow"]').filter({ hasText: judul })
      ).toHaveCount(0);
    });
  }

  async aktifkanContentAction() {
    await test.step('[Content Management] Aktifkan content', async () => {
      await this.setRowsPerPage();
      await this.goToNextPageIfNotFound(this.contentListPage.firstTidakAktifRow);
      const judul = await this.contentListPage.firstTidakAktifRow.locator('td').first().innerText();
      await this.contentListPage.lihatButtonTidakAktif.click();
      await this.page.waitForURL('**/content-management/**');
      await this.aktifkanButton.click();
      await this.page.getByTestId('confirmationButtonSubmit').click();
      await expect(this.page.getByTestId('toastSuccess')).toBeVisible();
      await this.page.goBack();
      await expect(
        this.page.locator('[data-testid^="tableRow"]').filter({ hasText: judul })
      ).not.toContainText('Tidak Aktif');
    });
  }

  async ubahContentAction({
    deskripsi = faker.lorem.sentence()
  } = {}) {
    await test.step('[Content Management] Ubah content', async () => {
      await this.setRowsPerPage();
      await this.contentListPage.lihatButtonMenungguRilis.click();
      await this.page.waitForURL('**/content-management/**');
      await this.ubahButton.click();
      await this.page.waitForURL('**/content-management/**/edit');
      await this.deskripsiField.clear();
      await this.deskripsiField.fill(deskripsi);
      await this.simpanButton.click();
      await this.page.getByRole('button', { name: 'Ya' }).click();
      await expect(this.page.getByTestId('toastSuccess')).toBeVisible();
    });
  }

  async setRowsPerPage() {
    await this.contentListPage.rowsPerPageSelect.click();
    await this.page.getByRole('option', { name: '50' }).click();
  }

  async goToNextPageIfNotFound(row) {
    if (await row.count() === 0) {
      await this.contentListPage.nextPageButton.click();
    }
  }
}
