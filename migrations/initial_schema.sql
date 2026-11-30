CREATE TABLE IF NOT EXISTS albums (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  year INTEGER NOT NULL,
  genre TEXT NOT NULL,
  format TEXT NOT NULL CHECK (format IN ('vinyl', 'cd', 'cassette')),
  condition TEXT NOT NULL CHECK (
    condition IN ('Mint', 'Near Mint', 'Very Good', 'Good', 'Fair', 'Poor')
  ),
  rating INTEGER NOT NULL CHECK (rating BETWEEN 0 AND 5),
  purchasePrice REAL NOT NULL CHECK (purchasePrice >= 0),
  purchaseDate TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  tracks TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(tracks)),
  color TEXT NOT NULL,
  addedDate TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS wishlist_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  year INTEGER NOT NULL,
  genre TEXT NOT NULL,
  format TEXT NOT NULL CHECK (format IN ('vinyl', 'cd', 'cassette')),
  priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
  targetPrice REAL NOT NULL CHECK (targetPrice >= 0),
  color TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS albums_format_idx ON albums (format);
CREATE INDEX IF NOT EXISTS albums_genre_idx ON albums (genre);
CREATE INDEX IF NOT EXISTS wishlist_items_priority_idx ON wishlist_items (priority);
