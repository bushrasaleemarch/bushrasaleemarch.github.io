// Project data for the portfolio. Each project is one design story.
// Images live in img/p/. Edit text here and both pages update.
const CATS = [
  { id: 'interiors', name: 'Interiors', line: 'Complete homes, designed room by room.' },
  { id: 'residential', name: 'Residential', line: 'Houses, farmhouses and apartment towers.' },
  { id: 'commercial', name: 'Commercial & healthcare', line: 'Buildings for care, retail and public life.' },
  { id: 'landscape', name: 'Landscape', line: 'Parks and open spaces for families.' }
];

const PROJECTS = [
  {
    slug: 'honeyoak', cat: 'interiors', title: 'The Honey Oak Residence',
    tag: 'Warm contemporary family home',
    summary: 'A three-level family home, from basement to first floor, where honey oak, textured glass and soft linen turn every room into a calm, sunlit retreat.',
    facts: [['Type', 'Private residence'], ['Scope', 'Full interior, three levels'], ['Spaces', 'Drawing, dining, lounges, kitchens, 6 bedrooms, baths'], ['Tools', 'AutoCAD · 3ds Max · V-Ray · Photoshop'], ['Role', 'Interior design, drawings and 3D visualisation']],
    hero: 'kandhar-01',
    story: [
      ['The brief', 'A large family needed a home that could host formal guests on the ground floor and still feel private and relaxed upstairs. Each level had to have its own mood without losing a common thread.', 'kandhar-03'],
      ['The idea', 'Light is the material that ties the house together. Honey-toned oak frames and fluted glass screens let daylight travel between the drawing and dining rooms, while deep cornice coves wash the ceilings in a soft evening glow.', 'kandhar-02'],
      ['Planning', 'Formal rooms sit at the front, the family lounge and kitchen at the heart, and bedrooms on the upper floor. Every room was drawn as a board of plan, elevations and views before modelling, so joinery and lighting were resolved early.', 'kandhar-05'],
      ['Materials', 'Sand-coloured walls, pale marble, linen drapery and olive velvet keep the palette quiet. Brushed brass and a few deep blue accents give each room a point of focus.', 'kandhar-07']
    ],
    palette: [['Linen', '#EDE6DC'], ['Sand', '#D9C7AE'], ['Honey oak', '#B8895A'], ['Olive velvet', '#5A5B45'], ['Stone grey', '#8E8A84'], ['Brushed brass', '#B08D57']],
    materials: ['Honey oak frames', 'Fluted glass screens', 'Calacatta-style marble', 'Linen drapery', 'Olive velvet', 'Brushed brass'],
    words: ['Sunlit', 'Layered', 'Calm', 'Generous'],
    mood: [['mb-kandhar-1', 'Ring pendant and cove light'], ['mb-kandhar-2', 'Marble coffee table'], ['mb-kandhar-3', 'Oak and fluted glass'], ['mb-kandhar-4', 'Linen drapes, brass sconce'], ['mb-kandhar-5', 'Olive velvet armchair']],
    plans: [['kandhar-plan-01', 'Ground floor plan'], ['kandhar-plan-02', 'First floor plan'], ['kandhar-plan-03', 'Drawing room board'], ['kandhar-plan-04', 'Bedroom board'], ['kandhar-plan-05', 'Lounge board']],
    rooms: [['kandhar-01', 'Drawing room'], ['kandhar-02', 'Drawing room, garden side'], ['kandhar-03', 'Dining room'], ['kandhar-04', 'Dining room, glass screen'], ['kandhar-05', 'Family lounge'], ['kandhar-11', 'Upper lounge'], ['kandhar-06', 'Kitchen'], ['kandhar-09', 'Second kitchen'], ['kandhar-07', 'Master bedroom'], ['kandhar-08', 'Classic bedroom'], ['kandhar-10', 'Bathroom']]
  },
  {
    slug: 'arched', cat: 'interiors', title: 'The Arched House',
    tag: 'Soft minimal home with sculpted arches',
    summary: 'A gentle, tactile home built around one shape: the arch. Plaster niches, rounded doors and soft furniture make every room feel calm and hand-made.',
    facts: [['Type', 'Private residence'], ['Scope', 'Full interior'], ['Spaces', 'Drawing, lounges, suites, bedrooms, kitchen, baths'], ['Tools', 'AutoCAD · 3ds Max · V-Ray · Photoshop'], ['Role', 'Interior design, drawings and 3D visualisation']],
    hero: 'arched-01',
    story: [
      ['The brief', 'The family wanted a modern home that felt warm rather than cold, with plenty of display space and rooms that stay bright through the day.', 'arched-02'],
      ['The idea', 'The arch became the signature. It shapes the lime-plaster display wall in the lounge, the doors and the mirrors, softening the rectangular rooms and giving the house a recognisable rhythm.', 'arched-04'],
      ['Planning', 'Each room was set out in plan and top view first, to place furniture and circulation, then developed into elevation boards for the feature walls and joinery.', 'arched-06'],
      ['Materials', 'Textured plaster, blush taupe walls, bouclé, crystal and brass. A single terracotta note in the cushions and objects keeps the neutrals alive.', 'arched-07']
    ],
    palette: [['Ivory plaster', '#EFE8DE'], ['Blush taupe', '#C9AFA0'], ['Champagne silk', '#E3CFA8'], ['White oak', '#C9A57A'], ['Soft grey', '#B9B4AE'], ['Terracotta', '#B7643E']],
    materials: ['Lime plaster niches', 'Crystal and brass chandelier', 'Bouclé upholstery', 'Rope and timber rocker', 'Silk drapery', 'Marble floor inlay'],
    words: ['Soft', 'Sculpted', 'Tactile', 'Bright'],
    mood: [['mb-arched-1', 'Arched plaster niches'], ['mb-arched-2', 'Crystal and brass light'], ['mb-arched-3', 'Bouclé stools'], ['mb-arched-4', 'Rope rocking chair'], ['mb-arched-5', 'Champagne silk drapes']],
    plans: [['arched-plan-01', 'Drawing room top view'], ['arched-plan-02', 'Lounge plan and elevations'], ['arched-plan-03', 'First floor lounge board']],
    rooms: [['arched-01', 'Lounge with arched display wall'], ['arched-02', 'Drawing room'], ['arched-03', 'Drawing room, feature wall'], ['arched-04', 'Family lounge'], ['arched-05', 'Lounge, second view'], ['arched-06', 'Master suite'], ['arched-07', 'Bedroom'], ['arched-08', 'Bedroom, media wall'], ['arched-09', 'Suite bathroom'], ['arched-10', 'Kitchen']]
  },
  {
    slug: 'contrast', cat: 'interiors', title: 'Urban Contrast House',
    tag: 'Graphite, ink and burnt orange',
    summary: 'A bolder home for a young family: deep graphite panelling, ink-wash marble and burnt orange leather, balanced by soft light and warm brass.',
    facts: [['Type', 'Private residence'], ['Scope', 'Full interior, two floors'], ['Spaces', 'Drawing, lounges, 5 bedrooms, kitchen, baths'], ['Tools', 'AutoCAD · 3ds Max · V-Ray · Photoshop'], ['Role', 'Interior design, drawings and 3D visualisation']],
    hero: 'contrast-01',
    story: [
      ['The brief', 'Confident, contemporary rooms with character, where every bedroom has its own personality and the living spaces feel like a boutique hotel.', 'contrast-02'],
      ['The idea', 'Contrast as comfort. Dark walls frame the rooms so that light, art and colour stand out: an ink-wash marble wall above a fire, sculptural lighting and saturated orange seating.', 'contrast-03'],
      ['Planning', 'The ground and first floor plans were furnished first, then each room was drawn as a detail board with elevations of the TV, bed and wardrobe walls.', 'contrast-05'],
      ['Materials', 'Graphite and walnut panels, ink-wash marble, smoked mirror, burnt orange leather and brass. Each bedroom adds one accent: blush, teal or ochre.', 'contrast-06']
    ],
    palette: [['Graphite', '#3E3D3C'], ['Warm grey', '#8C8580'], ['Ivory', '#E9E4DC'], ['Burnt orange', '#C8692F'], ['Smoked brass', '#9B7B4F'], ['Ink blue', '#2F4A63']],
    materials: ['Ink-wash marble', 'Fluted walnut panels', 'Burnt orange leather', 'Brass nesting tables', 'Globe floor lamp', 'Smoked mirror'],
    words: ['Bold', 'Moody', 'Sculptural', 'Warm'],
    mood: [['mb-contrast-1', 'Ink-wash marble wall'], ['mb-contrast-2', 'Burnt orange leather'], ['mb-contrast-3', 'Brass nesting tables'], ['mb-contrast-4', 'Fluted walnut panels'], ['mb-contrast-5', 'Globe floor lamp']],
    plans: [['contrast-plan-01', 'Ground floor plan'], ['contrast-plan-02', 'First floor plan'], ['contrast-plan-03', 'Drawing room board'], ['contrast-plan-04', 'Lounge board']],
    rooms: [['contrast-01', 'Drawing room'], ['contrast-02', 'Drawing room, second view'], ['contrast-03', 'Family lounge'], ['contrast-04', 'Master bedroom'], ['contrast-05', 'Bedroom with brass screen'], ['contrast-06', 'Teal bedroom'], ['contrast-07', 'Guest bedroom'], ['contrast-08', 'Bathroom'], ['contrast-09', 'Kitchen']]
  },
  {
    slug: 'double', cat: 'interiors', title: 'Double-Height Family Home',
    tag: 'Classic panelling under a soaring lounge',
    summary: 'A home organised around a double-height lounge, with gold-lined panelling, a cascading crystal chandelier and a gallery that looks down on family life.',
    facts: [['Type', 'Private residence'], ['Scope', 'Full interior, two floors'], ['Spaces', 'Drawing, double-height lounge, bedrooms, kitchen, baths'], ['Tools', 'AutoCAD · 3ds Max · V-Ray · Photoshop'], ['Role', 'Interior design, drawings and 3D visualisation']],
    hero: 'double-02',
    story: [
      ['The brief', 'The family wanted the elegance of classic interiors without heaviness, and a lounge that would feel like the true centre of the house.', 'double-01'],
      ['The idea', 'Height becomes the luxury. A double-height lounge with a cascading crystal chandelier connects both floors, while slim gold beading on ivory panels gives a light, refined classicism.', 'double-03'],
      ['Planning', 'Plans for both floors place the lounge and stair at the core. Room boards set out the panelling grid, ceiling design and furniture so proportions hold from every angle.', 'double-04'],
      ['Materials', 'Ivory panels with gold beading, crystal, exotic wood veneer, navy and ochre fabrics and a calm teal accent carried into the bedrooms.', 'double-05']
    ],
    palette: [['Ivory panel', '#F2ECE2'], ['Champagne', '#E8DCC6'], ['Gold leaf', '#C2A061'], ['Navy', '#1F2F5C'], ['Teal', '#2F6F73'], ['Exotic walnut', '#6B4E37']],
    materials: ['Cascading crystal chandelier', 'Brass and glass pendant', 'Gold-beaded panelling', 'Statement art', 'Navy and ochre fabrics', 'Exotic wood credenza'],
    words: ['Elegant', 'Airy', 'Refined', 'Welcoming'],
    mood: [['mb-double-1', 'Cascading crystal'], ['mb-double-2', 'Brass and glass pendant'], ['mb-double-3', 'Seascape art'], ['mb-double-4', 'Navy and ochre on ivory'], ['mb-double-5', 'Exotic wood credenza']],
    plans: [['double-plan-01', 'Ground floor plan'], ['double-plan-02', 'First floor plan'], ['double-plan-03', 'Drawing room board'], ['double-plan-04', 'Lounge board']],
    rooms: [['double-02', 'Double-height lounge'], ['double-03', 'Lounge seating'], ['double-04', 'Gallery and stair'], ['double-01', 'Drawing room'], ['double-05', 'Classic master bedroom'], ['double-06', 'Bedroom'], ['double-07', 'Guest bedroom'], ['double-08', 'Kitchen'], ['double-09', 'Bathroom']]
  },
  {
    slug: 'blush', cat: 'interiors', title: 'Blush & Brass Residence',
    tag: 'Soft blush, champagne and brass',
    summary: 'An open lounge, dining room and kitchen with a calm master bedroom, wrapped in blush and ivory and tied together with fine brass screens.',
    facts: [['Type', 'Private residence'], ['Scope', 'Interior design and 3D visualisation'], ['Spaces', 'Lounge, dining, open kitchen, master bedroom'], ['Tools', 'AutoCAD · 3ds Max · V-Ray · Photoshop'], ['Role', 'Interior design and 3D visualisation']],
    hero: 'blush-01',
    story: [
      ['The brief', 'The family wanted one open space for sitting, dining and cooking, and a bedroom that felt soft and restful, with a quiet touch of luxury in every room.', 'blush-04'],
      ['The idea', 'Brass screens do the work of walls. A wave-form screen separates dining from the lounge and a lattice screen frames the TV wall, so the space stays open while each zone reads clearly.', 'blush-03'],
      ['Planning', 'The lounge faces the TV wall, the round dining table sits beside a lit glass display cabinet, and the kitchen opens onto a breakfast bar, so whoever is cooking is never cut off from the family.', 'blush-05'],
      ['Materials', 'Ivory panel mouldings, pale marble floors and champagne upholstery keep the base light. In the bedroom, blush walls, brass arch frames and a crystal chandelier add warmth and sparkle.', 'blush-06']
    ],
    palette: [['Ivory', '#F1EBE3'], ['Blush', '#E6CFC4'], ['Champagne', '#D9C3A5'], ['Brushed brass', '#B8925A'], ['Sage velvet', '#8C9283'], ['Terracotta', '#C8794E']],
    materials: ['Brass wave and lattice screens', 'Ivory wall mouldings', 'Pale marble floors', 'Crystal chandelier', 'Bouclé and velvet upholstery', 'Glass display cabinet'],
    words: ['Soft', 'Luminous', 'Elegant', 'Open'],
    mood: [['mb-blush-1', 'Crystal and brass chandelier'], ['mb-blush-2', 'Brass arch frames'], ['mb-blush-3', 'Wave-form brass screen'], ['mb-blush-4', 'Sculpted brass bar stools'], ['mb-blush-5', 'Brass lattice screen']],
    plans: [],
    rooms: [['blush-01', 'Master bedroom'], ['blush-02', 'Lounge and TV wall'], ['blush-03', 'Dining area and display wall'], ['blush-04', 'Lounge and open kitchen'], ['blush-05', 'Kitchen and breakfast bar'], ['blush-06', 'Master bedroom, sitting corner'], ['blush-07', 'Master bedroom, TV wall']]
  },
  {
    slug: 'golden', cat: 'interiors', title: 'The Golden Hour House',
    tag: 'Three levels of marble, walnut and warm light',
    summary: 'A complete family home over three levels, where glowing coves, book-matched marble and fluted walnut make every room feel like late-afternoon sun.',
    facts: [['Type', 'Private residence'], ['Scope', 'Complete interior, three levels'], ['Spaces', 'Home theatre, hall, drawing and dining, 2 lounges, bedrooms on two floors, 2 kitchens, 7 baths'], ['Tools', 'AutoCAD · 3ds Max · V-Ray · Photoshop'], ['Role', 'Interior design, drawings and 3D visualisation']],
    hero: 'golden-01',
    story: [
      ['The brief', 'One house with room for everyone: formal rooms for guests, a private bedroom for each member of the family, and a basement set aside just for entertaining.', 'golden-34'],
      ['The idea', 'Warm light is the common thread. Every ceiling has a glowing cove and every wall a lit niche or LED line, so marble and walnut glow like the golden hour, from the drawing room to the theatre.', 'golden-14'],
      ['Planning', 'Each level has its own role. The basement holds a home theatre, a hall with a bar counter and a drawing and dining room. The ground floor has the formal drawing room, a lounge, three bedrooms and the main kitchen. The first floor belongs to the family, with the master bedroom, more bedrooms, a second lounge and a kitchen.', 'golden-16'],
      ['Materials', 'Book-matched marble, fluted walnut and soft cream panelling form the base throughout. Each bedroom then takes its own accent: sage with a botanical print, blush pink, or deep teal with rust velvet.', 'golden-07']
    ],
    palette: [['Cream', '#EFE6D8'], ['Calacatta marble', '#E3DCD2'], ['Walnut', '#7A5234'], ['Warm gold', '#C9A063'], ['Rust velvet', '#B4532F'], ['Sage', '#9AA58B']],
    materials: ['Book-matched marble', 'Fluted walnut panels', 'Cove and LED lighting', 'Brass and gold fittings', 'Velvet upholstery', 'Botanical wallpaper'],
    words: ['Warm', 'Glowing', 'Layered', 'Generous'],
    mood: [['mb-golden-1', 'Marble wall and fluted walnut'], ['mb-golden-2', 'Crystal and gold chandelier'], ['mb-golden-3', 'Botanical wallpaper panel'], ['mb-golden-4', 'Backlit mirror, chevron marble'], ['mb-golden-5', 'Theatre wall lighting']],
    plans: [],
    rooms: [
      ['golden-34', 'Basement · Drawing and dining, 25′6″ × 15′'], ['golden-35', 'Basement · Drawing and dining, display wall'], ['golden-30', 'Basement · Home theatre, 16′ × 13′'], ['golden-32', 'Basement · Hall with bar counter, 22′ × 13′'],
      ['golden-01', 'Ground floor · Drawing room, 20′ × 15′'], ['golden-02', 'Ground floor · Drawing room seating'], ['golden-03', 'Ground floor · Bedroom in sage and botanical print'], ['golden-05', 'Ground floor · Bedroom in blush pink'], ['golden-07', 'Ground floor · Bedroom in teal and rust'], ['golden-09', 'Ground floor · Kitchen'], ['golden-13', 'Ground floor · Lounge, 22′ × 13′'], ['golden-10', 'Ground floor · Bath with backlit mirror'],
      ['golden-15', 'First floor · Master bedroom, 18′ × 13′'], ['golden-17', 'First floor · Bedroom, 16′ × 13′'], ['golden-19', 'First floor · Bedroom, 14′ × 16′'], ['golden-21', 'First floor · Bedroom with dressing table'], ['golden-23', 'First floor · Kitchen'], ['golden-27', 'First floor · Lounge, 22′ × 13′'], ['golden-24', 'First floor · Bath in marble and brass'], ['golden-26', 'First floor · Bath with hexagon tiles']
    ]
  },
  {
    slug: 'linear', cat: 'residential', title: 'The Linear House', board: true,
    tag: 'Four-bedroom bungalow along one long spine',
    summary: 'A family bungalow on a long, tapering plot, where every room opens off a single passage that runs from the garden lawn to the bedroom wing.',
    facts: [['Type', 'Private bungalow'], ['Scope', 'Ground floor planning and 3D cutaway views'], ['Spaces', 'Living, dining, lounge, kitchen, 4 bedrooms with baths, lawn, 2-car parking'], ['Tools', 'AutoCAD · 3ds Max · V-Ray · Photoshop'], ['Role', 'Space planning, furniture layout and 3D visualisation']],
    hero: 'linear-01',
    story: [
      ['The brief', 'A long plot that narrows towards the back, with open streets along both sides, had to hold a complete family home: formal rooms for guests, a large lounge and four bedrooms, each with its own bath.', 'linear-plan-01'],
      ['The idea', 'One spine organises everything. A 9-foot passage from the foyer narrows to 5 feet deeper in, and every room opens off it, so the house moves from public at the front to private at the back.', 'linear-02'],
      ['Planning', 'Two-car parking, the foyer, kitchen and powder room sit at the front. The living and dining rooms open onto a 30-foot lawn, the 28-foot lounge sits at the centre beside the stair, and four bedrooms share a quiet sitting area at the far end.', 'linear-03'],
      ['Visual language', 'Every room is furnished in the cutaway views, so sizes, circulation and furniture could be checked together before building: warm timber, soft grey stone floors and touches of navy and teal.', 'mb-linear-3']
    ],
    palette: [['Lawn green', '#6E9A45'], ['Warm timber', '#8A5A3B'], ['Stone grey', '#B9B6B0'], ['Ivory', '#EFEBE4'], ['Navy', '#2E3B5B'], ['Teal', '#5E9AA6']],
    materials: ['Timber wall cladding', 'Grey stone floor tiles', 'Patterned lounge rug', 'Navy and ivory linens', 'Garden lawn and planting', 'Stone paving'],
    words: ['Linear', 'Ordered', 'Family', 'Green'],
    mood: [['mb-linear-1', 'Garden lawn'], ['mb-linear-5', 'Living room'], ['mb-linear-2', 'Ten-seat dining'], ['mb-linear-3', 'Lounge with patterned rug'], ['mb-linear-4', 'Bedroom in navy and ivory']],
    plans: [['linear-plan-01', 'Ground floor plan, furnished']],
    rooms: [['linear-01', 'Cutaway, garden and parking'], ['linear-02', 'Cutaway, long elevation'], ['linear-03', 'Cutaway, bedroom wing']]
  },
  {
    slug: 'octagon', cat: 'residential', title: 'The Octagon Retreat', board: true,
    tag: 'Courtyard farmhouse on a 100 × 220 ft estate',
    summary: 'A farmhouse planned like a pavilion: an octagonal drawing room and open courtyard at the heart, four angled wings around it, and gardens on every side.',
    facts: [['Type', 'Farmhouse'], ['Site', '100 × 220 ft'], ['Scope', 'Master plan, floor plans and 3D cutaway views'], ['Spaces', 'Drawing room, courtyard, dining, kitchens, 6 bedrooms, office, terrace, gazebo, landhi, staff wing'], ['Role', 'Planning, landscape layout and 3D visualisation']],
    hero: 'octagon-01',
    story: [
      ['The brief', 'A farmhouse for large family gatherings: a dining room for big meals, bedroom suites, an office, staff quarters and generous gardens, all on one estate.', 'octagon-plan-01'],
      ['The idea', 'The plan is a star. An octagonal drawing room sits at the centre and slides open onto a courtyard with a water fountain. Four wings turn outwards at 45 degrees, so every room gets daylight and a garden view.', 'octagon-02'],
      ['Planning', 'You arrive under a 24-foot car porch and enter beside the courtyard. A 7-foot passage rings the drawing room and leads to the dining room, family kitchen, office and a bedroom suite. Upstairs, five more bedrooms surround a 32-foot terrace that looks down into the courtyard.', 'octagon-plan-02'],
      ['Landscape', 'A 19-foot driveway passes lawns, water fountains and an open sitting area on its way to covered parking for four cars. Behind the house sit a timber deck, a gazebo, a landhi for outdoor gatherings and the staff wing.', 'octagon-01']
    ],
    palette: [['Lawn', '#6F9C47'], ['Sandstone', '#D9C7A8'], ['Oak floor', '#A7835F'], ['Stone white', '#EEEAE3'], ['Fountain blue', '#3E8FB0'], ['Charcoal', '#3A3A38']],
    materials: ['Oak flooring', 'Marble and stone tiles', 'Timber deck', 'Lawns and planting', 'Water fountains', 'Stone paving'],
    words: ['Centred', 'Open', 'Gracious', 'Green'],
    mood: [['mb-octagon-1', 'Courtyard with water fountain'], ['mb-octagon-2', 'Octagonal drawing room'], ['mb-octagon-3', 'Long dining room'], ['mb-octagon-4', 'Bedroom and sitting room'], ['mb-octagon-5', 'Front lawn and sitting area']],
    plans: [['octagon-plan-01', 'Site master plan'], ['octagon-plan-02', 'Ground floor plan'], ['octagon-plan-03', 'First floor plan']],
    rooms: [['octagon-01', 'Master plan, 3D view'], ['octagon-02', 'Ground floor, 3D cutaway'], ['octagon-03', 'First floor, 3D cutaway']]
  },
  {
    slug: 'heights', cat: 'residential', board: true, title: 'Walnut Heights',
    tag: 'High-rise apartments, 1 to 4 bedrooms',
    summary: 'A residential tower over a commercial podium. Every apartment type was planned, furnished and shown as a 3D cutaway, so buyers can understand each home at a glance.',
    facts: [['Type', 'Residential tower'], ['Scope', 'Block plans and apartment visualisation'], ['Units', '1, 2, 3 and 4 BHK, from 578 to 2,396 sq ft'], ['Tools', 'AutoCAD · 3ds Max · Photoshop'], ['Role', 'Presentation drawings and 3D cutaways']],
    hero: 'tawakal-01',
    story: [
      ['The brief', 'The developer needed clear, attractive sales material for a full range of apartments, from compact one-bedroom units to large four-bedroom homes.', 'tawakal-02'],
      ['The idea', 'Show homes, not floor plates. Each unit is furnished and lit as a cutaway, with room sizes labelled, so a buyer reads the layout and imagines living in it at the same time.', 'tawakal-03'],
      ['Planning', 'Block plans set out the floors, from basement parking and halls to typical residential levels. Unit plans balance bedrooms, terraces, servant quarters and service balconies.', 'tawakal-07'],
      ['Visual language', 'One consistent palette of walnut doors, pale stone floors, steel blue fabrics and mustard accents, so the whole set reads as one project.', 'tawakal-04']
    ],
    palette: [['Pale stone', '#E7E4DE'], ['Walnut', '#6C4A32'], ['Steel blue', '#5E7E9B'], ['Mustard', '#D6A73C'], ['Graphite', '#3F3F3F'], ['Warm grey', '#9A9A9A']],
    materials: ['Diagonal walnut doors', 'Pale stone floors', 'Metal lattice screens', 'Oak wardrobes', 'Steel blue textiles', 'Mustard accents'],
    words: ['Clear', 'Livable', 'Consistent', 'Saleable'],
    mood: [['mb-tawakal-1', '4 bedroom living area'], ['mb-tawakal-2', 'Bedroom wing'], ['mb-tawakal-3', 'Lattice screens and lounge'], ['mb-tawakal-4', 'Master suite'], ['mb-tawakal-5', '1 bedroom studio']],
    plans: [['tawakal-07', 'Typical floor block plan'], ['tawakal-08', 'Ground floor block plan'], ['tawakal-02', '4 BHK furnished plan']],
    rooms: [['tawakal-01', '4 BHK, 2,047 sq ft'], ['tawakal-03', '4 BHK, 2,177 sq ft'], ['tawakal-04', '3 BHK, 1,638 sq ft'], ['tawakal-05', '2 BHK, 1,040 sq ft'], ['tawakal-06', '1 BHK, 578 sq ft']]
  },
  {
    slug: 'jewel', cat: 'residential', board: true, title: 'The Jewel Collection',
    tag: 'Mixed-use tower with four apartment collections',
    summary: 'A mixed-use tower with retail floors below and four apartment collections above: Silver, Gold, Diamond and Platinum.',
    facts: [['Type', 'Mixed-use tower'], ['Scope', 'Block plans, floor plans and apartment visualisation'], ['Units', 'Silver 655, Gold 1,060, Diamond 1,450, Platinum 1,950 to 2,150 sq ft'], ['Tools', 'AutoCAD · 3ds Max · Photoshop'], ['Role', 'Presentation drawings and 3D cutaways']],
    hero: 'icon-01',
    story: [
      ['The brief', 'Present a large mixed-use scheme, with shops, parking and several apartment types, in a way that feels as premium as the building itself.', 'icon-07'],
      ['The idea', 'A collection, like a jewellery range. Each apartment type has its own name and its own cutaway, presented on a soft, warm board so the whole range reads as one family.', 'icon-02'],
      ['Planning', 'Colour-coded block plans explain every floor, from the basement and commercial levels to the residential floors, while detailed plans show shop units, corridors and cores.', 'icon-09'],
      ['Visual language', 'Chinoiserie wallpaper, walnut doors, oak joinery, teal and mustard seating: a warm, upmarket palette that sells the lifestyle as well as the square footage.', 'icon-03']
    ],
    palette: [['Desert sand', '#E8DCCB'], ['Jewel gold', '#C9A45C'], ['Walnut', '#5B3D2B'], ['Oak', '#D69A4A'], ['Teal velvet', '#4E8C95'], ['Charcoal', '#3B3B3B']],
    materials: ['Chinoiserie wallpaper', 'Diagonal walnut doors', 'Oak and glass wardrobes', 'Metal lattice screens', 'Mustard lounge chairs', 'Patterned rugs'],
    words: ['Premium', 'Collected', 'Warm', 'Legible'],
    mood: [['mb-icon-1', 'Chinoiserie bedroom'], ['mb-icon-2', 'Drawing room drapery'], ['mb-icon-3', 'Mustard seating, patterned rug'], ['mb-icon-4', 'Oak wardrobe'], ['mb-icon-5', 'Lattice screen']],
    plans: [['icon-07', 'Ground floor block plan'], ['icon-08', '5th and 6th floor block plan'], ['icon-09', 'Ground floor commercial plan'], ['icon-10', '3rd floor plan'], ['icon-06', 'Diamond apartment plan']],
    rooms: [['icon-04', 'Silver, 655 sq ft'], ['icon-03', 'Gold, 1,060 sq ft'], ['icon-02', 'Diamond, 1,450 sq ft'], ['icon-01', 'Platinum, 1,950 sq ft'], ['icon-05', 'Platinum, 2,050 sq ft']]
  },
  {
    slug: 'lantern', cat: 'commercial', title: 'The Lantern Medical Centre',
    tag: 'Medical centre with a retail podium',
    summary: 'A multi-storey medical centre that welcomes patients like a hotel: a glowing bronze-finned facade, a retail arcade at street level and calm consultation chambers above.',
    facts: [['Type', 'Healthcare and commercial'], ['Scope', 'Block plans, floor plans, chambers and exterior visualisation'], ['Floors', 'Basement, ground, loft and four upper floors'], ['Tools', 'AutoCAD · 3ds Max · V-Ray · Photoshop'], ['Role', 'Planning drawings and 3D visualisation']],
    hero: 'palladium-01',
    story: [
      ['The brief', 'A hospital and specialist clinic building with pharmacy, café and shops at street level, emergency access, parking below and many doctors’ chambers.', 'palladium-09'],
      ['The idea', 'Healthcare that feels reassuring. Warm timber fins and bronze-lit glazing give the facade a premium, welcoming presence by night, rather than a clinical one.', 'palladium-01'],
      ['Planning', 'Horizontal block plans organise each floor into chambers, wards, OPD and services around clear corridors and cores, with basement parking and a separate emergency entrance.', 'palladium-10'],
      ['Chambers', 'Each chamber type, from 282 to 477 sq ft, was designed and shown in 3D, with consultation desk, examination couch and waiting area in a calm palette with one accent wall.', 'palladium-07']
    ],
    palette: [['Night charcoal', '#2A2C2F'], ['Bronze fin', '#A0703F'], ['Warm stone', '#BDB3A6'], ['Clinical white', '#F1F1EF'], ['Calm teal', '#3E8C93'], ['Butter leather', '#E9D27A']],
    materials: ['Bronze-lit vertical fins', 'Stone cladding', 'Timber louvres', 'Glazed retail arcade', 'Porcelain floor tiles', 'Accent feature walls'],
    words: ['Reassuring', 'Welcoming', 'Ordered', 'Premium'],
    mood: [['mb-palladium-1', 'Bronze fins and glazing'], ['mb-palladium-2', 'Stone and glazing'], ['mb-palladium-3', 'Retail arcade'], ['mb-palladium-4', 'Timber louvres'], ['mb-palladium-5', 'Consultation chamber']],
    plans: [['palladium-11', 'Ground floor block plan'], ['palladium-09', 'Ground floor plan'], ['palladium-10', 'First floor plan']],
    rooms: [['palladium-02', 'Chamber, 416 sq ft'], ['palladium-03', 'Chamber 416, top view'], ['palladium-04', 'Chamber, 282 sq ft'], ['palladium-05', 'Chamber, 351 sq ft'], ['palladium-06', 'Chamber, 312 sq ft'], ['palladium-07', 'Chamber, 477 sq ft'], ['palladium-08', 'Chamber 477, top view']]
  },
  {
    slug: 'park', cat: 'landscape', board: true, title: 'Family Park',
    tag: 'Pools, play and promenades',
    summary: 'A family park planned as a day out: pools, play zones and shaded seating, organised around clear paths and a central lawn.',
    facts: [['Type', 'Public landscape'], ['Scope', 'Master plan, concept and 3D views'], ['Spaces', 'Pools, play areas, lawns, seating, parking'], ['Tools', 'AutoCAD · 3ds Max · Photoshop'], ['Role', 'Master planning and presentation']],
    hero: 'park-family-3d', dir: 'img/',
    story: [
      ['The brief', 'A safe, lively park where families can spend a whole day, with something for every age: pools, a small zoo, fun-land rides and shaded places to rest.', 'park-family-masterplan'],
      ['The idea', 'A sequence of rooms in the open air. Each attraction has its own zone, linked by a loop path, and every zone is shown beside a reference photo so the client can picture it before anything is built.', 'park-masterplan-3d'],
      ['Planning', 'Two alternative layouts were drawn for the zoo, fun land and pools. Each has a numbered legend: three types of swimming pool, reception and ticketing, a main gate, café and mart, zoo enclosures, covered footpaths, a fun-land stand, a guard room and green parking.', 'park-funland-concept'],
      ['Landscape', 'Lawns, shade trees, fountains, sculpture and kiosks keep the park comfortable through the heat of the day, as in the promenade park scheme along the main road.', 'park-promenade']
    ],
    palette: [['Lawn', '#7FA05A'], ['Shade tree', '#3F5E3A'], ['Pool blue', '#4FA3C7'], ['Sandstone path', '#D8C3A0'], ['Play coral', '#E2725B'], ['Kiosk white', '#F2F0EA']],
    materials: ['Lawns and shade trees', 'Swimming and splash pools', 'Fun-land rides and play', 'Sandstone paving', 'Fountains and sculpture', 'Kiosks and canopies'],
    words: ['Playful', 'Shaded', 'Safe', 'Connected'],
    mood: [['park-family-3d', 'Aerial view'], ['park-masterplan-3d', 'Zones and references'], ['park-promenade', 'Promenade and fountains'], ['park-proposal-02', 'Zoo, fun land and pools'], ['park-playground', 'Play and lawn']],
    plans: [['park-family-masterplan', 'Family park master plan with legend'], ['park-funland-concept', 'Proposal 01: zoo, fun land and pools'], ['park-proposal-02', 'Proposal 02: zoo, fun land and pools'], ['township-scheme', 'Township scheme']],
    rooms: [['park-family-3d', 'Family park, aerial view'], ['park-masterplan-3d', 'Master plan in 3D with reference images'], ['park-promenade', 'Promenade park along the main road'], ['park-playground', 'Playground park']]
  }
];

// Board-style images (plans and cutaways on white) are shown whole, not cropped.
function isBoardImg(n) { return /plan|icon-|tawakal-|linear-|octagon-|palladium-(09|1)|park-|township/.test(n) && !n.startsWith('mb-'); }

// Image path helper: project images live in img/p/, older ones in img/.
function imgPath(p, name) {
  return (p.dir && !name.startsWith('mb-') && !/^(kandhar|arched|contrast|double|tawakal|icon|palladium|blush|linear|octagon|golden)-/.test(name) ? p.dir : 'img/p/') + name + '.jpg';
}
