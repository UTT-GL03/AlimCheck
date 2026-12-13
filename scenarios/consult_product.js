const visit = async (page) => {
  await page.goto('products/fixed-chocolat-noir-70', {
    waitUntil: 'networkidle',
  });

  await page.waitForTimeout(10000);
  await page.scrollToEnd();
  await page.waitForNetworkIdle();
  await page.waitForTimeout(7000);
};

module.exports = visit;