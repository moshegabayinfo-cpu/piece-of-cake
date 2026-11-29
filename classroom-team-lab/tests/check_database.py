"""Integration test: real PostgreSQL, repeatable seed, all seven queries."""
import db

db.initialize()
with db.connect() as connection:
    before = connection.execute('SELECT COUNT(*) AS total FROM feature_items').fetchone()['total']
db.initialize()
with db.connect() as connection:
    after = connection.execute('SELECT COUNT(*) AS total FROM feature_items').fetchone()['total']
assert before == after, 'Running the seed twice duplicated rows'
for feature in ['cakes', 'cupcakes', 'cookies', 'gifts', 'events', 'vegan', 'specials']:
    items = db.get_items(feature, 10)
    assert len(items) >= 2, feature
    assert all(item['price'] >= 0 for item in items), feature
    assert len(db.get_items(feature, 1)) == 1
assert db.get_items("cakes' OR 1=1 --", 10) == [], 'Query must remain parameterized'
print(f'PostgreSQL integration passed: {after} rows; seed is idempotent')
