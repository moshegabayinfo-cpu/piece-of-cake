-- משימת SQL: הוסיפו רשומה שלישית באותה צורה, עם slug ייחודי.
INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('cookies', 'first', 'עוגיית שוקולד', 80),
  ('cookies', 'second', 'עוגיית שקדים', 140),
  ('cookies', 'Third', 'עוגיית קינדר', 110)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;
