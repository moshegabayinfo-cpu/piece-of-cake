-- משימת SQL: הוסיפו רשומה שלישית באותה צורה, עם slug ייחודי.
INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('events', 'first', 'עוגת יום הולדת', 80),
  ('events', 'second', 'עוגת סיום קורס', 140),
  ('events', 'third', 'עוגה  ', 110)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;
