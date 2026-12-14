const visit = async (page) => {
  await page.goto('products', {
    waitUntil: 'networkidle',
  });
  await page.fill('input', 'chocolat')
  await page.click('button[type="submit"]')
  await page.waitForNetworkIdle()
  await page.click('#next-button')
  await page.waitForNetworkIdle()

  await page.click('#previous-button')
  await page.waitForNetworkIdle()
  await page.waitForTimeout(10000);
  await page.scrollToEnd();
  await page.waitForNetworkIdle();
  await page.waitForTimeout(7000);
};

module.exports = visit;
