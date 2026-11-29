UPDATE feature_items
SET slug = 'third'
WHERE feature = 'cookies'
  AND slug = 'Third'
  AND NOT EXISTS (
    SELECT 1 FROM feature_items
    WHERE feature = 'cookies' AND slug = 'third'
  );
INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('cookies', 'first', 'עוגיית שוקולד', 80),
  ('cookies', 'second', 'עוגיית שקדים', 140),
  ('cookies', 'third', 'עוגיית קינדר', 110)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;