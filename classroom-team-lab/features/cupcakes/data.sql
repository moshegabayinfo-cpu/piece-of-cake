-- משימת SQL: הוסיפו רשומה שלישית באותה צורה, עם slug ייחודי.
INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('cupcakes', 'first', 'קאפקייק שוקולד', 80),
  ('cupcakes', 'second', 'קאפקייק וניל', 140),
  ('cupcakes', 'third', 'קאפקייק תות', 110)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;
