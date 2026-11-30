-- Optional local demo data based on defaultData.tsx. Apply the schema first, then run:
-- npx wrangler d1 execute bit-groove --local --file=seeds/test-data.sql
-- Existing matching album samples are skipped, so this script is safe to rerun.

WITH sample_albums (
  title, artist, year, genre, format, condition, rating, purchasePrice,
  purchaseDate, notes, tracks, color, addedDate
) AS (
  VALUES
  (
    'Rumours', 'Fleetwood Mac', 1977, 'Rock', 'vinyl', 'Near Mint', 5, 28,
    '2023-06-10', 'Picked up at a flea market. Original pressing!',
    '["Second Hand News", "Dreams", "Never Going Back Again", "The Chain", "You Make Loving Fun", "I Don''t Want to Know", "Oh Daddy", "Gold Dust Woman"]',
    '#E87575', '2023-06-10'
  ),
  (
    'Kind of Blue', 'Miles Davis', 1959, 'Jazz', 'vinyl', 'Poor', 5, 45,
    '2023-03-22', 'Reissue, sounds incredible.',
    '["So What", "Freddie Freeloader", "Blue in Green", "All Blues", "Flamenco Sketches"]',
    '#A69BC8', '2023-03-22'
  ),
  (
    'OK Computer', 'Radiohead', 1997, 'Alternative', 'cd', 'Near Mint', 5, 12,
    '2022-11-05', 'Original CD with booklet in perfect shape.',
    '["Airbag", "Paranoid Android", "Subterranean Homesick Alien", "Exit Music", "Let Down", "Karma Police", "Fitter Happier", "Electioneering", "Climbing Up the Walls", "No Surprises", "Lucky", "The Tourist"]',
    '#91C9AD', '2022-11-05'
  ),
  (
    'Blue', 'Joni Mitchell', 1971, 'Folk', 'vinyl', 'Very Good', 4, 22,
    '2023-08-14', 'A few surface scratches but plays clean.',
    '["All I Want", "My Old Man", "Little Green", "Carey", "Blue", "California", "This Flight Tonight", "River", "A Case of You", "The Last Time I Saw Richard"]',
    '#F2C66D', '2023-08-14'
  ),
  (
    'Purple Rain', 'Prince', 1984, 'Funk', 'vinyl', 'Very Good', 5, 18,
    '2023-01-30', '',
    '["Let''s Go Crazy", "Take Me With U", "The Beautiful Ones", "Computer Blue", "Darling Nikki", "When Doves Cry", "I Would Die 4 U", "Baby I''m A Star", "Purple Rain"]',
    '#7B68EE', '2023-01-30'
  ),
  (
    'Nevermind', 'Nirvana', 1991, 'Grunge', 'cd', 'Good', 4, 8,
    '2021-07-19', 'Case cracked but disc is fine.',
    '["Smells Like Teen Spirit", "In Bloom", "Come as You Are", "Breed", "Lithium", "Polly", "Territorial Pissings", "Drain You", "Lounge Act", "Stay Away", "On a Plain", "Something in the Way"]',
    '#F4A987', '2021-07-19'
  ),
  (
    'The Miseducation of Lauryn Hill', 'Lauryn Hill', 1998, 'R&B', 'cassette',
    'Very Good', 4, 5, '2022-04-02',
    'Found in a thrift store bin. Sounds great!',
    '["Intro", "Lost Ones", "Ex-Factor", "To Zion", "Doo Wop (That Thing)", "Superstar", "Final Hour", "When It Hurts So Bad", "I Used to Love Him", "Forgive Them Father"]',
    '#91C9AD', '2022-04-02'
  ),
  (
    'Illmatic', 'Nas', 1994, 'Hip-Hop', 'cd', 'Near Mint', 5, 15,
    '2023-09-01', 'Classic. Perfect condition.',
    '["The Genesis", "N.Y. State of Mind", "Dead Presidents", "Halftime", "The World Is Yours", "Memory Lane", "One Love", "One Time 4 Your Mind", "Lucky Me"]',
    '#E87575', '2023-09-01'
  ),
  (
    'Discovery', 'Daft Punk', 2001, 'Electronic', 'vinyl', 'Mint', 5, 55,
    '2023-10-15', 'Sealed repress. Stunning.',
    '["One More Time", "Aerodynamic", "Digital Love", "Harder Better Faster Stronger", "Crescendolls", "Nightvision", "Superheroes", "High Life", "Something About Us", "Voyager", "Veridis Quo", "Short Circuit", "Face to Face", "Too Long"]',
    '#F2C66D', '2023-10-15'
  ),
  (
    'Tapestry', 'Carole King', 1971, 'Pop', 'vinyl', 'Very Good', 4, 16,
    '2022-09-08', '',
    '["I Feel the Earth Move", "So Far Away", "It''s Too Late", "Home Again", "Beautiful", "Way Over Yonder", "You''ve Got a Friend", "Where You Lead", "Will You Love Me Tomorrow", "Smackwater Jack", "Tapestry", "(You Make Me Feel Like) A Natural Woman"]',
    '#A69BC8', '2022-09-08'
  ),
  (
    'Thriller', 'Michael Jackson', 1982, 'Pop', 'vinyl', 'Poor', 5, 20,
    '2022-12-25', 'Christmas gift to myself.',
    '["Wanna Be Startin'' Somethin''", "Baby Be Mine", "The Girl Is Mine", "Thriller", "Beat It", "Billie Jean", "Human Nature", "P.Y.T.", "The Lady in My Life"]',
    '#F4A987', '2022-12-25'
  ),
  (
    'Born to Run', 'Bruce Springsteen', 1975, 'Rock', 'cd', 'Good', 3, 6,
    '2021-02-14', '',
    '["Thunder Road", "Tenth Avenue Freeze-Out", "Night", "Backstreets", "Born to Run", "She''s the One", "Meeting Across the River", "Jungleland"]',
    '#91C9AD', '2021-02-14'
  )
)
INSERT INTO albums (
  title, artist, year, genre, format, condition, rating, purchasePrice,
  purchaseDate, notes, tracks, color, addedDate
)
SELECT sample.*
FROM sample_albums AS sample
WHERE NOT EXISTS (
  SELECT 1
  FROM albums
  WHERE albums.title = sample.title
    AND albums.artist = sample.artist
    AND albums.year = sample.year
    AND albums.purchaseDate = sample.purchaseDate
    AND albums.addedDate = sample.addedDate
);

