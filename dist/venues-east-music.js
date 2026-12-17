// Costs are per-person planning estimates. Event prices can differ by bill.
export const eastMusicVenues = [
  {
    id: 'venue-mot', name: 'Venue MOT (M.O.T)', category: 'nightlife', kind: 'Underground club', area: 'South Bermondsey',
    lat: 51.4846, lng: -0.0481, priceMin: 10, priceMax: 28, duration: 150, moods: ['night-out', 'date', 'curious'], scheduleOnly: true,
    description: 'An old MOT garage hidden in a business park, with a proper sound system and a programme that makes space for underground bass, hardware sets and local promoters.',
    timing: 'Pick a listed event and check tickets, doors and last entry before travelling.',
    url: 'https://ra.co/clubs/156290', mapQuery: 'Venue MOT Unit 18, Orion Business Centre, Surrey Canal Road, London SE14 5RT'
  },
  {
    id: 'ormside-projects', name: 'Ormside Projects', category: 'music', area: 'South Bermondsey',
    lat: 51.4838, lng: -0.0554, priceMin: 8, priceMax: 25, duration: 110, moods: ['night-out', 'culture', 'date', 'curious'], scheduleOnly: true,
    description: 'An unassuming industrial space for sound art, bass experiments and sets that sit somewhere between a gig and an installation.',
    timing: 'Opens for scheduled events. Confirm the entrance and ticket details on the listing.',
    url: 'https://ra.co/clubs/108196', mapQuery: 'Ormside Projects, Unit 32, Penarth Centre, Ormside Street, London SE15 1TR'
  },
  {
    id: 'eastway-baths', name: 'Eastway Baths', category: 'music', area: 'Hackney Wick',
    lat: 51.5477, lng: -0.0283, priceMin: 6, priceMax: 25, duration: 85, moods: ['night-out', 'culture', 'date', 'curious'],
    description: 'An Art Deco public baths turned events space. Go for the old tiled building and garden, or stay for an experimental set in the hall.',
    timing: 'The café and bar keep regular hours. Check the programme for gigs, screenings and ticket prices.',
    url: 'https://www.eastwaybaths.co.uk/events', mapQuery: 'Eastway Baths, 80 Eastway, London E9 5JH'
  },
  {
    id: 'grow-hackney', name: 'Grow Hackney', category: 'music', area: 'Hackney Wick',
    lat: 51.5442, lng: -0.0236, priceMin: 6, priceMax: 25, duration: 90, moods: ['night-out', 'culture', 'date', 'cosy', 'outdoors'],
    description: 'A canalside terrace and a room for live jazz, DJ sets and local crews. Have one by the water and see what is on inside.',
    timing: 'Check the opening hours and events calendar. Some shows are free and others are ticketed.',
    url: 'https://www.growhackney.co.uk/events', mapQuery: 'Grow Hackney, 98C Wallis Road, Main Yard, London E9 5LN'
  },
  {
    id: 'glove-that-fits', name: 'The Glove That Fits', category: 'nightlife', area: 'Hackney Central',
    lat: 51.5470, lng: -0.0486, priceMin: 10, priceMax: 24, duration: 130, moods: ['night-out', 'date', 'curious'], scheduleOnly: true,
    description: 'A small Morning Lane club for DIY collectives, experimental electronics and dance music that can get properly heavy.',
    timing: 'Check the specific event for doors, tickets and entry rules.',
    url: 'https://ra.co/clubs/147611', mapQuery: 'The Glove That Fits, 179 Morning Lane, London E9 6LH'
  },
  {
    id: 'shacklewell-arms', name: 'The Shacklewell Arms', category: 'music', area: 'Dalston',
    lat: 51.5529, lng: -0.0704, priceMin: 6, priceMax: 20, duration: 85, moods: ['night-out', 'culture', 'date', 'curious'],
    description: 'Start with a pint in the pub, then see a new band in the low-ceilinged back room. The bills run from indie and garage rock to much noisier things.',
    timing: 'Look up the gig room’s programme. Some bills are free or require a separate ticket.',
    url: 'https://www.shacklewellarms.com/', mapQuery: 'The Shacklewell Arms, 71 Shacklewell Lane, London E8 2EB'
  },
  {
    id: 'biddle-bros', name: 'Biddle Bros', category: 'music', area: 'Clapton',
    lat: 51.5537, lng: -0.0533, priceMin: 6, priceMax: 16, duration: 75, moods: ['night-out', 'date', 'curious', 'cosy'],
    description: 'A scruffy, small bar by Clapton Pond with bands, open mics and gigs close enough to see the pedalboards.',
    timing: 'Check the bar’s posts for the latest line-up.',
    url: 'https://www.instagram.com/biddlebros/', mapQuery: 'Biddle Bros, 88 Lower Clapton Road, London E5 0QR'
  },
  {
    id: 'waiting-room-stokey', name: 'The Waiting Room', category: 'nightlife', area: 'Stoke Newington',
    lat: 51.5621, lng: -0.0739, priceMin: 8, priceMax: 23, duration: 120, moods: ['night-out', 'culture', 'date', 'curious'], scheduleOnly: true,
    description: 'Go downstairs at The Three Crowns for an intimate club with left-field electronics, DJ sets and occasional live bills.',
    timing: 'The basement runs on its own event programme. Check the listing before going.',
    url: 'https://www.thewaitingroomn16.com/', mapQuery: 'The Waiting Room, The Three Crowns, 175 Stoke Newington High Street, London N16 0LH'
  },
  {
    id: 'moth-club', name: 'MOTH Club', category: 'music', area: 'Hackney Central',
    lat: 51.5456, lng: -0.0544, priceMin: 10, priceMax: 30, duration: 110, moods: ['night-out', 'culture', 'date', 'curious'], scheduleOnly: true,
    description: 'An old trades hall with a glitter ceiling. A good date for scrappy guitar bands, queer line dancing or Northern soul, depending on the bill.',
    timing: 'Choose a listed show or party and check ticket availability.',
    url: 'https://mothclub.co.uk/', mapQuery: 'MOTH Club, Old Trades Hall, Valette Street, London E9 6NU'
  },
  {
    id: 'george-tavern', name: 'The George Tavern', category: 'music', area: 'Stepney',
    lat: 51.5143, lng: -0.0529, priceMin: 6, priceMax: 22, duration: 90, moods: ['night-out', 'culture', 'date', 'curious'],
    description: 'A battered old Commercial Road boozer with local bands, experimental bills and the sense you’ve stumbled into someone’s excellent night.',
    timing: 'The bar and gigs have separate timings. Check the show listing for tickets.',
    url: 'https://thegeorgetavern.london/', mapQuery: 'The George Tavern, 373 Commercial Road, London E1 0LA'
  },
  {
    id: 'servant-jazz-quarters', name: 'SJQ (Servant Jazz Quarters)', category: 'music', area: 'Dalston',
    lat: 51.5487, lng: -0.0762, priceMin: 7, priceMax: 23, duration: 90, moods: ['night-out', 'culture', 'date', 'cosy'],
    description: 'Small upstairs bar, smaller downstairs room. Good for a drink and a bill that might turn from neo-soul to improvised jazz.',
    timing: 'Check which gigs are ticketed and whether they’re upstairs or downstairs.',
    url: 'https://www.sjqdalston.com/', mapQuery: 'SJQ, 10A Bradbury Street, Dalston, London N16 8JN'
  },
  {
    id: 'equal-parts-hackney', name: 'Equal Parts', category: 'listening', area: 'Hackney Road',
    lat: 51.5313, lng: -0.0686, priceMin: 9, priceMax: 24, duration: 60, moods: ['night-out', 'date', 'cosy'],
    description: 'A little Hackney Road room for good cocktails and music that’s actually being listened to. Sit at the bar and take your time.',
    timing: 'Check opening hours, especially around holidays.',
    url: 'https://www.equalpartslondon.com/home', mapQuery: 'Equal Parts, 245 Hackney Road, London E2 8NA'
  },
  {
    id: 'behind-this-wall', name: 'Behind This Wall', category: 'listening', area: 'Hackney Central',
    lat: 51.5485, lng: -0.0553, priceMin: 9, priceMax: 25, duration: 65, moods: ['night-out', 'date', 'cosy', 'curious'],
    description: 'A low-lit basement with a vintage hi-fi system and cocktails. A good place to linger over one drink and hear a whole side of a record.',
    timing: 'Check the current bar hours and special events.',
    url: 'https://behindthiswall.com/', mapQuery: 'Behind This Wall, Basement, 411 Mare Street, London E8 1HY'
  },
  {
    id: 'cafe-1001', name: 'Café 1001', category: 'listening', area: 'Brick Lane',
    lat: 51.5215, lng: -0.0717, priceMin: 5, priceMax: 17, duration: 65, moods: ['date', 'cosy', 'night-out', 'curious'],
    description: 'An audio bar in the Truman Brewery with a dedicated vinyl programme. Check for bring-your-own-record nights if you want something to talk about.',
    timing: 'Check the programme for listening sessions, DJ nights and cover charges.',
    url: 'https://www.cafe1001.co.uk/', mapQuery: 'Café 1001, 91 Brick Lane, London E1 6QL'
  },
  {
    id: 'new-river-studios', name: 'New River Studios', category: 'music', area: 'Harringay',
    lat: 51.5750, lng: -0.0882, priceMin: 5, priceMax: 20, duration: 100, moods: ['night-out', 'culture', 'date', 'curious'], scheduleOnly: true,
    description: 'A community studio in the warehouse district with post-punk, noise, DIY bills and occasional long afternoons of music.',
    timing: 'Pick a gig from the programme. Check entry times and whether tickets are sold on the door.',
    url: 'https://newriverstudios.com/events/', mapQuery: 'New River Studios, 199 Eade Road, London N4 1DN'
  }
];
