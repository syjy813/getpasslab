async function openFacilityToc(page) {
  const toc = page.locator('.facility-toc-sidebar:visible, .facility-toc:visible');
  const toggle = toc.locator('summary');
  if (await toggle.isVisible() && !(await toc.evaluate(element => element.open))) {
    await toggle.click();
  }
  return toc;
}

module.exports = { openFacilityToc };
