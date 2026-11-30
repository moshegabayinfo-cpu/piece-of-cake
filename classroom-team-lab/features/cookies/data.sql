INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('cookies', 'first', 'עוגיות שוקולד', 80),
  ('cookies', 'second', 'עוגיות שקדים', 140),
  ('cookies', 'third', 'עוגיות קינדר', 110),
  ('cookies', 'fourth', 'עוגיות פיסטוק', 170)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;