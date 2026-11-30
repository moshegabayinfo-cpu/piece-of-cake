INSERT INTO feature_items (feature, slug, name, price) VALUES
  ('vegan', 'first', 'טבעונית שוקולד', 80),
  ('vegan', 'second', 'טבעונית וניל', 140),
  ('vegan', 'third', 'טבעונית לימון', 110),
  ('vegan', 'fourth', 'טבעונית פירות', 170)
ON CONFLICT (feature, slug) DO UPDATE
SET name = EXCLUDED.name, price = EXCLUDED.price;
