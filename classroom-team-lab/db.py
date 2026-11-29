"""כל גישה למסד עוברת כאן; אין סיסמאות בקוד או בלוגים."""
import logging
import os
from pathlib import Path
import psycopg
from psycopg.rows import dict_row

ROOT = Path(__file__).parent
logger = logging.getLogger(__name__)

def connect():
    return psycopg.connect(os.environ['DATABASE_URL'], row_factory=dict_row, connect_timeout=5)

def initialize():
    # פעולת seed חוזרת בבטחה: הרשומות מתעדכנות לפי המפתח שלהן.
    with connect() as connection:
        connection.execute((ROOT / 'schema.sql').read_text(encoding='utf-8'))
        for seed in sorted((ROOT / 'features').glob('*/data.sql')):
            connection.execute(seed.read_text(encoding='utf-8'))
    logger.info('Database schema and classroom sample data ready')

def get_items(feature, limit):
    # ערכים מועברים כפרמטרים; לא מחברים קלט משתמש למחרוזת SQL.
    with connect() as connection:
        rows = connection.execute(
            'SELECT slug, name, price FROM feature_items WHERE feature = %s ORDER BY price, slug LIMIT %s',
            (feature, limit),
        ).fetchall()
    logger.info('SELECT feature=%s rows=%s', feature, len(rows))
    return rows
