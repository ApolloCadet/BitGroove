PRAGMA defer_foreign_keys=TRUE;
CREATE TABLE albums (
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
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(1,'Rumours','Fleetwood Mac',1977,'Rock','vinyl','Near Mint',5,28,'2023-06-10','Picked up at a flea market. Original pressing!','["Second Hand News", "Dreams", "Never Going Back Again", "The Chain", "You Make Loving Fun", "I Don''t Want to Know", "Oh Daddy", "Gold Dust Woman"]','#E87575','2023-06-10');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(2,'Kind of Blue','Miles Davis',1959,'Jazz','vinyl','Poor',5,45,'2023-03-22','Reissue, sounds incredible.','["So What", "Freddie Freeloader", "Blue in Green", "All Blues", "Flamenco Sketches"]','#A69BC8','2023-03-22');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(3,'OK Computer','Radiohead',1997,'Alternative','cd','Near Mint',5,12,'2022-11-05','Original CD with booklet in perfect shape.','["Airbag", "Paranoid Android", "Subterranean Homesick Alien", "Exit Music", "Let Down", "Karma Police", "Fitter Happier", "Electioneering", "Climbing Up the Walls", "No Surprises", "Lucky", "The Tourist"]','#91C9AD','2022-11-05');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(4,'Blue','Joni Mitchell',1971,'Folk','vinyl','Very Good',4,22,'2023-08-14','A few surface scratches but plays clean.','["All I Want", "My Old Man", "Little Green", "Carey", "Blue", "California", "This Flight Tonight", "River", "A Case of You", "The Last Time I Saw Richard"]','#F2C66D','2023-08-14');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(5,'Purple Rain','Prince',1984,'Funk','vinyl','Very Good',5,18,'2023-01-30','','["Let''s Go Crazy", "Take Me With U", "The Beautiful Ones", "Computer Blue", "Darling Nikki", "When Doves Cry", "I Would Die 4 U", "Baby I''m A Star", "Purple Rain"]','#7B68EE','2023-01-30');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(6,'Nevermind','Nirvana',1991,'Grunge','cd','Good',4,8,'2021-07-19','Case cracked but disc is fine.','["Smells Like Teen Spirit", "In Bloom", "Come as You Are", "Breed", "Lithium", "Polly", "Territorial Pissings", "Drain You", "Lounge Act", "Stay Away", "On a Plain", "Something in the Way"]','#F4A987','2021-07-19');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(7,'The Miseducation of Lauryn Hill','Lauryn Hill',1998,'R&B','cassette','Very Good',4,5,'2022-04-02','Found in a thrift store bin. Sounds great!','["Intro", "Lost Ones", "Ex-Factor", "To Zion", "Doo Wop (That Thing)", "Superstar", "Final Hour", "When It Hurts So Bad", "I Used to Love Him", "Forgive Them Father"]','#91C9AD','2022-04-02');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(8,'Illmatic','Nas',1994,'Hip-Hop','cd','Near Mint',5,15,'2023-09-01','Classic. Perfect condition.','["The Genesis", "N.Y. State of Mind", "Dead Presidents", "Halftime", "The World Is Yours", "Memory Lane", "One Love", "One Time 4 Your Mind", "Lucky Me"]','#E87575','2023-09-01');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(9,'Discovery','Daft Punk',2001,'Electronic','vinyl','Mint',5,55,'2023-10-15','Sealed repress. Stunning.','["One More Time", "Aerodynamic", "Digital Love", "Harder Better Faster Stronger", "Crescendolls", "Nightvision", "Superheroes", "High Life", "Something About Us", "Voyager", "Veridis Quo", "Short Circuit", "Face to Face", "Too Long"]','#F2C66D','2023-10-15');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(10,'Tapestry','Carole King',1971,'Pop','vinyl','Very Good',4,16,'2022-09-08','','["I Feel the Earth Move", "So Far Away", "It''s Too Late", "Home Again", "Beautiful", "Way Over Yonder", "You''ve Got a Friend", "Where You Lead", "Will You Love Me Tomorrow", "Smackwater Jack", "Tapestry", "(You Make Me Feel Like) A Natural Woman"]','#A69BC8','2022-09-08');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(11,'Thriller','Michael Jackson',1982,'Pop','vinyl','Poor',5,20,'2022-12-25','Christmas gift to myself.','["Wanna Be Startin'' Somethin''", "Baby Be Mine", "The Girl Is Mine", "Thriller", "Beat It", "Billie Jean", "Human Nature", "P.Y.T.", "The Lady in My Life"]','#F4A987','2022-12-25');
INSERT INTO "albums" ("id","title","artist","year","genre","format","condition","rating","purchasePrice","purchaseDate","notes","tracks","color","addedDate") VALUES(12,'Born to Run','Bruce Springsteen',1975,'Rock','cd','Good',3,6,'2021-02-14','','["Thunder Road", "Tenth Avenue Freeze-Out", "Night", "Backstreets", "Born to Run", "She''s the One", "Meeting Across the River", "Jungleland"]','#91C9AD','2021-02-14');
CREATE TABLE wishlist_items (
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
INSERT INTO "wishlist_items" ("id","title","artist","year","genre","format","priority","targetPrice","color") VALUES(1,'In the Aeroplane Over the Sea','Neutral Milk Hotel',1998,'Indie Folk','vinyl','high',35,'#F2C66D');
INSERT INTO "wishlist_items" ("id","title","artist","year","genre","format","priority","targetPrice","color") VALUES(2,'Loveless','My Bloody Valentine',1991,'Shoegaze','vinyl','high',60,'#E87575');
INSERT INTO "wishlist_items" ("id","title","artist","year","genre","format","priority","targetPrice","color") VALUES(3,'Ready to Die','The Notorious B.I.G.',1994,'Hip-Hop','cd','medium',20,'#A69BC8');
INSERT INTO "wishlist_items" ("id","title","artist","year","genre","format","priority","targetPrice","color") VALUES(4,'Ágætis byrjun','Sigur Rós',1999,'Post-Rock','vinyl','medium',40,'#91C9AD');
INSERT INTO "wishlist_items" ("id","title","artist","year","genre","format","priority","targetPrice","color") VALUES(5,'Vespertine','Björk',2001,'Electronic','cassette','low',15,'#F4A987');
DELETE FROM sqlite_sequence;
INSERT INTO "sqlite_sequence" ("name","seq") VALUES('albums',12);
INSERT INTO "sqlite_sequence" ("name","seq") VALUES('wishlist_items',5);
CREATE INDEX albums_format_idx ON albums (format);
CREATE INDEX albums_genre_idx ON albums (genre);
CREATE INDEX wishlist_items_priority_idx ON wishlist_items (priority);
