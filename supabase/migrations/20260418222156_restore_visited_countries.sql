/*
  # Restore visited countries for all families

  Restores the final state of visited_countries based on all previous migrations:
  - Sea Turtle: NOR, SWE, LVA, ESP, ITA, POL, JPN, FIN, DEU, FRA, CZE, HRV, SVK, HUN, SVN, AUT, GBR, EGY, MCO, EST, LTU
  - Elephant: LVA, EST, SWE, NOR, POL, DEU, BEL, IRL, FIN, GBR, TUR, EGY, ESP (final state from last migration)
  - Raccoon: USA, ISR, TUR, ESP, FRA, DNK, NOR, LVA, EST, FIN, BLY, UKR, EGY, POL, CZE, SVK, GBR, TUN, IRL, ITA, CHE, NLD, DEU, MCO, MLT, AUT, BEL, PRT, HUN, LTU
  - Dog: LTU
*/

UPDATE families SET visited_countries = ARRAY['NOR', 'SWE', 'LVA', 'ESP', 'ITA', 'POL', 'JPN', 'FIN', 'DEU', 'FRA', 'CZE', 'HRV', 'SVK', 'HUN', 'SVN', 'AUT', 'GBR', 'EGY', 'MCO', 'EST', 'LTU']
WHERE animal = 'sea_turtle';

UPDATE families SET visited_countries = ARRAY['LVA', 'EST', 'SWE', 'NOR', 'POL', 'DEU', 'BEL', 'IRL', 'FIN', 'GBR', 'TUR', 'EGY', 'ESP']
WHERE animal = 'elephant';

UPDATE families SET visited_countries = ARRAY['USA', 'ISR', 'TUR', 'ESP', 'FRA', 'DNK', 'NOR', 'LVA', 'EST', 'FIN', 'BLY', 'UKR', 'EGY', 'POL', 'CZE', 'SVK', 'GBR', 'TUN', 'IRL', 'ITA', 'CHE', 'NLD', 'DEU', 'MCO', 'MLT', 'AUT', 'BEL', 'PRT', 'HUN', 'LTU']
WHERE animal = 'raccoon';

UPDATE families SET visited_countries = ARRAY['LTU']
WHERE animal = 'dog';