WITH sample_wishlist (
  title, artist, year, genre, format, priority, targetPrice, color
) AS (
  VALUES
  (
    'In the Aeroplane Over the Sea', 'Neutral Milk Hotel', 1998,
    'Indie Folk', 'vinyl', 'high', 35, '#F2C66D'
  ),
  (
    'Loveless', 'My Bloody Valentine', 1991, 'Shoegaze',
    'vinyl', 'high', 60, '#E87575'
  ),
  (
    'Ready to Die', 'The Notorious B.I.G.', 1994, 'Hip-Hop',
    'cd', 'medium', 20, '#A69BC8'
  ),
  (
    'Ágætis byrjun', 'Sigur Rós', 1999, 'Post-Rock',
    'vinyl', 'medium', 40, '#91C9AD'
  ),
  (
    'Vespertine', 'Björk', 2001, 'Electronic',
    'cassette', 'low', 15, '#F4A987'
  )
)
INSERT INTO wishlist_items (
  title, artist, year, genre, format, priority, targetPrice, color
)
SELECT sample.*
FROM sample_wishlist AS sample
WHERE NOT EXISTS (
  SELECT 1
  FROM wishlist_items
  WHERE wishlist_items.title = sample.title
    AND wishlist_items.artist = sample.artist
    AND wishlist_items.year = sample.year
);
