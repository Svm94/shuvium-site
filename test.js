import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Navigate to local app
  await page.goto('http://localhost:5173');

  // Wait for the app to render
  await page.waitForLoadState('networkidle');

  // Find the skip link
  const skipLink = page.locator('text="Skip to main content"');

  // Verify it exists in the DOM but is visually hidden by transform
  const isHidden = await skipLink.evaluate((el) => {
    const style = window.getComputedStyle(el);
    return style.transform.includes('-200%') || style.transform.includes('matrix') || el.className.includes('-translate-y-[200%]');
  });
  console.log('Skip link starts hidden:', isHidden);

  // Focus the link
  await skipLink.focus();
  await page.waitForTimeout(500); // Give transition time

  console.log('Skip link focused.');

  // Verify the focus-visible styles are applied by checking classes
  const classes = await skipLink.getAttribute('class');
  const hasFocusVisibleStyles = classes.includes('focus-visible:translate-y-0') && classes.includes('focus-visible:outline-none');
  console.log('Skip link has focus-visible classes:', hasFocusVisibleStyles);

  // Test interaction: click/press enter to follow the link
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);

  // Verify focus moved to main content
  const focusedId = await page.evaluate(() => document.activeElement.id);
  console.log('Focus moved to:', focusedId);

  await browser.close();

  if (isHidden && hasFocusVisibleStyles && focusedId === 'main-content') {
    console.log('✅ Accessibility verification passed.');
    process.exit(0);
  } else {
    console.error('❌ Accessibility verification failed.');
    process.exit(1);
  }
})();
