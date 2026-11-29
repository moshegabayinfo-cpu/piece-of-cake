-- משימת SQL: הוסיפו רשומה שלישית באותה צורה, עם slug ייחודי.
INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('vegan', 'first', 'עוגת גזר טבעונית', 80),
  ('vegan', 'second', 'עוגת שוקולד טבעונית', 140),
  ('vegan', 'third', 'עוגת וניל טבעונית', 110)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;
