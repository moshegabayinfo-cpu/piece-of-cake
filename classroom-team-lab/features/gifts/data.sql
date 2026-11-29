-- משימת SQL: הוסיפו רשומה שלישית באותה צורה, עם slug ייחודי.
INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('gifts', 'first', 'מארז יום הולדת', 80),
  ('gifts', 'second', 'מארז תודה', 140),
  ('gifts', 'third', 'מארז ליום הולדת', 110)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;
