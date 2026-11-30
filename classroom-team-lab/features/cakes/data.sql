-- משימת SQL: הוסיפו רשומה שלישית באותה צורה, עם slug ייחודי.
INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('cakes', 'first', 'עוגת שוקולד', 80),
  ('cakes', 'second', 'עוגת וניל', 140),
  ('cakes', 'third', 'עוגת שוקולד לבן', 110),
  ('cakes', 'fourth', 'עוגת תות', 170)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;
