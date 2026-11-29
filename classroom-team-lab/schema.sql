CREATE TABLE IF NOT EXISTS feature_items (
    feature TEXT NOT NULL,
    slug TEXT NOT NULL,
    name TEXT NOT NULL,
    price INTEGER NOT NULL CHECK (price >= 0),
    PRIMARY KEY (feature, slug)
);
