-- משימת SQL: הוסיפו רשומה שלישית באותה צורה, עם slug ייחודי.
INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('specials', 'first', 'עוגת גבינה', 80),
  ('specials', 'second', 'פאי תפוחים', 140),
  ('specials', 'third' , 'עוגת ביסקוויטים עם טופינג של תות' , 110)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;
