import AxeBuilder from '@axe-core/playwright';
import { test, expect, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => { await page.goto('/tests/fixtures/forms.html'); });

// A field by its label. The Autocomplete's list is labelled by the field's
// label too, so the Autocomplete is found by its combobox role.
const field = (page: Page, name: string) =>
  name === 'Reviewer'
    ? page.getByRole('combobox', { name, exact: true })
    : page.getByLabel(name, { exact: true });

test('visible labels focus controls, refs work, and blur reaches RHF and caller', async ({ page }) => {
  // Complete text fields first so blur validation does not move the next click target.
  await page.getByLabel('Email', { exact: true }).fill('reader@example.test');
  await page.getByLabel('Notes').fill('A note');
  await page.getByLabel('Role').click();
  await page.getByRole('option', { name: 'Reader', exact: true }).click();
  await page.getByRole('combobox', { name: 'Reviewer', exact: true }).fill('grace');
  await page.getByRole('option', { name: 'grace@example.test', exact: true }).click();
  await page.getByLabel('Proof', { exact: true }).setInputFiles({ name: 'proof.png', mimeType: 'image/png', buffer: Buffer.from('test') });
  for (const name of ['Email', 'Notes', 'Role', 'Reviewer', 'Proof']) {
    const control = field(page, name);
    await expect(control).toHaveAccessibleName(name);
    await page.locator('label').filter({ hasText: new RegExp(`^${name}$`) }).click();
    await expect(control).toBeFocused();
  }
  for (const name of ['email', 'notes', 'role', 'reviewer', 'proof']) {
    await page.getByTestId(`focus-${name}`).click();
    await expect(field(page, name[0].toUpperCase() + name.slice(1))).toBeFocused();
  }
  await page.getByTestId('external-ref').click();
  await expect(page.getByLabel('Email', { exact: true })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('status', { name: 'Touched fields' })).toContainText('"email":true');
  await expect(page.getByRole('status', { name: 'Blur callbacks' })).not.toHaveText('0');
  await expect(page.getByLabel('Disabled field')).toBeDisabled();
  await expect(page.getByLabel('Read-only field')).toHaveAttribute('readonly');
  await expect(page.getByLabel('Existing logo')).not.toHaveAttribute('required');
});

test('errors describe invalid controls and correction submits text, selection, and file', async ({ page }) => {
  await page.getByTestId('submit').click();
  await expect(page.getByLabel('Email', { exact: true })).toBeFocused();
  for (const name of ['Email', 'Notes', 'Role', 'Reviewer', 'Proof']) {
    const control = field(page, name);
    await expect(control).toHaveAttribute('aria-invalid', 'true');
    await expect(control).toHaveAccessibleDescription(/This field is required/);
  }
  await expect(page.getByLabel('Email', { exact: true })).toHaveAccessibleDescription(/Use your work address/);
  await page.getByLabel('Email', { exact: true }).fill('reader@example.test');
  await page.getByLabel('Notes').fill('Please review this proof.');
  await page.getByLabel('Role').click();
  await page.getByRole('option', { name: 'Reader', exact: true }).click();
  await page.getByRole('combobox', { name: 'Reviewer', exact: true }).fill('ada');
  await page.getByRole('option', { name: 'ada@example.test', exact: true }).click();
  await page.getByLabel('Proof', { exact: true }).setInputFiles({ name: 'proof.png', mimeType: 'image/png', buffer: Buffer.from('test') });
  await page.getByTestId('submit').click();
  await expect(page.getByRole('status', { name: 'Submitted data' })).toContainText('"proof":"proof.png"');
  await expect(page.getByRole('status', { name: 'Submitted data' })).toContainText('"role":"reader"');
  await expect(page.getByRole('status', { name: 'Submitted data' })).toContainText('"reviewer":"ada"');
  await expect(page.getByRole('combobox', { name: 'Reviewer', exact: true })).not.toHaveAttribute('aria-invalid');
  await expect(page.getByRole('combobox', { name: 'Reviewer', exact: true })).toHaveAccessibleDescription('Type to search');
  await expect(page.getByLabel('Email', { exact: true })).toHaveAttribute('aria-invalid', 'false');
  await expect(page.getByLabel('Email', { exact: true })).toHaveAccessibleDescription('Use your work address. Email help');
});

test('autocomplete filters options as the user types and keeps the choice', async ({ page }) => {
  const reviewer = page.getByRole('combobox', { name: 'Reviewer', exact: true });
  // Required for assistive technology only: the input holds the search text,
  // so a native required or name would misreport the chosen value.
  await expect(reviewer).toHaveAttribute('aria-required', 'true');
  await expect(reviewer).not.toHaveAttribute('required');
  await expect(reviewer).not.toHaveAttribute('name');
  await expect(reviewer).toHaveAccessibleDescription('Type to search');
  await reviewer.fill('gr');
  await expect(page.getByRole('option')).toHaveText(['grace@example.test']);
  await page.getByRole('option', { name: 'grace@example.test', exact: true }).click();
  await expect(reviewer).toHaveAttribute('placeholder', 'grace@example.test');
  await page.getByTestId('submit').click();
  await expect(reviewer).not.toHaveAttribute('aria-invalid');
});

test('autocomplete closes its list on a press outside the field', async ({ page }) => {
  const reviewer = page.getByRole('combobox', { name: 'Reviewer', exact: true });
  await reviewer.click();
  await expect(page.getByRole('listbox')).toBeVisible();
  // A fixed popover right under the input, as wide as it (not under the
  // helper text, and not clipped by a scrolling container).
  const input = (await reviewer.boundingBox())!;
  const list = (await page.getByRole('listbox').boundingBox())!;
  // Ariakit positions a wrapper around the list.
  expect(await page.getByRole('listbox').evaluate((el) => getComputedStyle(el.parentElement!).position)).toBe('fixed');
  expect(Math.abs(list.y - (input.y + input.height + 4))).toBeLessThanOrEqual(1);
  expect(Math.abs(list.width - input.width)).toBeLessThanOrEqual(1);
  await page.getByRole('heading', { name: 'Form controllers' }).click();
  await expect(page.getByRole('listbox')).toHaveCount(0);
  // Escape closes it too.
  await reviewer.click();
  await expect(page.getByRole('listbox')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('listbox')).toHaveCount(0);
});

test('full form has no automated A/AA accessibility violations before and after validation', async ({ page }) => {
  for (const invalid of [false, true]) {
    if (invalid) await page.getByTestId('submit').click();
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(result.violations).toEqual([]);
  }
});
