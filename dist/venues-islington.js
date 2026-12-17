// Area additions for Highbury, Canonbury and Islington. Pins use venue or nearby postcode coordinates.
export const islingtonVenues = [
  {
    id: 'gillespie-park', name: 'Gillespie Park', category: 'culture', kind: 'Outdoors', area: 'Highbury',
    lat: 51.55808, lng: -0.10671, priceMin: 0, priceMax: 0, duration: 35, moods: ['outdoors', 'curious'],
    description: 'Slip behind the stadium into a nature reserve with ponds, meadow paths and railway edges.',
    timing: 'Free. Closes at dusk and on Emirates Stadium event days.',
    url: 'https://www.islington.gov.uk/physical-activity-parks-and-trees/nature-reserves/gillespie-park-and-ecology-centre',
    mapQuery: 'Gillespie Park, Ecology Centre entrance, 191 Drayton Park, London N5 1PH'
  },
  {
    id: 'olden-community-garden', name: 'Olden Community Garden', category: 'culture', kind: 'Outdoors', area: 'Highbury',
    lat: 51.55234, lng: -0.10458, priceMin: 0, priceMax: 0, duration: 30, moods: ['outdoors', 'curious', 'date'],
    description: 'Woodland paths, an orchard and a wildlife pond on a former railway embankment behind Whistler Street.',
    timing: 'Visits on selected Tuesdays and Saturdays, February to November. Check the garden’s own dates.',
    scheduleOnly: true, url: 'https://www.oldengarden.org/contact-us/',
    mapQuery: 'Olden Community Garden, opposite 22 Whistler Street, London N5 1NH'
  },
  {
    id: 'new-river-walk-canonbury', name: 'New River Walk', category: 'culture', kind: 'Outdoors', area: 'Canonbury',
    lat: 51.54436, lng: -0.09425, priceMin: 0, priceMax: 0, duration: 30, moods: ['outdoors', 'curious', 'date'],
    description: 'Follow the old water supply through leafy Canonbury. Look for footbridges, ducks and a brick hut by the water.',
    timing: 'Free. Best in daylight; check for path works after heavy rain.',
    url: 'https://canonburysociety.org.uk/new-river-walk/',
    mapQuery: 'New River Walk, Willow Bridge Road entrance, Canonbury, Islington, London'
  },
  {
    id: 'canonbury-square-gardens', name: 'Canonbury Square Gardens', category: 'culture', kind: 'Outdoors', area: 'Canonbury',
    lat: 51.54358, lng: -0.10049, priceMin: 0, priceMax: 0, duration: 20, moods: ['outdoors', 'cosy', 'culture', 'date'],
    description: 'Take the bench route around this pocket of Georgian terraces. The planted beds are looked after by neighbours.',
    timing: 'Free. Visit in daylight.',
    url: 'https://www.friendsofcanonburysquare.org.uk/', mapQuery: 'Canonbury Square Gardens, Canonbury Square, London N1'
  },
  {
    id: 'culpeper-community-garden', name: 'Culpeper Community Garden', category: 'culture', kind: 'Outdoors', area: 'Angel',
    lat: 51.53489, lng: -0.10972, priceMin: 0, priceMax: 0, duration: 25, moods: ['outdoors', 'cosy', 'curious', 'date'],
    description: 'Behind Chapel Market, a network of tiny planted plots leads to a pond, a lawn and a useful quiet bench.',
    timing: 'Use the Tolpuddle Street entrance through Culpeper Park. Check seasonal gate hours.',
    url: 'https://www.culpeper.org.uk/visit', mapQuery: 'Culpeper Community Garden, Tolpuddle Street entrance, Angel, London'
  },
  {
    id: 'arlington-square-gardens', name: 'Arlington Square Gardens', category: 'culture', kind: 'Outdoors', area: 'Islington',
    lat: 51.53526, lng: -0.09186, priceMin: 0, priceMax: 0, duration: 20, moods: ['outdoors', 'cosy', 'date', 'curious'],
    description: 'A volunteer-tended square on the back streets above the canal, with deep flower borders and benches in the shade.',
    timing: 'Free. Open by day and closed overnight.',
    url: 'https://www.arlingtonassociation.org.uk/about', mapQuery: 'Arlington Square Gardens, Arlington Square, Islington, London N1 7DR'
  },
  {
    id: 'barnsbury-wood', name: 'Barnsbury Wood', category: 'culture', kind: 'Outdoors', area: 'Barnsbury',
    lat: 51.54180, lng: -0.11504, priceMin: 0, priceMax: 0, duration: 20, moods: ['outdoors', 'curious', 'date'],
    description: 'A pocket nature reserve behind the terraced houses. Catch its short opening window for a wander beneath the trees.',
    timing: 'Tuesdays 2–4pm. Additional Saturday afternoons usually run July to September.',
    days: [2], url: 'https://www.islington.gov.uk/physical-activity-parks-and-trees/nature-reserves/barnsbury-wood',
    mapQuery: 'Barnsbury Wood nature reserve, Crescent Street entrance, Barnsbury, London N1 1BW'
  },
  {
    id: 'islington-museum', name: 'Islington Museum', category: 'culture', kind: 'Museum', area: 'Islington',
    lat: 51.52601, lng: -0.10421, priceMin: 0, priceMax: 0, duration: 40, moods: ['culture', 'curious', 'cosy'],
    description: 'Find the borough’s stranger stories under Finsbury Library, from Joe Orton’s altered library books to local political relics.',
    timing: 'Free. The museum closes from 1 to 2pm for lunch.',
    days: [1, 2, 4, 5, 6], url: 'https://www.islington.gov.uk/libraries-arts-and-heritage/heritage/islington-museum/visiting-us',
    mapQuery: 'Islington Museum, under Finsbury Library, 245 St John Street, London EC1V 4NB'
  },
  {
    id: 'victoria-miro-wharf-road', name: 'Victoria Miro', category: 'culture', kind: 'Gallery', area: 'Islington',
    lat: 51.53038, lng: -0.09501, priceMin: 0, priceMax: 0, duration: 50, moods: ['culture', 'curious', 'date'],
    description: 'Two contemporary gallery spaces with a waterside sculpture garden tucked between them.',
    timing: 'Free when exhibitions are on. Check exhibition dates and holiday closures.',
    days: [2, 3, 4, 5, 6], url: 'https://www.victoria-miro.com/visit/', mapQuery: 'Victoria Miro, 16 Wharf Road, London N1 7RW'
  },
  {
    id: 'kings-head-theatre', name: 'King’s Head Theatre', category: 'culture', kind: 'Theatre', area: 'Islington',
    lat: 51.53836, lng: -0.10276, priceMin: 15, priceMax: 45, duration: 95, moods: ['culture', 'date', 'night-out', 'curious'],
    description: 'An intimate theatre with a long queer fringe history, now in a purpose-built room behind its former pub home.',
    timing: 'Check the programme and book a performance. Enter from Islington Square.',
    scheduleOnly: true, url: 'https://www.kingsheadtheatre.com/', mapQuery: 'King’s Head Theatre, 116P Upper Street, Islington Square, London N1 1QP'
  },
  {
    id: 'union-chapel-islington', name: 'Union Chapel', category: 'music', area: 'Highbury',
    lat: 51.54427, lng: -0.10275, priceMin: 0, priceMax: 40, duration: 105, moods: ['culture', 'date', 'night-out', 'curious'],
    description: 'Listen from the pews of a Victorian chapel. The calendar ranges from free talks and organ recitals to full evening gigs.',
    timing: 'Pick a listed event. Some are free and ticket prices vary.',
    scheduleOnly: true, url: 'https://unionchapel.org.uk/venue/whats-on', mapQuery: 'Union Chapel, 19B Compton Terrace, Islington, London N1 2UN'
  },
  {
    id: 'screen-on-the-green', name: 'Screen on the Green', category: 'cinema', area: 'Islington',
    lat: 51.53719, lng: -0.10336, priceMin: 15, priceMax: 26, duration: 125, moods: ['cosy', 'culture', 'date'],
    description: 'A single-screen picture house opposite the green. Go for the lit-up frontage and an old-fashioned cinema date.',
    timing: 'Check the film times and runtime. Estimate covers a standard ticket.',
    url: 'https://www.everymancinema.com/venues-list/x077o-everyman-screen-on-the-green/',
    mapQuery: 'Everyman Screen on the Green, 83 Upper Street, London N1 0NP'
  },
  {
    id: 'camden-passage-antiques', name: 'Camden Passage Antiques Market', category: 'vintage', area: 'Angel',
    lat: 51.53467, lng: -0.10395, priceMin: 0, priceMax: 20, duration: 40, moods: ['curious', 'cosy', 'date'],
    description: 'Rummage for costume jewellery, old prints and a good oddity along the narrow lane behind Upper Street.',
    timing: 'Wednesday and Saturday are the main market days. Browsing is free.',
    days: [3, 6], url: 'https://camdenpassageislington.co.uk/markets/camden-passage-market.html',
    mapQuery: 'Camden Passage Antiques Market, Camden Passage, Angel, Islington, London'
  },
  {
    id: 'bookbar-highbury', name: 'BookBar', category: 'vintage', area: 'Highbury',
    lat: 51.56026, lng: -0.09881, priceMin: 0, priceMax: 16, duration: 30, moods: ['culture', 'cosy', 'date'],
    description: 'Browse staff picks in a bookshop that doubles as a wine bar. The short fiction and novels in translation are worth a look.',
    timing: 'Browsing is free. Evening book events have separate listings.',
    url: 'https://www.bookbaruk.com/', mapQuery: 'BookBar Islington, 166 Blackstock Road, London N5 1HA'
  },
  {
    id: 'flashback-records-islington', name: 'Flashback Records', category: 'vintage', area: 'Islington',
    lat: 51.53772, lng: -0.09962, priceMin: 0, priceMax: 20, duration: 35, moods: ['culture', 'cosy', 'curious'],
    description: 'Head downstairs at the Essex Road branch for used vinyl. The upstairs racks mix new records, CDs and films.',
    timing: 'Browsing is free.',
    url: 'https://flashback.co.uk/pages/flashback-stores', mapQuery: 'Flashback Records Islington, 50 Essex Road, London N1 8LR'
  },
  {
    id: 'after-noah-islington', name: 'After Noah', category: 'vintage', area: 'Islington',
    lat: 51.53891, lng: -0.10274, priceMin: 0, priceMax: 20, duration: 30, moods: ['cosy', 'curious', 'date', 'culture'],
    description: 'Pick through restored furniture, strange little objects and old-school toys. Ask what’s on in the shop’s exhibition space.',
    timing: 'Browsing is free. Furniture costs more than the small-object budget shown.',
    url: 'https://afternoah.com/contact-us/', mapQuery: 'After Noah, 121–122 Upper Street, Islington, London N1 1QP'
  },
  {
    id: 'pophams-islington', name: 'Pophams Islington', category: 'cafe', area: 'Islington',
    lat: 51.53668, lng: -0.09663, priceMin: 5, priceMax: 12, duration: 25, moods: ['foodie', 'cosy', 'date'],
    description: 'Treat yourself to a laminated pastry at the original Pophams. The window seats suit a quick coffee stop.',
    url: 'https://pophamsbakery.com/pages/locations', mapQuery: 'Pophams Bakery Islington, 19 Prebend Street, London N1 8PF'
  },
  {
    id: 'quince-bakery-islington', name: 'Quince Bakery', category: 'cafe', area: 'Islington',
    lat: 51.53753, lng: -0.09159, priceMin: 5, priceMax: 12, duration: 25, moods: ['foodie', 'cosy', 'date'],
    description: 'A neighbourhood bakery with seasonal buns, good bread and the sort of pastry worth taking to a garden bench.',
    timing: 'Wednesday to Sunday. Go early for the widest pastry choice.',
    days: [0, 3, 4, 5, 6], url: 'https://www.quincebakery.co.uk/', mapQuery: 'Quince Bakery, 267 New North Road, Islington, London N1 7AA'
  },
  {
    id: 'highbury-library-wine', name: 'Highbury Library', category: 'pub', area: 'Highbury',
    lat: 51.55397, lng: -0.10493, priceMin: 7, priceMax: 17, duration: 45, moods: ['cosy', 'date', 'foodie'],
    description: 'A small, vinyl-lined natural wine bar and bottle shop near Drayton Park. Ask what they’re pouring by the glass.',
    timing: 'Afternoon and evening opening. Hours change on Arsenal match days.',
    url: 'https://highburylibrary.co.uk/pages/contact-us', mapQuery: 'Highbury Library wine bar, 66A Drayton Park, London N5 1ND'
  },
  {
    id: 'compton-arms-highbury', name: 'The Compton Arms', category: 'pub', area: 'Canonbury',
    lat: 51.54409, lng: -0.10224, priceMin: 6, priceMax: 14, duration: 45, moods: ['cosy', 'date', 'foodie'],
    description: 'A cottage-like pub tucked behind Upper Street. Settle in for a pint or check which kitchen is cooking.',
    timing: 'Estimate is for drinks. Check the kitchen’s separate menu and hours.',
    url: 'https://www.comptonarms.co.uk/', mapQuery: 'The Compton Arms, 4 Compton Avenue, London N1 2XD'
  },
  {
    id: 'drapers-arms-barnsbury', name: 'The Drapers Arms', category: 'pub', area: 'Barnsbury',
    lat: 51.54056, lng: -0.10827, priceMin: 6, priceMax: 15, duration: 45, moods: ['cosy', 'date', 'foodie'],
    description: 'A handsome corner pub on Barnsbury Street, handy for a drink on a terrace-and-garden walk.',
    timing: 'Estimate is for drinks. The seasonal food menu is priced separately.',
    url: 'https://www.thedrapersarms.com/', mapQuery: 'The Drapers Arms, 44 Barnsbury Street, London N1 1ER'
  },
  {
    id: 'central-station-pub', name: 'Central Station', category: 'nightlife', area: 'King’s Cross',
    lat: 51.53342, lng: -0.12046, priceMin: 6, priceMax: 18, duration: 75, moods: ['night-out', 'date', 'curious'],
    description: 'An old-school queer pub behind King’s Cross with free-entry karaoke, cabaret and a Eurovision quiz.',
    timing: 'Check the listings for karaoke, drag and quiz dates.',
    url: 'https://centralstation.co.uk/whats-on/', mapQuery: 'Central Station, 37 Wharfdale Road, London N1 9SD'
  },
  {
    id: 'trullo-highbury', name: 'Trullo', category: 'food', area: 'Highbury',
    lat: 51.54632, lng: -0.10106, priceMin: 30, priceMax: 70, duration: 90, moods: ['foodie', 'date', 'cosy'],
    description: 'Go for the hand-rolled pasta and charcoal grill. This is the original Highbury address from the people behind Padella.',
    timing: 'The menu changes daily. The estimate is for food per person, with wine extra.',
    url: 'https://www.trullorestaurant.com/menu/dinner/', mapQuery: 'Trullo, 300–302 St Paul’s Road, Highbury, London N1 2LH'
  },
  {
    id: 'afghan-kitchen-angel', name: 'Afghan Kitchen', category: 'food', area: 'Angel',
    lat: 51.53583, lng: -0.10232, priceMin: 12, priceMax: 22, duration: 50, moods: ['foodie', 'cosy', 'date'],
    description: 'A tiny room overlooking Islington Green for pumpkin with yoghurt, lamb and spinach, or chicken in a tangy yoghurt sauce.',
    timing: 'It’s a small room and tables may be shared. Check opening hours before going.',
    url: 'https://www.cntraveller.com/gallery/best-afghan-restaurants-in-london',
    mapQuery: 'Afghan Kitchen, 35 Islington Green, London N1 8DU'
  },
  {
    id: 'tofu-vegan-islington', name: 'Tofu Vegan Islington', category: 'food', area: 'Islington',
    lat: 51.53799, lng: -0.10289, priceMin: 16, priceMax: 28, duration: 60, moods: ['foodie', 'date', 'curious'],
    description: 'Share Sichuan-style plant-based dishes, from glossy wontons to aubergine with a deeply savoury kick.',
    timing: 'Estimate is for food. Check the menu and book for busy evenings.',
    url: 'https://www.tofuvegan.com/contact', mapQuery: 'Tofu Vegan Islington, 105 Upper Street, London N1 1QN'
  },
];
