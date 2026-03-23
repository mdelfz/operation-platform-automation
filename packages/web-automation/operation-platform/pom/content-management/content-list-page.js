export default class ContentListPage {
  constructor(page) {
    this.page = page;

    this.addContentButton = page.getByRole('button', { name: 'Tambah Content' });
    this.rowsPerPageSelect = page.getByTestId('selectRowsPerPage');
    this.firstRow = page.locator('[data-testid^="tableRow"]').first();
    this.firstRilisRow = page.locator('[data-testid^="tableRow"]').filter({ hasText: 'Rilis' }).filter({ hasNotText: 'Menunggu Rilis' }).first();
    this.lihatButtonRilis = this.firstRilisRow.getByRole('button', { name: 'Lihat' });
    this.firstMenungguRilisRow = page.locator('[data-testid^="tableRow"]').filter({ hasText: 'Menunggu Rilis' }).first();
    this.lihatButtonMenungguRilis = this.firstMenungguRilisRow.getByRole('button', { name: 'Lihat' });
    this.firstTidakAktifRow = page.locator('[data-testid^="tableRow"]').filter({ hasText: 'Tidak Aktif' }).first();
    this.lihatButtonTidakAktif = this.firstTidakAktifRow.getByRole('button', { name: 'Lihat' });
    this.nextPageButton = page.getByTestId('nextPageButton');
  }
}
