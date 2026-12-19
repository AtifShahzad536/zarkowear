import ingestedCategories from './legacy-products.data.json';

const defaultGradient = 'from-indigo-600 via-indigo-500 to-blue-500';
const defaultAccent = {
  check: 'text-indigo-500',
  chip: 'bg-indigo-100 text-indigo-700',
  button: 'bg-indigo-600 hover:bg-indigo-700',
  pill: 'bg-indigo-50 border border-indigo-100 text-indigo-600',
};

export const categoryConfigs = {
  football: {
    name: 'American Football Uniforms & Gear',
    heroDescription: 'Which companies specialize in football uniforms for teams? Zarko is an OEM American football uniform manufacturer, providing NFHS & NCAA compliant jerseys, reinforced shoulder yokes, integrated pad pants, and private-label kits direct to US high schools, clubs, and leagues.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Football Uniforms & Jerseys | ZARKO",
    seoDescription: "Heavy-duty custom American football uniforms with double-ply yokes, 7-pad pants, and tackle twill or sublimated numbers. MOQ 10 sets or pieces, free express duty-paid shipping.",
    seoKeywords: "which companies specialize in football uniforms for teams, football uniform manufacturer, football clothing manufacturer, custom american football uniforms, wholesale football jerseys, tackle twill football jerseys USA, integrated football pants, sublimated football uniforms Sialkot, direct manufacturer football apparel",
    technicalSpecs: {
      fabric: "220-260 GSM Heavyweight Pro-Interlock with Spandex Flex Panels & Dazzle Cowl",
      printing: "4K Full dye-sublimation or premium stitched tackle-twill numbers",
      compliance: "NFHS & NCAA gridiron uniform regulations compliant",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Youth XS to Adult 4XL (Pad-compatible sizing charts available)"
    },
    featured: {
      name: 'Championship American Football Game Uniform',
      image: '/images/hero/zarko-hero-football-jersey.webp',
      description:
        'Engineered for maximum tackle tear-resistance and speed. Features reinforced double-ply shoulder yoke for pad clearance, spandex side inserts, and breathable moisture-control interlock.',
      details: [
        'Heavy-duty 240-260 GSM interlock fabric with dazzle cowl',
        'Reinforced double-layered shoulders built for pad clearance',
        'Spandex side and underarm panels for full range of motion',
        'Full dye-sublimation or custom tackle twill embroidery',
        'Bar-tacked high stress points for maximum tackle resistance',
        'Includes customizable game jersey and integrated pad pants',
        'Custom team roster names and numbers included',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'],
    },
    products: [
      { name: 'Elite Game Jersey (Tackle Twill)', image: '/images/hero/zarko-hero-football-jersey.webp' },
      { name: 'Integrated 7-Pad Football Pants', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Porthole Mesh Practice Jersey', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Compression Padded Girdle', image: '/images/hero/zarko-hero-football-jersey.webp' },
      { name: 'Sublimated High School Uniform Set', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Slotted Football Game Pants', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Youth Tackle Football Kit', image: '/images/hero/zarko-hero-football-jersey.webp' },
      { name: 'Coach Sideline Polo & Tech Shorts', image: '/images/zarko-slide-matchday-kit.jpg' },
    ],
  },
  cricket: {
    name: 'Cricket Kits & Apparel',
    heroDescription: 'Lightweight, UV-shielded cricket kits designed for long field innings, featuring advanced dry-fit mesh panels for optimum heat release.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Cricket Uniforms & T20 Kits | ZARKO",
    seoDescription: "Custom T20 coloured kits, test whites, and moisture-wicking cricket jerseys with UPF protection, team crests, and full squad name customization.",
    seoKeywords: "custom cricket uniforms, wholesale cricket jerseys, cricket kits supplier Pakistan, custom cricket uniforms wholesale, dry fit cricket shirts",
    technicalSpecs: {
      fabric: "150-170 GSM Dry-Fit Polyester with UV protection",
      printing: "Full digital dye-sublimation with Japanese inks",
      compliance: "ICC standards compliant layout and branding areas",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Standard sizing charts (Youth & Adult)"
    },
    featured: {
      name: 'Premium Cricket Kit Pro',
      image: '/images/zarko-slide-training-kit.jpg',
      description:
        'Professional-grade cricket apparel with advanced moisture-wicking tech, breathable mesh panels, and reinforced stitching for durability during intense matches.',
      details: [
        'Advanced moisture-wicking fabric for all-day comfort',
        'Breathable mesh panels for enhanced ventilation',
        'Reinforced stitching at stress points',
        'Sublimation printing that never fades',
        'Available in custom team colors',
        'UV protection for outdoor play',
        'Quick-dry technology',
        'Custom logo and name printing available',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    },
    products: [
      { name: 'Cricket Kit A', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Cricket Kit B', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'T20 Jersey', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Test Jersey', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'ODI Kit Pro', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Training Jersey', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Wicket Keeper Kit', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Team Bundle', image: '/images/zarko-slide-matchday-kit.jpg' },
    ],
  },
  basketball: {
    name: 'Basketball Uniforms & Men’s Team Kits',
    h1Title: 'Custom Basketball Jerseys & Team Uniforms',
    heroDescription: 'Factory-direct basketball jersey supplier producing custom sublimated basketball jerseys and reversible team uniforms in 180 GSM open-cell mesh with Youth-to-4XL sizing and MOQ 10 sets or pieces.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Basketball Jerseys & Team Uniforms | ZARKO",
    seoDescription: "Factory-direct custom basketball jerseys from $9.27 & reversible sets from $26.49 with MOQ 10 sets or pieces. Breathable AAU mesh, free mockup within 12 hours & free express delivery.",
    seoKeywords: "custom basketball jerseys, basketball jersey supplier, custom men basketball team apparel, basketball uniforms, sublimated teamwear, aau basketball kits",
    technicalSpecs: {
      fabric: "160-190 GSM Lightweight Breathable Poly Mesh & Dri-FIT Interlock Polyester",
      printing: "4K full dye-sublimation (non-fading) or stitched tackle-twill lettering",
      compliance: "NFHS & NCAA compliant jersey regulations and numbering standards",
      moq: "MOQ 10 sets or pieces (order 10 sets across six volume tiers 1–20 to 501–1000)",
      shipping: "Free express shipping worldwide (4–7 days via DHL, FedEx or UPS, duty paid)",
      sizing: "Youth XS to Adult 4XL (Modern athletic fit or classic loose court fit)"
    },
    featured: {
      name: 'Pro Basketball Kit Elite & Reversible Uniform',
      image: '/images/zarko-slide-matchday-kit.jpg',
      description:
        'Premium lightweight basketball uniforms featuring breathable pinhole mesh construction, deep armhole clearance, and moisture-wicking technology for peak performance on the hardwood.',
      details: [
        'Lightweight, breathable open-hole mesh fabric for maximum court airflow',
        'Dual-layer sublimated reversible tops available for practice & tournament scrimmages',
        'Moisture-wicking dry-fit technology keeps players cool during fourth-quarter pressure',
        'Deep wide-armhole cut delivers complete unrestricted shooting and rebounding motion',
        'Pro-length basketball shorts with heavy-duty 2-inch elastic waistband & inner drawstring',
        'Reinforced double-stitching at side seams to resist aggressive defensive grabs',
        'Full custom team crests, front/back collegiate numbers, and sponsor sublimations',
        'Vibrant 4K sublimation printing that will never fade',
        'Available in custom team colors with rapid US shipping',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    },
    products: [
      { name: 'Basketball Kit A', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Basketball Kit B', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Slam Dunk Jersey', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Training Shorts', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Pro Basketball Set', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Youth Kit', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Shooting Shirt', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Team Bundle', image: '/images/zarko-slide-training-kit.jpg' },
    ],
  },
  wrestling: {
    name: 'Wrestling Singlets & Factory Pricing',
    heroDescription: 'NFHS-compliant high-compression spandex wrestling singlets with 4-way stretch zones, flatlock stitching, and non-slip silicone leg grippers. Factory direct all-inclusive pricing starting from $13.78 per singlet with MOQ 10 sets or pieces.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Wrestling Singlets & Factory Pricing | ZARKO",
    seoDescription: "NFHS-compliant custom wrestling singlets from $13.78/pc with MOQ 10 sets or pieces. 280 GSM stretch lycra, free mockup within 12 hours & free 4–7 day express shipping.",
    seoKeywords: "wrestling custom price, custom wrestling singlets, wrestling singlet pricing, usa wrestling uniforms, sublimated wrestling gear, nfhs compliant singlets",
    technicalSpecs: {
      fabric: "280 GSM Premium 4-Way Stretch Lycra/Spandex",
      printing: "Full-color 4K sublimation (fade-resistant)",
      compliance: "NFHS Uniform Rule Compliant & USA Wrestling Approved",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Youth XS to Adult 4XL (detailed size guides available)"
    },
    featured: {
      name: 'Pro Wrestling Singlet Elite',
      image: '/images/zarko-slide-matchday-kit.jpg',
      description:
        'Four-way stretch fabric for maximum flexibility and freedom of movement, with reinforced stitching that withstands the most demanding matches.',
      details: [
        'Four-way stretch fabric for flexibility',
        'Moisture-wicking and quick-dry technology',
        'Reinforced flatlock seams',
        'Compression fit for muscle support',
        'Sublimation printing that will not fade',
        'Anti-microbial fabric treatment',
        'Custom team colors and logos',
        'Competition-approved design',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    },
    products: [
      { name: 'Wrestling Singlet A', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Wrestling Singlet B', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Training Gear', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Competition Set', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Practice Singlet', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Team Bundle', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Youth Singlet', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Pro Kit', image: '/images/zarko-slide-training-kit.jpg' },
    ],
  },
  hockey: {
    name: 'Field Hockey Kits & Apparel',
    heroDescription: 'Durable, flexible uniforms engineered for fast-paced field hockey play.',
    seoTitle: "Custom Field Hockey Uniforms & Skorts | ZARKO",
    seoDescription: "Custom field hockey jerseys, racerback tops, and 2-in-1 performance skorts in 180 GSM moisture-wicking fabric for school and club squads.",
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Pro Hockey Kit Elite',
      image: '/images/zarko-slide-training-kit.jpg',
      description:
        'Durable fabrics with flexible panels keep you agile on the ice while resisting wear and tear.',
      details: [
        'Abrasion-resistant fabric',
        'Mesh ventilation zones for cooling',
        'Reinforced stitching at stress points',
        'Moisture-wicking, quick-dry properties',
        'Custom team colors and branding',
        'Lightweight for unrestricted movement',
        'Sublimated graphics that never fade',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    },
    products: [
      { name: 'Hockey Kit A', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Hockey Kit B', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Training Jersey', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Goalie Set', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Practice Kit', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Match Bundle', image: '/images/zarko-slide-matchday-kit.jpg' },
    ],
  },
  rugby: {
    name: 'Rugby Kits, Jerseys & Sweatshirts',
    heroDescription: 'Tough, breathable jerseys built for rucks and scrums with reinforced double shoulder yokes, matched with custom rugby sweatshirts, pullover hoodies, and drill shorts.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Rugby Uniforms, Jerseys & Sweatshirts | ZARKO",
    seoDescription: "Custom rugby uniforms, reinforced shoulder jerseys & custom rugby sweatshirts/hoodies in 280-320 GSM poly-elastane. MOQ 10 sets or pieces & free express shipping.",
    seoKeywords: "custom rugby sweatshirts, custom rugby uniforms, rugby jersey manufacturer, custom rugby hoodies, reinforced shoulder rugby kits, oem rugby apparel manufacturer",
    technicalSpecs: {
      fabric: "280-320 GSM Heavy-Duty Poly-Elastane with Reinforced Double Shoulder Yokes",
      printing: "Full 4K digital dye-sublimation (non-peeling, tackle-proof)",
      compliance: "World Rugby Regulation 12 specifications compliant",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Youth XS to Adult 4XL (Scrum-fit and modern athletic semi-fit)"
    },
    featured: {
      name: 'Rugby Kit Elite (Reinforced Shoulders)',
      image: '/images/zarko-slide-matchday-kit.jpg',
      description:
        'Reinforced seams and resilient fabrics provide ultimate durability on the pitch, with breathable panels for comfort.',
      details: [
        'High-strength fabric with reinforced seams',
        'Double-layer reinforced shoulders for heavy scrums and tackle resistance',
        'Triple-needle reinforced bar-tacking on collars and high-stress seams',
        'Breathable mesh ventilation',
        'Moisture control technology',
        'Customizable colors and graphics',
        'Elastic panels for full range of motion',
        'Available as full kit or separates',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'],
    },
    products: [
      { name: 'Rugby Pullover Sweatshirt / Hoodie', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Rugby Kit A', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Rugby Kit B', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Training Jersey', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Match Bundle', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Youth Kit', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Forward Pack', image: '/images/zarko-slide-training-kit.jpg' },
    ],
  },
  tennis: {
    name: 'Tennis Kits & Apparel',
    heroDescription: 'Lightweight polos, skirts, and shorts designed for agility on the court.',
    seoTitle: "Custom Tennis Uniforms & Team Apparel | ZARKO",
    seoDescription: "Custom breathable tennis polos, match skirts, and warmup jackets with UV protection and tailored club branding for schools and academies.",
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Performance Tennis Set',
      image: '/images/zarko-slide-training-kit.jpg',
      description:
        'Quick-drying fabrics keep you cool and confident, while ergonomic cuts allow full range of motion for baseline rallies and volleys.',
      details: [
        'Ultra-light performance fabric',
        'Moisture management with quick evaporation',
        'Ergonomic stretch panels',
        'Customizable colors and trims',
        'UPF protection for outdoor matches',
        'Breathable mesh inserts',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    },
    products: [
      { name: 'Tennis Polo Set', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Baseline Dress', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Training Tee', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Match Shorts', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Warm-up Jacket', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Youth Tennis Kit', image: '/images/zarko-slide-matchday-kit.jpg' },
    ],
  },
  running: {
    name: 'Running Apparel & Accessories',
    heroDescription: 'Lightweight, breathable kits to keep you moving through every mile.',
    seoTitle: "Custom Running Singlets & Track Uniforms | ZARKO",
    seoDescription: "Featherweight custom track singlets, cross-country jerseys, and split running shorts engineered for moisture release and zero-chafe sprints.",
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Pro Running Kit',
      image: '/images/zarko-slide-matchday-kit.jpg',
      description:
        'Breathable singlets and shorts engineered with sweat-wicking technology to keep pace with your training.',
      details: [
        'Feather-light technical fabric',
        'Laser-cut ventilation zones',
        'Flatlock seams to prevent chafing',
        'Reflective detailing for low-light runs',
        'Compression-ready options',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    },
    products: [
      { name: 'Performance Singlet', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Distance Shorts', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Warm-Up Jacket', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Race Day Kit', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Lightweight Hoodie', image: '/images/zarko-slide-matchday-kit.jpg' },
    ],
  },
  gym: {
    name: 'Gym & Training Gear',
    heroDescription: 'Versatile training apparel that moves with you through every workout.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Activewear & Private Label Gym Wear | ZARKO",
    seoDescription: "OEM private label gym wear, compression gear, custom tracksuits & team hoodies from Sialkot. MOQ 10 sets or pieces, custom labels & free express shipping.",
    seoKeywords: "custom activewear manufacturer, private label gym wear manufacturer, custom compression shirts and leggings, custom tracksuits and hoodies manufacturer, oem gym wear supplier",
    technicalSpecs: {
      fabric: "Nylon-Spandex blends, premium French Terry, Flex Fleece",
      printing: "Silicone print, 3D embroidery, heat-transfer, sublimation",
      compliance: "OEM Brand Standards & Private Label Customization",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Tailored fitments (Western sizing benchmarks)"
    },
    featured: {
      name: 'Hybrid Training Set',
      image: '/images/zarko-slide-training-kit.jpg',
      description:
        'Durable and flexible, our gym gear supports lifting, conditioning, and cross-training with modern aesthetics.',
      details: [
        '4-way stretch for unrestricted movement',
        'Sweat-wicking, quick-dry fabric',
        'Strategic mesh ventilation',
        'Ergonomic seams reduce chafing',
        'Custom branding available',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    },
    products: [
      { name: 'Training Tee', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Compression Tights', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Performance Hoodie', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Workout Shorts', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Training Tank', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Athletic Joggers', image: '/images/zarko-slide-training-kit.jpg' },
    ],
  },
  shoes: {
    name: 'Shoes & Footwear',
    heroDescription: 'High-traction, supportive footwear for training, running, and competition.',
    seoTitle: "Custom Team Footwear & Turf Shoes | ZARKO",
    seoDescription: "Custom team-branded athletic turf footwear, cleats, and sideline slides built in matching club colours for schools and sports organizations.",
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Pro Traction Shoes',
      image: '/images/zarko-slide-matchday-kit.jpg',
      description:
        'Engineered midsoles and breathable uppers deliver stability and comfort whether you are training indoors or competing outdoors.',
      details: [
        'Responsive cushioning midsole',
        'High-traction outsole pattern',
        'Breathable mesh upper',
        'Reinforced toe and heel zones',
        'Available in men’s and women’s fits',
      ],
      sizes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    },
    products: [
      { name: 'Speed Runner', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Court Grip Shoe', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Trail Trainer', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Agility Cleat', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Training Sneaker', image: '/images/zarko-slide-matchday-kit.jpg' },
    ],
  },
  gloves: {
    name: 'Gloves & Hand Protection',
    heroDescription: 'Grip-enhancing, impact-resistant gloves for football, gym, and training.',
    seoTitle: "Custom Sports, Batting & Keeper Gloves | ZARKO",
    seoDescription: "Custom-branded batting gloves, football receiver gloves, and goalkeeper gloves manufactured in Sialkot with team logos and colour matching.",
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Grip Control Gloves',
      image: '/images/zarko-slide-training-kit.jpg',
      description:
        'Sticky palm technology and breathable backs make these gloves ideal for receivers and cross-training athletes alike.',
      details: [
        'Silicone grip palms',
        'Breathable stretch backing',
        'Velcro wrist closures',
        'Impact padding on knuckles',
        'Custom colors and logos',
      ],
      sizes: ['S', 'M', 'L', 'XL'],
    },
    products: [
      { name: 'Receiver Gloves', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Training Gloves', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Goalkeeper Gloves', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Weightlifting Gloves', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Winter Grip Gloves', image: '/images/zarko-slide-training-kit.jpg' },
    ],
  },
  caps: {
    name: 'Caps & Headwear',
    heroDescription: 'Snapbacks, visors, and fitted caps with premium embroidery and prints.',
    seoTitle: "Custom Embroidered Sports & Team Caps | ZARKO",
    seoDescription: "Structured baseball caps, snapbacks, and performance visors with 3D puff embroidery and custom team patches made to match your uniforms.",
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Classic Snapback Cap',
      image: '/images/zarko-slide-matchday-kit.jpg',
      description:
        'Structured crowns and custom embroidery options make our caps a staple for teams and promotional wear.',
      details: [
        'Structured 6-panel design',
        'Adjustable snapback closure',
        'Moisture-wicking sweatband',
        'Multiple brim shapes available',
        'Full-color embroidery or patches',
      ],
      sizes: ['One Size'],
    },
    products: [
      { name: 'Team Snapback', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Performance Visor', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Fitted Cap', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Dad Hat', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Bucket Hat', image: '/images/zarko-slide-matchday-kit.jpg' },
    ],
  },
  bags: {
    name: 'Bags & Gear Packs',
    heroDescription: 'Durable, spacious gear bags built for travel, training, and tournaments.',
    seoTitle: "Custom Team Duffels & Sports Gear Bags | ZARKO",
    seoDescription: "Heavy-duty custom team duffel bags, bat packs, and equipment totes printed with your club crest, sponsor logos, and individual player numbers.",
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Pro Gear Bag',
      image: '/images/zarko-slide-training-kit.jpg',
      description:
        'Heavy-duty fabrics with reinforced straps and ventilated compartments keep your equipment organized and protected.',
      details: [
        'Water-resistant outer shell',
        'Ventilated shoe compartment',
        'Padded shoulder straps',
        'Multiple organizational pockets',
        'Custom branding and colors',
      ],
      sizes: ['30L', '45L', '60L'],
    },
    products: [
      { name: 'Team Duffel', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Backpack Pack', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Rolling Gear Bag', image: '/images/zarko-slide-training-kit.jpg' },
      { name: 'Equipment Tote', image: '/images/zarko-slide-matchday-kit.jpg' },
      { name: 'Travel Duffel', image: '/images/zarko-slide-training-kit.jpg' },
    ],
  },
  soccer: {
    name: 'Soccer Kits & Jerseys',
    heroDescription: 'Lightweight, aerated mesh soccer uniforms engineered for high-intensity movement and durability on the pitch.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Soccer Uniforms & Jerseys Factory | ZARKO",
    seoDescription: "Order custom soccer jerseys from $10.03 & kits from $17.16 with MOQ 10 sets or pieces. All-inclusive sublimation, free mockup within 12 hours & free 4–7d express delivery.",
    seoKeywords: "custom soccer jerseys, sublimated soccer kits manufacturer, youth soccer club uniform supplier, goalkeeper jerseys custom, custom soccer uniforms wholesale",
    technicalSpecs: {
      fabric: "160-180 GSM Moisture-Wicking Dri-FIT Interlock Polyester",
      printing: "Eco-friendly Italian ink 4K dye sublimation",
      compliance: "USSF and high school soccer uniform standards compliant",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Comprehensive youth to adult custom fit charts"
    },
    featured: {
      name: 'Championship Soccer Kit',
      image: '/images/sports/soccer.webp',
      description: 'Engineered with double-knit, moisture-wicking interlock fabric, this kit is tailored for fluid mobility, slide-tackling resilience, and high breathability.',
      details: [
        'High-density moisture-wicking interlock fabric',
        'Mesh underarm ventilation panels for temperature regulation',
        'Athletic tailored fit for fluid player movement',
        'Fade-resistant 4K sublimation print processing',
        'Reinforced double-stitched flatlock seams for durability',
        'Custom name, squad number, and team crest options',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    },
    products: [
      { name: 'Classic Striped Soccer Jersey', image: '/images/sports/soccer.webp' },
      { name: 'Pro Match Day Uniform Set', image: '/images/sports/soccer.webp' },
      { name: 'Elite Goalkeeper Kit', image: '/images/sports/soccer.webp' },
      { name: 'Performance Training Jersey', image: '/images/sports/soccer.webp' },
    ],
  },
  goalkeeper: {
    name: 'Custom Goalkeeper Jerseys, Kits & Gloves',
    heroDescription: 'Impact-absorbing padded goalkeeper uniforms and German-latex matchday goalie gloves compliant with IFAB Law 4 color regulations.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Goalkeeper Jerseys & Padded Kits | ZARKO",
    seoDescription: "High-visibility custom goalkeeper jerseys and padded shorts with impact foam protection, paired with custom latex gloves and team branding.",
    seoKeywords: "custom goalkeeper jerseys, custom goalkeeper kits, soccer goalkeeper gloves, padded goalkeeper jerseys, IFAB Law 4 goalkeeper uniforms",
    technicalSpecs: {
      fabric: "180-220 GSM High-Tensile Interlock with Ergonomic High-Density EVA Foam Padding",
      printing: "4K Full digital dye-sublimation with neon and high-vis Pantone options",
      compliance: "IFAB Law 4 & NFHS soccer uniform rules compliant",
      moq: "MOQ 10 sets or pieces (or bundled freely with field player orders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Youth XS to Adult 3XL custom fit charts"
    },
    featured: {
      name: 'Pro Shield Padded Goalkeeper Kit',
      image: '/images/sports/soccer.webp',
      description: 'Engineered with anatomical EVA foam padding at the elbows and hip zones to protect goalkeepers during high-impact dives on turf and hard ground.',
      details: [
        'Anatomical EVA high-density foam padding at elbows and hips',
        'High-visibility neon and contrasting colorways compliant with IFAB Law 4',
        'Reinforced abrasion-resistant forearm panels for turf slides',
        'Moisture-wicking micro-poly interlock keeps keepers dry under pressure',
        'Custom team crest, sponsor logos, and goalkeeper numbers included'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    },
    products: [
      { name: 'Padded Pro Goalkeeper Jersey', image: '/images/sports/soccer.webp' },
      { name: 'Integrated Padded Goalkeeper Pants', image: '/images/sports/soccer.webp' },
      { name: 'Matchday Goalkeeper Shorts (Padded)', image: '/images/sports/soccer.webp' },
      { name: 'German Latex Match Gloves', image: '/images/sports/soccer.webp' },
    ],
  },
  volleyball: {
    name: 'Volleyball Uniforms & Gear',
    heroDescription: 'What volleyball apparel provides maximum flexibility and breathability? Zarko manufactures ultra-flexible, sweat-wicking volleyball jerseys and spandex shorts engineered for dynamic court movement.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Volleyball Uniforms & Libero Kits | ZARKO",
    seoDescription: "Breathable custom volleyball jerseys, contrasting libero kits, and stretch court shorts engineered for full shoulder mobility and match durability.",
    seoKeywords: "what volleyball apparel provides maximum flexibility and breathability, volleyball clothing manufacturers, volleyball apparel manufacturer, custom volleyball uniforms, wholesale volleyball jerseys, volleyball jersey manufacturer, sublimated volleyball apparel",
    technicalSpecs: {
      fabric: "190-220 GSM Premium Elastane-Polyester Blend with 4-Way Multi-Directional Stretch",
      printing: "4K fade-resistant dye sublimation",
      compliance: "USAV and NFHS volleyball uniform compliant",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Tailored athletic compression sizes (Youth to Adult)"
    },
    featured: {
      name: 'Apex Volleyball Uniform Set',
      image: '/images/sports/volleyball.webp',
      description: 'Constructed with premium elastane-polyester blend, offering uninhibited overhead range of motion and sweat-wicking comfort for long rallies.',
      details: [
        'Premium elastane-polyester fabric blend for maximum elasticity',
        'Sweat-wicking and quick-drying technology to keep players cool',
        'Friction-resistant flat seams to prevent chafing during floor dives',
        'Ergonomic athletic compression fit supporting muscle stamina',
        'Custom dye-sublimated graphics that resist fading and cracking',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    },
    products: [
      { name: 'Elite Sleeveless Jersey', image: '/images/sports/volleyball.webp' },
      { name: 'Active Long Sleeve Game Jersey', image: '/images/sports/volleyball.webp' },
      { name: 'Pro Volleyball Team Shorts', image: '/images/sports/volleyball.webp' },
      { name: 'Training Compression Tops', image: '/images/sports/volleyball.webp' },
    ],
  },
  baseball: {
    name: 'Baseball Kits & Jerseys',
    heroDescription: 'Classic double-knit jerseys and custom pants engineered for base-running velocity and durable play.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Baseball Uniforms & Button Jerseys | ZARKO",
    seoDescription: "Custom full-button & two-button baseball jerseys from $11.66, sets from $22.37, piped pants from $12.76. MOQ 10 sets, 12-hour mockup & free express delivery.",
    seoKeywords: "custom button down baseball jerseys, sublimated baseball uniforms, custom baseball pants with piping, youth travel baseball uniforms, wholesale baseball uniforms",
    technicalSpecs: {
      fabric: "250-280 GSM Heavy-Duty Double-Knit Polyester",
      printing: "Tackle twill, custom embroidery, or dye-sublimation",
      compliance: "USSSA and high school baseball compliance guidelines",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Traditional baseball fit sizes (Youth & Adult)"
    },
    featured: {
      name: 'Legend Baseball Jersey Pro',
      image: '/images/sports/baseball.webp',
      description: 'Features heavy-duty breathable fabric with a button-down front design, built to withstand sliding friction and heat during long summer innings.',
      details: [
        'Durable double-knit polyester built for sliding resilience',
        'Classic full button-down jersey design with custom piping',
        'Moisture-control fibers to maintain player comfort',
        'Reinforced panels at high-stress wear zones',
        'Custom 3D embroidery and tackle twill branding options',
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'],
    },
    products: [
      { name: 'Classic Full-Button Jersey', image: '/images/sports/baseball.webp' },
      { name: 'Youth League Baseball Uniform', image: '/images/sports/baseball.webp' },
      { name: 'Piped Baseball Game Pants', image: '/images/sports/baseball.webp' },
      { name: 'Breathable Batter Warm-Up Tee', image: '/images/sports/baseball.webp' },
    ],
  },
  softball: {
    name: 'Softball Uniforms & Fastpitch Jerseys',
    heroDescription: 'Ergonomic, lightweight fastpitch softball uniforms and sublimated team jerseys tailored for pitching mobility, dirt slide protection, and rapid DDP air delivery to Manhattan NY, Tri-State schools, and US leagues.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Softball Uniforms & Fastpitch Kits | ZARKO",
    seoDescription: "Custom fastpitch & slowpitch softball uniforms for schools, travel ball & Manhattan NY / US leagues. MOQ 10 sets or pieces, free mockup within 12 hours & free express delivery.",
    seoKeywords: "softball uniforms, softball uniforms manhattan ny, fastpitch uniforms, wholesale softball jerseys, fastpitch softball team uniforms, high school softball uniforms",
    technicalSpecs: {
      fabric: "180-220 GSM High-Flex Moisture-Wicking Dry-Fit Polyester & Reinforced Sliding Mesh",
      printing: "4K full digital dye-sublimation (fade/crack-proof) or multi-layer tackle-twill embroidery",
      compliance: "USA Softball, NFHS & NCAA fastpitch regulations compliant",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express duty-paid delivery (4–7 days via DHL, FedEx or UPS across 50+ countries)",
      sizing: "Youth 8U, 10U, 12U, 14U & Women's Adult XS-4XL (Female-specific athletic tailored cut)"
    },
    featured: {
      name: 'Fastpitch Elite Tournament Jersey & Sliding Pant Set',
      image: '/images/sports/softball.webp',
      description: 'Moisture-wicking, flexible softball uniforms with professional piping, two-button or full-button plackets, and double-layer sliding knee panels.',
      details: [
        'Lightweight, high-flex dry-fit performance fabric (200 GSM)',
        'Tailored specifically for High School varsity & youth 8U / 10U / 12U fastpitch teams',
        'MOQ 10 sets or pieces — order 10 sets or full team packages with matching sliding pants & caps',
        'Moisture-wicking pinhole mesh back paneling for maximum heat exhaust',
        'Full button-down, two-button, and racerback sleeveless options available',
        'Reinforced double-layer knee & hip construction built for dirt sliding action',
        'Custom team logos, sponsor crests, and individual player name/number sublimation',
      ],
      sizes: ['8U', '10U', '12U', '14U', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    },
    products: [
      { name: 'Pro Fastpitch Jersey', image: '/images/sports/softball.webp' },
      { name: 'Sleeveless Game Jersey', image: '/images/sports/softball.webp' },
      { name: 'Sliding Shorts with Padding', image: '/images/sports/softball.webp' },
    ],
  },
  'ice-hockey': {
    name: 'Ice Hockey Jerseys & Gear',
    h1Title: 'Custom Ice Hockey Uniform & Jerseys',
    heroDescription: 'Heavyweight 260 GSM pro-knit ice hockey uniform sets and oversized jerseys engineered over shoulder pads with tackle twill crests, lace-up collars, and double-layer elbows.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Ice Hockey Uniform & Pro Knit Jerseys | ZARKO",
    seoDescription: "Factory-direct custom ice hockey jerseys from $11.66 & 260 GSM pro-knit kits. Goalie cuts, tackle twill, MOQ 10 sets or pieces & free 4–7 day express shipping.",
    seoKeywords: "ice hockey uniform, custom ice hockey jerseys, wholesale hockey jerseys, hockey uniform manufacturer, sublimated hockey jerseys USA",
    technicalSpecs: {
      fabric: "220-250 GSM Heavyweight Pro-Knit Polyester",
      printing: "Full 4K sublimation or tackle-twill embroidery",
      compliance: "USA Hockey uniform dimensions and padding specifications",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Oversized pad-compliant sizing (S to 3XL, Goalie styles)"
    },
    featured: {
      name: 'Championship Ice Hockey Jersey',
      image: '/images/sports/ice-hockey.webp',
      description: 'Heavy-duty knit polyester with double elbows and shoulders, designed to withstand rigorous physical play on the ice.',
      details: [
        'Oversized cut designed to fit comfortably over pads',
        'Heavyweight knit polyester for ultimate durability',
        'Double-layered shoulders and elbow sections',
        'Fight strap integration available for professional orders',
        'Fully sublimated team colors, names, and numbers',
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL', 'Golee-Style'],
    },
    products: [
      { name: 'Elite Ice Hockey Jersey', image: '/images/sports/ice-hockey.webp' },
      { name: 'Practice Mesh Hockey Jersey', image: '/images/sports/ice-hockey.webp' },
      { name: 'Pro Player Socks', image: '/images/sports/ice-hockey.webp' },
    ],
  },
  lacrosse: {
    name: 'Lacrosse Kits & Teamwear',
    heroDescription: 'Engineered for high-intensity field performance. Custom lacrosse jerseys, shorts, skorts, and racerback tank tops crafted with moisture-wicking pinhole mesh and reinforced seams.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Lacrosse Uniforms & Pinnies | ZARKO",
    seoDescription: "Sublimated custom lacrosse uniforms, reversible practice pinnies, shorts, and skorts engineered for high school, college, and club rosters.",
    seoKeywords: "custom lacrosse uniforms, wholesale lacrosse jerseys, sublimated lacrosse pinnies, women lacrosse skorts, men lacrosse shorts, USA lacrosse apparel manufacturer",
    technicalSpecs: {
      fabric: "160-220 GSM Breathable Pinhole Mesh & 4-Way Stretch Interlock",
      printing: "High-definition full digital dye-sublimation with Japanese inks",
      compliance: "USA Lacrosse & NFHS equipment clearance compliant",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Youth S-XL and Adult XS-4XL (Athletic pad-compatible cuts)"
    },
    featured: {
      name: 'Pro Lacrosse Championship Game Uniform',
      image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389244/zarkowear/products/lacrosse/custom-lacrosse-women-uniforms.png',
      description: 'Engineered with lightweight pinhole mesh for maximum pad ventilation and 4-way stretch interlock body. Built to withstand stick checks and high-velocity gameplay.',
      details: [
        'Breathable 180 GSM eyelet mesh with reinforced pad clearance',
        'Raglan athletic cut for full-velocity cradling and shooting motion',
        'Reinforced double-ply collar and bar-tacked stress zones',
        '4K Full dye-sublimation with non-fading Japanese inks',
        'Includes custom game jerseys, motion shorts, and fastpitch skorts',
        'Complete team roster customization with names and numbers'
      ],
      sizes: ['YS', 'YM', 'YL', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL']
    },
    products: []
  },
  streetwear: {
    name: 'Sports Wear & Athleisure Streetwear',
    heroDescription: 'Premium export-grade lifestyle activewear and cut & sew teamwear. Heavyweight French terry hoodies, crewneck sweatshirts, technical pullovers, polo shirts, and tracksuits.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Streetwear & Team Hoodies | ZARKO",
    seoDescription: "Wholesale custom hoodies, fleece pullovers, tracksuits, and coach polos manufactured in Sialkot with embroidery, chenille, or sublimation.",
    seoKeywords: "custom hoodies manufacturer Sialkot, wholesale streetwear supplier, private label tracksuits, custom embroidered sweatshirts, athletic polo shirts wholesale",
    technicalSpecs: {
      fabric: "300-380 GSM Heavyweight Cotton/Poly Fleece, French Terry & Pique Poly",
      printing: "Screen printing, 3D puff embroidery, high-density silicone & sublimation",
      compliance: "Eco-friendly dye-sublimation & heavy cotton-poly fleece standards",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Unisex XS to 4XL (Oversized, regular, and slim athletic fits available)"
    },
    featured: {
      name: 'Heavyweight French Terry Streetwear Hoodie',
      image: '/images/hero/zarko-hero-gym-hoodie.webp',
      description: 'Constructed from luxurious 380 GSM combed cotton-rich fleece with a double-layered structured hood, front kangaroo pocket, and heavy 2x2 lycra ribbing.',
      details: [
        '380 GSM ultra-heavyweight combed cotton fleece',
        'Double-layered structured hood without synthetic drawcord fraying',
        'Drop-shoulder modern athletic streetwear silhouette',
        'Pre-shrunk premium yarn to prevent post-wash shrinkage',
        'Available with 3D high-density embroidery, screen print, or silicone patch',
        'MOQ 10 sets or pieces — order 10 sets with free express dispatch worldwide'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL']
    },
    products: []
  },
  esports: {
    name: 'Custom Esports Jerseys & Gaming Apparel',
    heroDescription: 'Zarko manufactures tournament-ready custom esports jerseys, gamer hoodies, and streaming teamwear. Lightweight 160 GSM anti-snag polyester, sponsor panel layouts, personalized gamertags, and ergonomic seated-fit patterns.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Esports Jerseys & Teamwear | ZARKO",
    seoDescription: "Custom sublimated esports jerseys, team zip hoodies, and gaming sleeves featuring gamertags, sponsor logos, and breathable poly-interlock knit.",
    seoKeywords: "custom esports jerseys, custom gaming jerseys, esports jersey manufacturer, custom gamer hoodies, sublimated esports teamwear, custom twitch streamer jerseys, competitive gaming apparel",
    technicalSpecs: {
      fabric: "160 GSM Ultra-Lightweight Breathable Micro-Mesh with Anti-Snag Weave",
      printing: "4K Full Italian dye-sublimation with ultra-vibrant Pantone color infusion",
      compliance: "Global tournament and streaming standard ergonomics (seated cut)",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Youth S to Adult 5XL"
    },
    featured: {
      name: 'Pro Championship Esports Match Jersey',
      image: '/images/hero/zarko-hero-gym-hoodie.webp',
      description: 'Engineered specifically for pro gaming athletes. Features anti-friction ergonomic shoulder seams, moisture-wicking cooling airflow mesh, and dedicated sponsor logo areas.',
      details: [
        '160 GSM high-density cooling micro-interlock fabric',
        'Custom gamertags, player real names, and national flags included',
        'Dedicated high-visibility chest, sleeve, and back sponsor panels',
        'Ergonomic seated-forward torso cut prevents fabric bunching',
        'V-neck or athletic crew collar options with reinforced taping',
        'Free mockup within 12 hours proofs with unlimited revisions and no design or setup fees'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL']
    },
    products: []
  },
  'flag-football': {
    name: 'Custom Flag Football Uniforms & 7v7 Gear',
    heroDescription: 'Specialist manufacturer of custom flag football uniforms, 7v7 compression jerseys, and tournament shorts. Elasticized hems, zero-snag jersey cuts, reinforced belt waistbands, and full dye sublimation.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Flag Football & 7v7 Uniforms | ZARKO",
    seoDescription: "Lightweight zero-snag custom flag football jerseys and 7v7 tournament uniforms with sublimated graphics and compression cuts for all divisions.",
    seoKeywords: "custom flag football uniforms, 7v7 football jerseys, custom flag football jerseys, girls flag football uniforms, non-contact football uniforms, sublimated 7v7 gear wholesale",
    technicalSpecs: {
      fabric: "180-220 GSM High-Stretch Micro-Poly Interlock with Spandex Flex Panels",
      printing: "Edge-to-edge 4K dye-sublimation with permanent color infusion",
      compliance: "US Flag & Touch Football League regulations compliant",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Youth XS to Adult 4XL (Girls, Women's & Men's cuts available)"
    },
    featured: {
      name: 'Elite 7v7 Tournament Flag Football Uniform Set',
      image: '/images/hero/zarko-hero-football-jersey.webp',
      description: 'Streamlined zero-snag design prevents defenders from accidentally grabbing the jersey while pulling flags. Paired with lightweight pocketless performance game shorts.',
      details: [
        '180 GSM athletic interlock with 4-way stretch shoulder zones',
        'Fitted tuck-in or cropped length tailored specifically for flag belts',
        'Pocketless game shorts compliant with official tournament flag rules',
        'Anti-microbial and rapid moisture-expelling yarn treatment',
        'Full custom team roster names and contrasting numbers included',
        'minimum order 10 sets or pieces — order from 10 sets direct from Sialkot'
      ],
      sizes: ['YXS', 'YS', 'YM', 'YL', 'YXL', 'S', 'M', 'L', 'XL', '2XL', '3XL']
    },
    products: []
  },
  'field-hockey': {
    name: 'Custom Field Hockey Uniforms & Skorts',
    heroDescription: 'Factory-direct custom field hockey uniforms, racerback jerseys, and performance skorts for high schools, colleges, and club programs. High-filament moisture-wicking interlock with anti-chafe flatlock seams.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Field Hockey Uniforms & Skorts | ZARKO",
    seoDescription: "Custom field hockey jerseys, racerback tops, and 2-in-1 performance skorts in 180 GSM moisture-wicking fabric for school and club squads.",
    seoKeywords: "custom field hockey uniforms, field hockey jerseys wholesale, custom field hockey skorts, high school field hockey teamwear, sublimated field hockey kits",
    technicalSpecs: {
      fabric: "180 GSM High-Filament Performance Polyester with 220 GSM Spandex Inner Short",
      printing: "Full dye-sublimation with eco-friendly Italian certified inks",
      compliance: "NFHS and NCAA field hockey uniform rule compliant",
      moq: "MOQ 10 sets or pieces (order 10 sets; zero-minimum reorders)",
      shipping: "Free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries, duty paid)",
      sizing: "Youth S to Adult 3XL (Fitted women's and girls' sizing)"
    },
    featured: {
      name: 'Championship Field Hockey Match Kit & Skort',
      image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389244/zarkowear/products/lacrosse/custom-lacrosse-women-uniforms.png',
      description: 'Built for intense lateral agility and all-weather stick play. Lightweight moisture-wicking racerback top paired with an ergonomic 2-in-1 performance skort.',
      details: [
        '180 GSM breathable polyester mesh with anti-chafe flatlock seams',
        'Matched performance skort with built-in compression spandex under-short',
        'Full custom sublimation for crest, player names, and legal NFHS numbers',
        'UPF 40+ UV sun protection for outdoor turf and grass matches',
        'Free mockup within 12 hours with unlimited revisions before production',
        'Delivered door-to-door with free express shipping & import duty included (4–7 days)'
      ],
      sizes: ['YS', 'YM', 'YL', 'S', 'M', 'L', 'XL', '2XL']
    },
    products: [
      { id: 'custom-field-hockey-match-uniforms', name: 'Custom Field Hockey Match Uniform Set', category: 'Uniforms', image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389244/zarkowear/products/lacrosse/custom-lacrosse-women-uniforms.png', isQuoteOnly: true },
      { id: 'custom-field-hockey-performance-skorts', name: 'Custom Field Hockey 2-in-1 Performance Skorts', category: 'Skorts & Kilts', image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389243/zarkowear/products/lacrosse/custom-lacrosse-skorts.png', isQuoteOnly: true },
      { id: 'custom-field-hockey-kilt-skirts', name: 'Custom Field Hockey Kilt Skirts', category: 'Skorts & Kilts', image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389240/zarkowear/products/lacrosse/custom-lacrosse-kilt-skirts.png', isQuoteOnly: true },
      { id: 'custom-field-hockey-racerback-jerseys', name: 'Custom Field Hockey Racerback Tank Jerseys', category: 'Racerbacks', image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389241/zarkowear/products/lacrosse/custom-lacrosse-raceback-tank-tops.png', isQuoteOnly: true },
      { id: 'custom-field-hockey-sleeveless-jerseys', name: 'Custom Field Hockey Sleeveless Match Jerseys', category: 'Racerbacks', image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389242/zarkowear/products/lacrosse/custom-lacrosse-sleeveless-jerseys.png', isQuoteOnly: true },
      { id: 'custom-field-hockey-reversible-pinnies', name: 'Custom Field Hockey Reversible Practice Pinnies', category: 'Pinnies', image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389241/zarkowear/products/lacrosse/custom-lacrosse-reversible-pinnies.png', isQuoteOnly: true },
      { id: 'custom-field-hockey-sideline-shorts', name: 'Custom Field Hockey Sideline Shorts', category: 'Shorts', image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389241/zarkowear/products/lacrosse/custom-lacrosse-shorts.png', isQuoteOnly: true },
      { id: 'custom-field-hockey-track-jackets', name: 'Custom Field Hockey Sideline Track Jackets', category: 'Outerwear', image: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389243/zarkowear/products/lacrosse/custom-lacrosse-track-jackets.png', isQuoteOnly: true }
    ]
  }
};

// Automatically sync live Cloudinary products from products.json into fallbacks
(ingestedCategories || []).forEach((c) => {
  if (categoryConfigs[c.slug]) {
    if (Array.isArray(c.products) && c.products.length > 0) {
      categoryConfigs[c.slug].products = c.products;
    }
    if (c.featured?.image && categoryConfigs[c.slug].featured) {
      categoryConfigs[c.slug].featured.image = c.featured.image;
    }
  }
});


