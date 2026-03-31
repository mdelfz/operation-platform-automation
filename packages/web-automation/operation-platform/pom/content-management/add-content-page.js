import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import moment from 'moment-timezone';
import ContentListPage from './content-list-page.js';
import { IMG } from '@automation/common-module/fixtures/files.js';

export default class AddContentPage {
  constructor(page) {
    this.page = page;
    this.contentListPage = new ContentListPage(page);

    this.uploadDocumentInput = page.getByTestId('fileUploadBannerDocumentIdUploadMore');
    this.judulField = page.getByTestId('inputTitle');
    this.linkField = page.getByTestId('inputUrl');
    this.tanggalRilisField = page.getByTestId('inputReleaseAt');
    this.deskripsiField = page.getByTestId('inputDescription');
    this.simpanButton = page.getByRole('button', { name: 'Simpan' });
  }

  async addContentAction({
    judul = faker.lorem.words(3),
    link = 'https://www.google.com/',
    tanggalRilis = moment().add(1, 'days'),
    deskripsi = faker.lorem.sentence()
  } = {}) {
    await test.step('[Content Management] Add new content', async () => {
      await this.contentListPage.addContentButton.click();
      await this.uploadDocumentInput.setInputFiles(IMG.CONTENT);
      await this.judulField.fill(judul);
      await this.linkField.fill(link);
      await this.tanggalRilisField.click();
      if (tanggalRilis.month() !== moment().month()) {
        await this.page.locator('button.rdrNextButton').click();
      }
      await this.page.locator('button.rdrDay:not(.rdrDayDisabled):not(.rdrDayPassive)').filter({ hasText: new RegExp(`^${tanggalRilis.date()}$`) }).first().click();
      await this.page.getByRole('button', { name: 'Pilih' }).click();
      await this.deskripsiField.fill(deskripsi);
      await this.simpanButton.click();
      await this.page.getByRole('button', { name: 'Ya' }).click();
      await expect(this.page.getByTestId('toastSuccess')).toBeVisible();
      await this.page.waitForURL('**/content-management');
      await expect(this.page.locator('[data-testid^="tableRow"]').filter({ hasText: judul })).toBeVisible();
    });
    return judul;
  }
}
