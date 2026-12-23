import { test as base, expect } from '@playwright/test';
import { DropdownPage } from './pages/dropdown.page';
import { CheckboxesPage } from './pages/checkboxes.page';
import { SliderPage } from './pages/slider.page';
import { TablesPage } from './pages/tables.page';
import { DialogsPage } from './pages/dialogs.page';
import { FilesPage } from './pages/files.page';
import { WindowsPage } from './pages/windows.page';
import { EditorPage } from './pages/editor.page';
import { DynamicLoadingPage } from './pages/dynamic-loading.page';
import { InfiniteScrollPage } from './pages/infinite-scroll.page';

type Pages = {
  dropdownPage: DropdownPage;
  checkboxesPage: CheckboxesPage;
  sliderPage: SliderPage;
  tablesPage: TablesPage;
  dialogsPage: DialogsPage;
  filesPage: FilesPage;
  windowsPage: WindowsPage;
  editorPage: EditorPage;
  dynamicLoadingPage: DynamicLoadingPage;
  infiniteScrollPage: InfiniteScrollPage;
};

// Кожна фікстура віддає вже відкриту сторінку
export const test = base.extend<Pages>({
  dropdownPage: async ({ page }, use) => {
    const target = new DropdownPage(page);
    await target.open();
    await use(target);
  },
  checkboxesPage: async ({ page }, use) => {
    const target = new CheckboxesPage(page);
    await target.open();
    await use(target);
  },
  sliderPage: async ({ page }, use) => {
    const target = new SliderPage(page);
    await target.open();
    await use(target);
  },
  tablesPage: async ({ page }, use) => {
    const target = new TablesPage(page);
    await target.open();
    await use(target);
  },
  dialogsPage: async ({ page }, use) => {
    const target = new DialogsPage(page);
    await target.open();
    await use(target);
  },
  filesPage: async ({ page }, use) => {
    const target = new FilesPage(page);
    await target.open();
    await use(target);
  },
  windowsPage: async ({ page }, use) => {
    const target = new WindowsPage(page);
    await target.open();
    await use(target);
  },
  editorPage: async ({ page }, use) => {
    const target = new EditorPage(page);
    await target.open();
    await use(target);
  },
  dynamicLoadingPage: async ({ page }, use) => {
    const target = new DynamicLoadingPage(page);
    await target.open();
    await use(target);
  },
  infiniteScrollPage: async ({ page }, use) => {
    const target = new InfiniteScrollPage(page);
    await target.open();
    await use(target);
  },
});

export { expect };
