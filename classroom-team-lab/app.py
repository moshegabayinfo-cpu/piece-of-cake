"""אתר משותף: שבעה אזורים קטנים, אותה זרימת נתונים."""
import importlib
import logging
import os
from pathlib import Path
from flask import Flask, abort, render_template, send_from_directory
from jinja2 import ChoiceLoader, FileSystemLoader
from werkzeug.middleware.proxy_fix import ProxyFix
import db

logging.basicConfig(level=logging.INFO, format='%(levelname)s %(message)s')
app = Flask(__name__)
# השרת נגיש מאחורי reverse proxy יחיד, שמגדיר את התחילית והפרוטוקול.
app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1, x_prefix=1)
ROOT = Path(__file__).parent
app.jinja_loader = ChoiceLoader([
    FileSystemLoader(ROOT / 'templates'), FileSystemLoader(ROOT / 'features')
])
FEATURES = ['cakes', 'cupcakes', 'cookies', 'gifts', 'events', 'vegan', 'specials']
db.initialize()

@app.get('/')
def home():
    return render_template('index.html', features=FEATURES,
                           preview=os.getenv('PREVIEW_NAME', 'local'))

@app.get('/feature/<feature>')
def feature_page(feature):
    if feature not in FEATURES:
        abort(404)
    settings = importlib.import_module(f'features.{feature}.settings')
    items = db.get_items(feature, settings.MAX_ITEMS)
    banner = os.getenv(f'{feature.upper()}_BANNER', 'הסניף המקומי')
    return render_template(f'{feature}/page.html', feature=feature,
                           title=settings.TITLE, items=items, banner=banner)

@app.get('/feature-assets/<feature>/<filename>')
def feature_asset(feature, filename):
    if feature not in FEATURES or filename not in ('style.css', 'script.js'):
        abort(404)
    return send_from_directory(ROOT / 'features' / feature, filename)

@app.get('/health')
def health():
    with db.connect() as connection:
        connection.execute('SELECT 1').fetchone()
    return {'status': 'ok', 'preview': os.getenv('PREVIEW_NAME', 'local')}

@app.errorhandler(500)
def server_error(error):
    return 'אירעה שגיאה. בדקו את לוג השרת.', 500

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8000, debug=False)
