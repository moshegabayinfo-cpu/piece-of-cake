-- משימת SQL: הוסיפו רשומה שלישית באותה צורה, עם slug ייחודי.
INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('gifts', 'first', 'מארז בוקר מתוק', 80),
  ('gifts', 'second', 'מארז חגיגי', 140),
  ('gifts', 'third', 'מארז תודה', 110),
  ('gifts', 'fourth', 'מארז יום הולדת', 170)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;
