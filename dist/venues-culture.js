export const cultureVenues = [
  {
    id: 'camden-art-centre', name: 'Camden Art Centre', category: 'culture', kind: 'Gallery', area: 'Hampstead',
    lat: 51.5512, lng: -0.1835, priceMin: 0, priceMax: 0, duration: 65, moods: ['culture', 'curious', 'date'], days: [0, 3, 4, 5, 6],
    description: 'See adventurous contemporary art in a former library, then take your time in the garden.',
    url: 'https://camdenartcentre.org/come-visit-us', mapQuery: 'Camden Art Centre, Arkwright Road, London NW3 6DG'
  },
  {
    id: 'camden-arts-projects', name: 'Camden Arts Projects', category: 'culture', kind: 'Gallery', area: 'Kentish Town',
    lat: 51.5468, lng: -0.1528, priceMin: 0, priceMax: 0, duration: 50, moods: ['culture', 'curious'], days: [0, 3, 4, 5, 6],
    description: 'Artists get the run of a former Methodist chapel. Check the programme for installations and screenings.',
    timing: 'Check the programme before heading over. The gallery may close between exhibitions.',
    url: 'https://camdenartsprojects.com/about', mapQuery: 'Camden Arts Projects, 176 Prince of Wales Road, London NW5 3PT'
  },
  {
    id: 'burgh-house', name: 'Burgh House', category: 'culture', kind: 'Historic house', area: 'Hampstead',
    lat: 51.5582, lng: -0.1750, priceMin: 0, priceMax: 0, duration: 55, moods: ['culture', 'cosy', 'date'],
    description: 'Duck into a quiet Queen Anne house for Hampstead stories and small shows hung in domestic rooms.',
    url: 'https://www.burghhouse.org.uk/', mapQuery: 'Burgh House, New End Square, London NW3 1LT'
  },
  {
    id: 'ben-uri', name: 'Ben Uri Gallery and Museum', category: 'culture', kind: 'Museum', area: 'South Hampstead',
    lat: 51.5375, lng: -0.1854, priceMin: 0, priceMax: 0, duration: 45, moods: ['culture', 'cosy', 'curious'], days: [3, 4, 5],
    description: 'A small gallery off Abbey Road with a big story to tell about migration, refuge and British art.',
    timing: 'Check the current exhibition and opening days.',
    url: 'https://benuri.org/whats-on/', mapQuery: 'Ben Uri Gallery and Museum, 108A Boundary Road, London NW8 0RH'
  },
  {
    id: 'catto-gallery', name: 'Catto Gallery', category: 'culture', kind: 'Gallery', area: 'Hampstead',
    lat: 51.5585, lng: -0.1779, priceMin: 0, priceMax: 0, duration: 30, moods: ['culture', 'cosy'],
    description: 'A village gallery for colour, large canvases and sculpture, tucked into the climb up Heath Street.',
    url: 'https://cattogallery.co.uk/contact.html', mapQuery: 'Catto Gallery, 100 Heath Street, London NW3 1DP'
  },
  {
    id: 'zebra-one', name: 'Zebra One Gallery', category: 'culture', kind: 'Gallery', area: 'Hampstead',
    lat: 51.5558, lng: -0.1763, priceMin: 0, priceMax: 0, duration: 30, moods: ['culture', 'curious'],
    description: 'A quick Hampstead High Street stop for contemporary prints and photography with a pop-culture streak.',
    url: 'https://www.zebraonegallery.com/exhibitions', mapQuery: 'Zebra One Gallery, 73a Hampstead High Street, London NW3 1QX'
  },
  {
    id: 'queer-britain', name: 'Queer Britain', category: 'culture', kind: 'Museum', area: 'King’s Cross',
    lat: 51.5355, lng: -0.1252, priceMin: 0, priceMax: 0, duration: 70, moods: ['culture', 'curious', 'date'],
    description: 'Photos, film and personal objects put queer lives at the centre of a museum you can explore in an hour or so.',
    url: 'https://queerbritain.org.uk/visit', mapQuery: 'Queer Britain, 2 Granary Square, London N1C 4BH'
  },
  {
    id: 'crypt-gallery', name: 'The Crypt Gallery', category: 'culture', kind: 'Gallery', area: 'Euston',
    lat: 51.5260, lng: -0.1287, priceMin: 0, priceMax: 15, duration: 50, moods: ['culture', 'curious'], scheduleOnly: true,
    description: 'Follow the programme into vaulted brick rooms under St Pancras New Church, where the architecture often becomes part of the work.',
    timing: 'Opens for programmed exhibitions and events. Check the listing.',
    url: 'https://www.stpancraschurch.org/crypt-art-gallery', mapQuery: 'The Crypt Gallery, St Pancras New Church, Duke’s Road, London NW1 2BA'
  },
  {
    id: 'wellcome-collection', name: 'Wellcome Collection', category: 'culture', kind: 'Museum', area: 'Euston',
    lat: 51.5259, lng: -0.1344, priceMin: 0, priceMax: 0, duration: 80, moods: ['culture', 'cosy', 'curious', 'date'],
    description: 'Follow an exhibition about bodies or medicine with a wander through the upstairs Reading Room.',
    url: 'https://wellcomecollection.org/visit-us', mapQuery: 'Wellcome Collection, 183 Euston Road, London NW1 2BE'
  },
  {
    id: 'peer-hoxton', name: 'Peer', category: 'culture', kind: 'Gallery', area: 'Hoxton',
    lat: 51.5303, lng: -0.0794, priceMin: 0, priceMax: 0, duration: 35, moods: ['culture', 'curious'], days: [3, 4, 5, 6],
    description: 'A small Hoxton Street gallery commissioning work that feels right at home among the shops and market stalls.',
    timing: 'Open on exhibition days. Check the programme.',
    url: 'https://peeruk.org/visit-us/access-information', mapQuery: 'Peer Gallery, 97–99 Hoxton Street, London N1 6QL'
  },
  {
    id: 'the-approach-gallery', name: 'The Approach', category: 'culture', kind: 'Gallery', area: 'Bethnal Green',
    lat: 51.5314, lng: -0.0541, priceMin: 0, priceMax: 0, duration: 35, moods: ['culture', 'curious', 'date'], days: [3, 4, 5, 6],
    description: 'Take the stairs above the pub to find a proper contemporary gallery. The downstairs follow-up takes care of itself.',
    url: 'https://www.theapproach.co.uk/contact/', mapQuery: 'The Approach Gallery, 47 Approach Road, London E2 9LY'
  },
  {
    id: 'auto-italia', name: 'Auto Italia', category: 'culture', kind: 'Gallery', area: 'Bethnal Green',
    lat: 51.5324, lng: -0.0524, priceMin: 0, priceMax: 0, duration: 40, moods: ['culture', 'curious'],
    description: 'An artist-led project space with an experimental edge, a good place to take a chance on a new name.',
    timing: 'Check what’s on before visiting.',
    url: 'https://autoitaliasoutheast.org/about/', mapQuery: 'Auto Italia, 44 Bonner Road, London E2 9JS'
  },
  {
    id: 'chisenhale-gallery', name: 'Chisenhale Gallery', category: 'culture', kind: 'Gallery', area: 'Bow',
    lat: 51.5330, lng: -0.0396, priceMin: 0, priceMax: 0, duration: 45, moods: ['culture', 'curious', 'date'],
    description: 'A canal-side gallery where a single ambitious new commission can take over the whole room.',
    timing: 'Check exhibition dates before visiting.',
    url: 'https://chisenhale.org.uk/', mapQuery: 'Chisenhale Gallery, 64 Chisenhale Road, London E3 5QZ'
  },
  {
    id: 'maureen-paley', name: 'Maureen Paley', category: 'culture', kind: 'Gallery', area: 'Bethnal Green',
    lat: 51.5246, lng: -0.0557, priceMin: 0, priceMax: 0, duration: 35, moods: ['culture', 'curious'], days: [3, 4, 5, 6],
    description: 'Make an East End gallery detour for photography, painting and installations by artists with something to say.',
    timing: 'This pin is for Three Colts Lane. Check which space is hosting the exhibition you want.',
    url: 'https://www.maureenpaley.com/contact', mapQuery: 'Maureen Paley, 60 Three Colts Lane, London E2 6GQ'
  },
  {
    id: 'nunnery-gallery', name: 'Nunnery Gallery', category: 'culture', kind: 'Gallery', area: 'Bow',
    lat: 51.5284, lng: -0.0186, priceMin: 0, priceMax: 0, duration: 45, moods: ['culture', 'curious', 'cosy'], days: [0, 3, 4, 5, 6],
    description: 'Slip through Bow Arts Lane into a former convent for moving image, craft and exhibitions with East End roots.',
    timing: 'Check whether an exhibition is running.',
    url: 'https://bowarts.org/nunnery-gallery/', mapQuery: 'Nunnery Gallery, 181 Bow Road, London E3 2SJ'
  },
  {
    id: 'va-east-storehouse', name: 'V&A East Storehouse', category: 'culture', kind: 'Museum', area: 'Hackney Wick',
    lat: 51.5464, lng: -0.0211, priceMin: 0, priceMax: 0, duration: 85, moods: ['culture', 'curious', 'date'],
    description: 'Walk among the objects in a working museum store. Come for the towering racks and lose time looking at what’s tucked between them.',
    timing: 'Free general entry. Book in advance for a hands-on Order an Object appointment.',
    url: 'https://www.vam.ac.uk/east/storehouse/visit', mapQuery: 'V&A East Storehouse, Parkes Street, London E20 3AX'
  },
  {
    id: 'va-east-museum', name: 'V&A East Museum', category: 'culture', kind: 'Museum', area: 'Stratford',
    lat: 51.5418, lng: -0.0139, priceMin: 0, priceMax: 0, duration: 100, moods: ['culture', 'curious', 'date'],
    description: 'Go straight to Why We Make for design, fashion and artworks that put Leigh Bowery and Althea McNish in the same conversation.',
    timing: 'Free general admission. Ticketed special exhibitions are extra.',
    url: 'https://www.vam.ac.uk/east/museum/visit', mapQuery: 'V&A East Museum, 107 Carpenters Road, London E20 2AR'
  },
  {
    id: 'young-va', name: 'Young V&A', category: 'culture', kind: 'Museum', area: 'Bethnal Green',
    lat: 51.5291, lng: -0.0548, priceMin: 0, priceMax: 0, duration: 70, moods: ['culture', 'curious', 'cosy'],
    description: 'Look at toys, puppets and playful design inside the old Museum of Childhood. The permanent collection makes an easy free stop.',
    url: 'https://www.vam.ac.uk/young/visit', mapQuery: 'Young V&A, Cambridge Heath Road, London E2 9PA'
  },
  {
    id: 'museum-of-the-home', name: 'Museum of the Home', category: 'culture', kind: 'Museum', area: 'Hoxton',
    lat: 51.5317, lng: -0.0768, priceMin: 0, priceMax: 0, duration: 75, moods: ['culture', 'cosy', 'date'], days: [0, 2, 3, 4, 5, 6],
    description: 'Walk through domestic rooms across centuries, from the things we displayed to the things we kept out of sight.',
    url: 'https://museumofthehome.org.uk/plan-your-visit/', mapQuery: 'Museum of the Home, 136 Kingsland Road, London E2 8EA'
  },
  {
    id: 'studio-voltaire', name: 'Studio Voltaire', category: 'culture', kind: 'Gallery', area: 'Clapham',
    lat: 51.4631, lng: -0.1358, priceMin: 0, priceMax: 0, duration: 55, moods: ['culture', 'curious', 'date'], days: [0, 3, 4, 5, 6],
    description: 'Use a trip to Clapham to see a new commission or browse artist-made objects in a converted chapel.',
    timing: 'Check the exhibition calendar and seasonal closures.',
    url: 'https://studiovoltaire.org/visit/', mapQuery: 'Studio Voltaire, 1A Nelsons Row, London SW4 7JR'
  },
  {
    id: 'drawing-room', name: 'Drawing Room', category: 'culture', kind: 'Gallery', area: 'Elephant & Castle',
    lat: 51.4935, lng: -0.0937, priceMin: 0, priceMax: 0, duration: 45, moods: ['culture', 'curious', 'cosy'],
    description: 'See how far artists can stretch the idea of a drawing, then browse books in the dedicated study space.',
    timing: 'Check exhibition and study-space opening times.',
    url: 'https://drawingroom.org.uk/visit-us/', mapQuery: 'Drawing Room, 1–27 Rodney Place, London SE17 1PP'
  },
  {
    id: '198-contemporary', name: '198 Contemporary Arts & Learning', category: 'culture', kind: 'Gallery', area: 'Herne Hill',
    lat: 51.4540, lng: -0.1039, priceMin: 0, priceMax: 0, duration: 40, moods: ['culture', 'curious'], days: [0, 3, 4, 5, 6],
    description: 'A bright gallery on Railton Road with deep roots in Brixton and a programme that makes room for emerging voices.',
    url: 'https://www.198.org.uk/about/contact-visit-us', mapQuery: '198 Contemporary Arts & Learning, 198 Railton Road, London SE24 0JT'
  },
  {
    id: 'white-cube-bermondsey', name: 'White Cube Bermondsey', category: 'culture', kind: 'Gallery', area: 'Bermondsey',
    lat: 51.4998, lng: -0.0817, priceMin: 0, priceMax: 0, duration: 60, moods: ['culture', 'curious', 'date'],
    description: 'Start in the courtyard and head inside for installations with room to breathe in the old warehouse.',
    timing: 'Free entry. Check the exhibition and holiday schedule.',
    url: 'https://www.whitecube.com/locations/white-cube-bermondsey', mapQuery: 'White Cube Bermondsey, 144–152 Bermondsey Street, London SE1 3TQ'
  },
  {
    id: 'newport-street-gallery', name: 'Newport Street Gallery', category: 'culture', kind: 'Gallery', area: 'Vauxhall',
    lat: 51.4930, lng: -0.1173, priceMin: 0, priceMax: 0, duration: 55, moods: ['culture', 'curious', 'date'],
    description: 'An art gallery in old scenery workshops, worth a look for the architecture and its changing exhibitions.',
    timing: 'Check exhibition dates and hours before travelling.',
    url: 'https://www.newportstreetgallery.com/visit/', mapQuery: 'Newport Street Gallery, Newport Street, London SE11 6AJ'
  },
  {
    id: 'the-showroom', name: 'The Showroom', category: 'culture', kind: 'Gallery', area: 'Lisson Grove',
    lat: 51.5241, lng: -0.1736, priceMin: 0, priceMax: 0, duration: 40, moods: ['culture', 'curious'], days: [3, 4, 5, 6],
    description: 'A neighbourhood contemporary space just off Edgware Road, where local collaborations sit alongside new work by international artists.',
    timing: 'Open during exhibitions.',
    url: 'https://theshowroom.org/about/visit', mapQuery: 'The Showroom, 63 Penfold Street, London NW8 8PQ'
  },
  {
    id: 'october-gallery', name: 'October Gallery', category: 'culture', kind: 'Gallery', area: 'Bloomsbury',
    lat: 51.5211, lng: -0.1216, priceMin: 0, priceMax: 0, duration: 40, moods: ['culture', 'cosy', 'curious'],
    description: 'Find contemporary art from artists working across cultures in a small townhouse gallery with a tucked-away courtyard.',
    url: 'https://www.octobergallery.co.uk/', mapQuery: 'October Gallery, 24 Old Gloucester Street, London WC1N 3AL'
  },
  {
    id: 'photographers-gallery', name: 'The Photographers’ Gallery', category: 'culture', kind: 'Gallery', area: 'Soho',
    lat: 51.5147, lng: -0.1387, priceMin: 5, priceMax: 14, duration: 80, moods: ['culture', 'curious', 'date'],
    description: 'Take the lift up and work back down through several floors of photography. Leave time to nose around the bookshop.',
    timing: 'Entry prices vary by time. Check the visit page.',
    url: 'https://thephotographersgallery.org.uk/visit', mapQuery: 'The Photographers’ Gallery, 16–18 Ramillies Street, London W1F 7LW'
  },
  {
    id: 'estorick', name: 'Estorick Collection', category: 'culture', kind: 'Gallery', area: 'Canonbury',
    lat: 51.5439, lng: -0.1010, priceMin: 9.5, priceMax: 9.5, duration: 60, moods: ['culture', 'cosy', 'date'], days: [0, 3, 4, 5, 6],
    description: 'Modern Italian art in a Georgian house on Canonbury Square. Look out for the Futurists before retreating to the café.',
    url: 'https://www.estorickcollection.com/visitor-information', mapQuery: 'Estorick Collection, 39A Canonbury Square, London N1 2AN'
  },
  {
    id: 'william-morris-gallery', name: 'William Morris Gallery', category: 'culture', kind: 'Gallery', area: 'Walthamstow',
    lat: 51.5908, lng: -0.0214, priceMin: 0, priceMax: 0, duration: 75, moods: ['culture', 'cosy', 'date'],
    description: 'See what went into those famous patterns and textiles in Morris’s former family home, beside Lloyd Park.',
    url: 'https://www.wmgallery.org.uk/visit/', mapQuery: 'William Morris Gallery, Forest Road, London E17 4PP'
  },
  {
    id: 'serpentine-south', name: 'Serpentine South', category: 'culture', kind: 'Gallery', area: 'Kensington Gardens',
    lat: 51.5049, lng: -0.1750, priceMin: 0, priceMax: 0, duration: 60, moods: ['culture', 'outdoors', 'date'],
    description: 'Pair a free contemporary show with a walk through Kensington Gardens. It’s a short stroll over the bridge to Serpentine North.',
    timing: 'Check which gallery is showing the work you want to see.',
    url: 'https://www.serpentinegalleries.org/visit/', mapQuery: 'Serpentine South Gallery, Kensington Gardens, London W2 3XA'
  },
  {
    id: 'dulwich-picture-gallery', name: 'Dulwich Picture Gallery', category: 'culture', kind: 'Gallery', area: 'Dulwich',
    lat: 51.4458, lng: -0.0878, priceMin: 10, priceMax: 18, duration: 80, moods: ['culture', 'cosy', 'date'], days: [0, 2, 3, 4, 5, 6],
    description: 'Step inside Soane’s purpose-built gallery for Old Masters under skylights. Finish with the free sculpture garden.',
    timing: 'Collection and exhibition tickets are priced separately. Check the visit page.',
    url: 'https://www.dulwichpicturegallery.org.uk/visit-us/', mapQuery: 'Dulwich Picture Gallery, Gallery Road, London SE21 7AD'
  },
  {
    id: 'hayward-gallery', name: 'Hayward Gallery', category: 'culture', kind: 'Gallery', area: 'South Bank',
    lat: 51.5063, lng: -0.1155, priceMin: 16, priceMax: 23, duration: 85, moods: ['culture', 'curious', 'date'], days: [0, 2, 3, 4, 5, 6],
    description: 'Go for an exhibition large enough to hold its own against the South Bank’s most uncompromising concrete.',
    timing: 'Exhibition prices vary. Check the programme and book if needed.',
    url: 'https://www.southbankcentre.co.uk/venues/hayward-gallery/', mapQuery: 'Hayward Gallery, Belvedere Road, London SE1 8XX'
  },
  {
    id: 'freud-museum', name: 'Freud Museum', category: 'culture', kind: 'Museum', area: 'South Hampstead',
    lat: 51.5486, lng: -0.1776, priceMin: 14.9, priceMax: 16.9, duration: 60, moods: ['culture', 'curious', 'cosy'],
    description: 'See the psychoanalytic couch in Freud’s last home and count the tiny antiquities crowding his desk.',
    url: 'https://www.freud.org.uk/visit/', mapQuery: 'Freud Museum, 20 Maresfield Gardens, London NW3 5SX'
  },
  {
    id: 'two-willow-road', name: '2 Willow Road', category: 'culture', kind: 'Historic house', area: 'Hampstead',
    lat: 51.5572, lng: -0.1692, priceMin: 13, priceMax: 13, duration: 65, moods: ['culture', 'curious'], scheduleOnly: true,
    description: 'Step into Ernő Goldfinger’s own modernist house to see how he made the most of every corner.',
    timing: 'Seasonal. Reopens in March 2027. Check the National Trust for available dates and tickets.',
    url: 'https://www.nationaltrust.org.uk/visit/london/2-willow-road', mapQuery: '2 Willow Road, Hampstead, London NW3 1TH'
  },
  {
    id: 'keats-house', name: 'Keats House', category: 'culture', kind: 'Museum', area: 'Hampstead',
    lat: 51.5556, lng: -0.1680, priceMin: 10.3, priceMax: 10.3, duration: 60, moods: ['culture', 'cosy', 'curious', 'date'],
    description: 'A Regency house and garden for slowing down among the places and objects that shaped some of Keats’s best-known poems.',
    timing: 'Check seasonal opening times before heading over.',
    url: 'https://www.cityoflondon.gov.uk/things-to-do/attractions-museums-entertainment/keats-house/visit-keats-house', mapQuery: 'Keats House, 10 Keats Grove, London NW3 2RR'
  },
  {
    id: 'kensal-green-cemetery', name: 'Kensal Green Cemetery', category: 'culture', kind: 'Cemetery', area: 'Kensal Green',
    lat: 51.5290, lng: -0.2192, priceMin: 0, priceMax: 0, duration: 60, moods: ['outdoors', 'culture', 'curious'],
    description: 'Take a quiet daylight walk through Victorian monuments and Greek Revival buildings in one of London’s oldest garden cemeteries.',
    timing: 'Check gate times. Guided tours and any catacomb access are arranged separately.',
    url: 'https://www.kensalgreencemetery.com/contactnew/', mapQuery: 'Kensal Green Cemetery, Harrow Road, London W10 4RA'
  },
  {
    id: 'hill-garden-pergola', name: 'Hill Garden and Pergola', category: 'culture', kind: 'Outdoors', area: 'Hampstead Heath',
    lat: 51.5651, lng: -0.1832, priceMin: 0, priceMax: 0, duration: 45, moods: ['outdoors', 'curious', 'date'],
    description: 'Find the raised pergola hidden in the West Heath. Stone columns, trailing vines and little views make it worth the detour.',
    timing: 'Closes early in winter. Confirm gate times.',
    url: 'https://www.cityoflondon.gov.uk/things-to-do/green-spaces/hampstead-heath/where-to-go-at-hampstead-heath/hill-garden-and-pergola', mapQuery: 'Hill Garden and Pergola, Inverforth Close, London NW3'
  },
  {
    id: 'st-pancras-old-church', name: 'St Pancras Old Churchyard', category: 'culture', kind: 'Hidden spot', area: 'St Pancras',
    lat: 51.5354, lng: -0.1303, priceMin: 0, priceMax: 0, duration: 35, moods: ['outdoors', 'culture', 'curious'],
    description: 'Look for relocated gravestones and the Soane family tomb, squeezed between a quiet old church and the railway.',
    timing: 'For the outdoor churchyard. Check the church separately for indoor access.',
    url: 'https://stpancrasoldchurch.posp.co.uk/', mapQuery: 'St Pancras Old Church, Pancras Road, London NW1 1UL'
  },
  {
    id: 'st-dunstan-east', name: 'St Dunstan in the East', category: 'culture', kind: 'Hidden spot', area: 'City of London',
    lat: 51.5098, lng: -0.0829, priceMin: 0, priceMax: 0, duration: 30, moods: ['outdoors', 'curious', 'date'],
    description: 'Take five in a garden growing through the ruins of a church, with office towers looming behind the stone arches.',
    timing: 'Check daylight gate times.',
    url: 'https://www.cityoflondon.gov.uk/things-to-do/city-gardens/find-a-garden/st-dunstan-in-the-east-church-garden', mapQuery: 'St Dunstan in the East Church Garden, St Dunstan’s Hill, London EC3R 5DD'
  },
  {
    id: 'london-mithraeum', name: 'London Mithraeum', category: 'culture', kind: 'Hidden spot', area: 'Bank',
    lat: 51.5129, lng: -0.0901, priceMin: 0, priceMax: 0, duration: 45, moods: ['culture', 'curious', 'date'], days: [0, 2, 3, 4, 5, 6],
    description: 'Go below a modern office for the remains of a Roman temple, presented with shadows and sound.',
    timing: 'Free timed tickets. Advance booking is recommended.',
    url: 'https://www.londonmithraeum.com/visit/', mapQuery: 'London Mithraeum Bloomberg SPACE, 12 Walbrook, London EC4N 8AA'
  },
  {
    id: 'roman-amphitheatre', name: 'London’s Roman Amphitheatre', category: 'culture', kind: 'Hidden spot', area: 'City of London',
    lat: 51.5155, lng: -0.0914, priceMin: 0, priceMax: 0, duration: 40, moods: ['culture', 'curious'],
    description: 'Head below Guildhall Art Gallery and stand beside the excavated entrance to London’s Roman arena.',
    timing: 'Enter through Guildhall Art Gallery. Free admission. Booking is encouraged.',
    url: 'https://www.cityoflondon.gov.uk/things-to-do/attractions-museums-entertainment/guildhall-art-gallery/visit-guildhall-art-gallery', mapQuery: 'London’s Roman Amphitheatre, Guildhall Art Gallery, London EC2V 5AE'
  },
  {
    id: 'hunterian', name: 'Hunterian Museum', category: 'culture', kind: 'Museum', area: 'Holborn',
    lat: 51.5141, lng: -0.1162, priceMin: 0, priceMax: 0, duration: 60, moods: ['culture', 'curious'], days: [2, 3, 4, 5, 6],
    description: 'A free, fascinating look at the history of surgery, with specimens and instruments that can make you feel a little squeamish.',
    timing: 'Free admission. Booking is recommended.',
    url: 'https://hunterianmuseum.org/visit', mapQuery: 'Hunterian Museum, 38–43 Lincoln’s Inn Fields, London WC2A 3PE'
  },
  {
    id: 'ragged-school-museum', name: 'Ragged School Museum', category: 'culture', kind: 'Museum', area: 'Mile End',
    lat: 51.5187, lng: -0.0357, priceMin: 5, priceMax: 5, duration: 60, moods: ['culture', 'curious', 'cosy'],
    description: 'Find a former free school in a canalside warehouse, complete with a recreated Victorian classroom.',
    timing: 'Classroom sessions have their own programme. Check admission and opening times.',
    url: 'https://raggedschoolmuseum.org.uk/plan-your-visit/', mapQuery: 'Ragged School Museum, 46–50 Copperfield Road, London E3 4RR'
  },
  {
    id: 'cinema-museum', name: 'The Cinema Museum', category: 'culture', kind: 'Museum', area: 'Kennington',
    lat: 51.4904, lng: -0.1030, priceMin: 15, priceMax: 15, duration: 100, moods: ['culture', 'curious', 'date'], scheduleOnly: true,
    description: 'Book a tour through a trove of old projectors, usherette uniforms and cinema signs in a former workhouse.',
    timing: 'Visits are by pre-booked tour or for a scheduled event.',
    url: 'https://cinemamuseum.org.uk/visit/', mapQuery: 'The Cinema Museum, 2 Dugard Way, London SE11 4TH'
  },
  {
    id: 'leake-street-tunnel', name: 'Leake Street Tunnel', category: 'culture', kind: 'Hidden spot', area: 'Waterloo',
    lat: 51.5024, lng: -0.1154, priceMin: 0, priceMax: 0, duration: 25, moods: ['culture', 'curious', 'outdoors'],
    description: 'Take the public tunnel under Waterloo for wall-to-wall paint. Its pieces change too quickly to see the same show twice.',
    url: 'https://southbank.london/see-and-do/leake-street-arches', mapQuery: 'Leake Street Arches, Leake Street, London SE1 7NN'
  },
  {
    id: 'hackney-city-farm', name: 'Hackney City Farm', category: 'culture', kind: 'Outdoors', area: 'Hackney',
    lat: 51.5317, lng: -0.0665, priceMin: 0, priceMax: 0, duration: 45, moods: ['curious', 'outdoors', 'cosy'],
    description: 'Swap a busy Hackney road for chickens and a cobbled farmyard. It’s a short detour with a complete change of pace.',
    url: 'https://hackneycityfarm.co.uk/visit/', mapQuery: 'Hackney City Farm, 1a Goldsmiths Row, London E2 8QA'
  },
  {
    id: 'dalston-curve-garden', name: 'Dalston Eastern Curve Garden', category: 'culture', kind: 'Outdoors', area: 'Dalston',
    lat: 51.5465, lng: -0.0749, priceMin: 0, priceMax: 0, duration: 45, moods: ['outdoors', 'cosy', 'date', 'curious'],
    description: 'Step off Dalston Lane into a community garden on an old railway curve. Pick a seat under the trees or inside the greenhouse.',
    timing: 'Free entry. Hours vary by season and weather.',
    url: 'https://dalstongarden.org/about-2/visiting-the-garden/', mapQuery: 'Dalston Eastern Curve Garden, 13 Dalston Lane, London E8 3DF'
  },
  {
    id: 'abney-park', name: 'Abney Park Cemetery', category: 'culture', kind: 'Cemetery', area: 'Stoke Newington',
    lat: 51.5625, lng: -0.0757, priceMin: 0, priceMax: 0, duration: 50, moods: ['outdoors', 'culture', 'curious'],
    description: 'Follow the public paths through a wooded cemetery and nature reserve to the Gothic chapel.',
    timing: 'Check gate times. Stay on the paths around graves and wildlife.',
    url: 'https://abneypark.org/visitor-information', mapQuery: 'Abney Park Cemetery, Stoke Newington High Street, London N16 0LH'
  },
  {
    id: 'parkland-walk-spriggon', name: 'Parkland Walk Spriggon', category: 'culture', kind: 'Outdoors', area: 'Crouch Hill',
    lat: 51.5716, lng: -0.1220, priceMin: 0, priceMax: 0, duration: 50, moods: ['outdoors', 'curious', 'date'],
    description: 'Follow the former railway from Crouch Hill and spot the green figure climbing out of an arch along the trail.',
    timing: 'This pin is for the Crouch Hill access. Best in daylight.',
    url: 'https://www.islington.gov.uk/physical-activity-parks-and-trees/nature-reserves/parkland-walk', mapQuery: 'Parkland Walk, Crouch Hill entrance near Ella Road, London N8'
  },
  {
    id: 'london-silver-vaults', name: 'London Silver Vaults', category: 'culture', kind: 'Hidden spot', area: 'Holborn',
    lat: 51.5175, lng: -0.1129, priceMin: 0, priceMax: 0, duration: 40, moods: ['curious', 'culture', 'date'],
    description: 'Go below Chancery Lane to browse basement shops full of candelabra, cutlery and curious pieces of silverware.',
    timing: 'Free to browse. Check individual shop opening times.',
    url: 'https://www.silvervaultslondon.com/faqs', mapQuery: 'The London Silver Vaults, 53–64 Chancery Lane, London WC2A 1QS'
  }
];
