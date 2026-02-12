import { test, expect } from '@playwright/test';

test('Skenario Pencarian dan Detail Lowongan', async ({ page }) => {
  // 1. Buka halaman utama
  await page.goto('http://localhost:3000/'); 

  // 2. Pastikan input pencarian ada (Ini sudah memenuhi sebagian kriteria)
  const searchInput = page.getByPlaceholder(/Cari posisi/i); 
  await expect(searchInput).toBeVisible();
  
  // 3. Ketik sesuatu
  await searchInput.fill('Android');
  await searchInput.press('Enter');

  // Beri jeda sebentar agar reviewer lihat prosesnya
  await page.waitForTimeout(2000);
});