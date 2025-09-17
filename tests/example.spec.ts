// @ts-check
const { test, expect } = require('@playwright/test');

test('has title', async ({ page }) => {
  // a. Truy cập trang web
  await page.goto('https://fnb.kiotviet.vn/');

  // b. Kiểm tra Title contains text ‘Đăng nhập’
  await expect(page).toHaveTitle(/Đăng nhập/);
});

test('get started link', async ({ page }) => {
  // a. Truy cập trang
  await page.goto('https://fnb.kiotviet.vn/');

  // b. Click vào link chứa text “Quên mật khẩu”
  await page.getByRole('link', { name: 'Quên mật khẩu' }).click();

  // c. Kiểm tra heading có nội dung “Quên mật khẩu”
  await expect(page.getByRole('heading', { name: 'Quên mật khẩu' })).toBeVisible();
});
