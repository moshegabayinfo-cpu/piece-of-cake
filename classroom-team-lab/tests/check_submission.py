"""בדיקת קבלה להגשה: python tests/check_submission.py lamis URL
בודקת את ההתנהגות באתר הפרוס. אינה מחליפה קריאת diff ושאלות הבנה.
"""
import json
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
students = json.loads((root / 'students.json').read_text(encoding='utf-8'))
student = next(row for row in students if row['slug'] == sys.argv[1])
base = sys.argv[2].rstrip('/') if len(sys.argv) > 2 else f"https://technion.tech4b.org/preview/{student['slug']}"
report = []

def record(label, passed, points):
    report.append({'check': label, 'passed': bool(passed), 'points': points if passed else 0, 'maximum': points})

with sync_playwright() as playwright:
    options = {'headless': True}
    if os.getenv('BROWSER_EXECUTABLE'):
        options['executable_path'] = os.environ['BROWSER_EXECUTABLE']
    browser = playwright.chromium.launch(**options)
    page = browser.new_page(viewport={'width': 390, 'height': 844})
    response = page.goto(base + '/feature/' + student['feature'])
    assert response.status == 200, 'האתר עדיין לא עלה; בדקו Actions'
    record('Python: כותרת אישית', page.locator('h1').inner_text() == student['title'] + ' — הבחירה של ' + student['name'], 10)
    paragraph = page.locator('.feature > p:not(.banner):not(#result)')
    record('HTML: פסקת היכרות', paragraph.count() >= 1 and bool(paragraph.first.inner_text().strip()), 10)
    color = page.locator('h1').evaluate('(element) => getComputedStyle(element).color')
    record('CSS: צבע כותרת אישי', color != 'rgb(116, 68, 46)', 10)
    prices = page.locator('.product').evaluate_all('(elements) => elements.map(e => Number(e.dataset.price)).sort((a,b)=>a-b)')
    record('SQL: מוצר נוסף במחיר 110', prices == [80, 110, 140], 15)
    cards = page.locator('.product').all_inner_texts()
    record('Jinja2: מחירים מוצגים בכרטיסים', len(cards) == 3 and all('₪' in text for text in cards), 15)
    record('Docker: שם סניף אישי', page.locator('.banner').inner_text() == 'הסניף של ' + student['name'], 10)
    correct = True
    for value, expected in [('100',1), ('110',2), ('0',0), ('',3)]:
        page.locator('#budget').fill(value)
        actual = page.locator('.product:visible').count()
        if actual != expected:
            correct = False
    record('JavaScript: ריק, 100, 110 ו־0', correct, 20)
    record('מובייל: אין גלילה אופקית', page.evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 0)
    browser.close()

for item in report:
    print(('PASS' if item['passed'] else 'TODO') + f" | {item['check']} | {item['points']}/{item['maximum']}")
print(f"התנהגות האתר: {sum(item['points'] for item in report)}/90. עוד 10 נקודות לבדיקה ידנית של Git ו־checks.md.")
sys.exit(0 if all(item['passed'] for item in report) else 1)
