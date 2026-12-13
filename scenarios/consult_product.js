const visit = async (page) => {
  await page.goto('products', {
    waitUntil: 'networkidle',
  });

  await page.waitForTimeout(3000);

  const firstProduct = page.locator('a[href^="/products/"]').first();
  await firstProduct.click();

  await page.waitForNetworkIdle();
  await page.waitForTimeout(10000);
  await page.scrollToEnd();
  await page.waitForNetworkIdle();
  await page.waitForTimeout(7000);
};

module.exports = visit;
