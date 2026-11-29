"""בדיקת עשן של האתר האמיתי, כולל כל שבעת האזורים ונייד."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

base = os.getenv('BASE_URL', 'http://127.0.0.1:8090').rstrip('/')
Path('test-results').mkdir(exist_ok=True)
with sync_playwright() as playwright:
    options = {'headless': True}
    if os.getenv('BROWSER_EXECUTABLE'):
        options['executable_path'] = os.environ['BROWSER_EXECUTABLE']
    browser = playwright.chromium.launch(**options)
    page = browser.new_page(viewport={'width': 390, 'height': 844})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    for feature in ['cakes', 'cupcakes', 'cookies', 'gifts', 'events', 'vegan', 'specials']:
        response = page.goto(base + '/feature/' + feature)
        assert response.status == 200, feature
        assert page.locator('.product').count() >= 2, feature
        page.locator('#budget').fill('100')
        assert page.locator('#result').inner_text().startswith('מוצגים '), feature
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), feature
    page.screenshot(path='test-results/mobile.png', full_page=True)
    assert not errors, errors
    browser.close()
print('Browser smoke check passed for all seven areas at mobile width')
