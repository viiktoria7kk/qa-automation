import { test, expect } from './fixtures';

test('вибір значення у випадному списку', async ({ dropdownPage }) => {
  await dropdownPage.choose('2');
  await expect(dropdownPage.select).toHaveValue('2');
  await expect(dropdownPage.selected).toHaveText('Option 2');
});

test('керування станом прапорців', async ({ checkboxesPage }) => {
  const { boxes } = checkboxesPage;
  await expect(boxes).toHaveCount(2);

  // check() і uncheck() встановлюють стан незалежно від поточного
  await boxes.nth(0).check();
  await boxes.nth(1).uncheck();

  await expect(boxes.nth(0)).toBeChecked();
  await expect(boxes.nth(1)).not.toBeChecked();
});

test('переміщення повзунка клавіатурою', async ({ sliderPage }) => {
  await sliderPage.increase(3);
  await expect(sliderPage.value).toHaveText('1.5');
});
