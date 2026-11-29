import ingestedCategories from './products.json';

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
    seoTitle: "Custom Football Uniforms — Heavy Dazzle & Pad Pants | Zarko",
    seoDescription: "Looking for companies that specialize in football uniforms for teams? Direct OEM manufacturer for custom American football jerseys, pants, and tackle twill kits. Fast US delivery.",
    seoKeywords: "which companies specialize in football uniforms for teams, football uniform manufacturer, football clothing manufacturer, custom american football uniforms, wholesale football jerseys, tackle twill football jerseys USA, integrated football pants, sublimated football uniforms Sialkot, direct manufacturer football apparel",
    technicalSpecs: {
      fabric: "220-260 GSM Heavyweight Pro-Interlock with Spandex Flex Panels & Dazzle Cowl",
      printing: "4K Full dye-sublimation or premium stitched tackle-twill numbers",
      compliance: "NFHS & NCAA gridiron uniform regulations compliant",
      moq: "15 sets per design",
      shipping: "Door-to-Door DDP Air Express (4-6 business days to USA/Canada)",
      sizing: "Youth XS to Adult 4XL (Pad-compatible sizing charts available)"
    },
    featured: {
      name: 'Championship American Football Game Uniform',
      image: '/images/hero_football.webp',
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
      { name: 'Elite Game Jersey (Tackle Twill)', image: '/images/hero_football.webp' },
      { name: 'Integrated 7-Pad Football Pants', image: '/images/slide1.jpg' },
      { name: 'Porthole Mesh Practice Jersey', image: '/images/slide2.jpg' },
      { name: 'Compression Padded Girdle', image: '/images/hero_football.webp' },
      { name: 'Sublimated High School Uniform Set', image: '/images/slide1.jpg' },
      { name: 'Slotted Football Game Pants', image: '/images/slide2.jpg' },
      { name: 'Youth Tackle Football Kit', image: '/images/hero_football.webp' },
      { name: 'Coach Sideline Polo & Tech Shorts', image: '/images/slide1.jpg' },
    ],
  },
  cricket: {
    name: 'Cricket Kits & Apparel',
    heroDescription: 'Lightweight, UV-shielded cricket kits designed for long field innings, featuring advanced dry-fit mesh panels for optimum heat release.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Cricket Uniforms & Sublimated Kits — T20 Whites | Zarko",
    seoDescription: "Buy premium custom cricket kits and team jerseys direct from Sialkot factory. Moisture-wicking dry-fit mesh, UV protection, fast shipping.",
    seoKeywords: "custom cricket uniforms, wholesale cricket jerseys, cricket kits supplier Pakistan, custom cricket uniforms wholesale, dry fit cricket shirts",
    technicalSpecs: {
      fabric: "150-170 GSM Dry-Fit Polyester with UV protection",
      printing: "Full digital dye-sublimation with Japanese inks",
      compliance: "ICC standards compliant layout and branding areas",
      moq: "15 sets per design",
      shipping: "Worldwide express shipping (DHL/FedEx)",
      sizing: "Standard sizing charts (Youth & Adult)"
    },
    featured: {
      name: 'Premium Cricket Kit Pro',
      image: '/images/slide2.jpg',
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
      { name: 'Cricket Kit A', image: '/images/slide2.jpg' },
      { name: 'Cricket Kit B', image: '/images/slide1.jpg' },
      { name: 'T20 Jersey', image: '/images/slide2.jpg' },
      { name: 'Test Jersey', image: '/images/slide1.jpg' },
      { name: 'ODI Kit Pro', image: '/images/slide2.jpg' },
      { name: 'Training Jersey', image: '/images/slide1.jpg' },
      { name: 'Wicket Keeper Kit', image: '/images/slide2.jpg' },
      { name: 'Team Bundle', image: '/images/slide1.jpg' },
    ],
  },
  basketball: {
    name: 'Basketball Uniforms & Apparel',
    heroDescription: 'Lightweight, breathable wide-armhole mesh basketball jerseys and pro-length shorts designed for dynamic court agility, rapid moisture evaporation, and high school or AAU championship play.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Basketball Uniforms & Reversible Sets | Zarko",
    seoDescription: "Direct OEM basketball clothing manufacturers for custom jerseys, dual-layer reversible tops & mesh shorts. AAU, high school & youth teams. Low 15-set MOQ & fast DDP USA delivery.",
    seoKeywords: "basketball clothing manufacturers, basketball apparel manufacturers, basketball wear manufacturers, wholesale basketball uniforms, basketball uniform manufacturers usa, lightweight breathable basketball uniform, buy wholesale basketball uniform, custom basketball clothing, oem basketball jerseys",
    technicalSpecs: {
      fabric: "160-190 GSM Lightweight Breathable Poly Mesh & Dri-FIT Interlock Polyester",
      printing: "4K full dye-sublimation (non-fading) or stitched tackle-twill lettering",
      compliance: "NFHS & NCAA compliant jersey regulations and numbering standards",
      moq: "15 sets per design (complete roster packages with player names & numbers)",
      shipping: "Direct factory wholesale shipping to USA & worldwide (DDP duty-paid)",
      sizing: "Youth XS to Adult 4XL (Modern athletic fit or classic loose court fit)"
    },
    featured: {
      name: 'Pro Basketball Kit Elite & Reversible Uniform',
      image: '/images/slide1.jpg',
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
      { name: 'Basketball Kit A', image: '/images/slide1.jpg' },
      { name: 'Basketball Kit B', image: '/images/slide2.jpg' },
      { name: 'Slam Dunk Jersey', image: '/images/slide1.jpg' },
      { name: 'Training Shorts', image: '/images/slide2.jpg' },
      { name: 'Pro Basketball Set', image: '/images/slide1.jpg' },
      { name: 'Youth Kit', image: '/images/slide2.jpg' },
      { name: 'Shooting Shirt', image: '/images/slide1.jpg' },
      { name: 'Team Bundle', image: '/images/slide2.jpg' },
    ],
  },
  wrestling: {
    name: 'Wrestling Singlets & Gear',
    heroDescription: 'High-compression spandex wrestling singlets with 4-way stretch zones and flatlock stitching for maximum comfort and durability on the mat.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Wrestling Singlets & Gear — 280 GSM Lycra | Zarko",
    seoDescription: "Order NFHS compliant custom wrestling singlets direct from the manufacturer. Premium 4-way stretch compression lycra and double flatlock seams. Low MOQ!",
    seoKeywords: "custom wrestling singlets, wrestling gear manufacturer, USA wrestling uniforms, custom wrestling singlets direct factory, sublimated wrestling gear, NFHS compliant singlets",
    technicalSpecs: {
      fabric: "280 GSM Premium 4-Way Stretch Lycra/Spandex",
      printing: "Full-color 4K sublimation (fade-resistant)",
      compliance: "NFHS Uniform Rule Compliant & USA Wrestling Approved",
      moq: "15 pieces per design",
      shipping: "3-5 business days express delivery to USA",
      sizing: "Youth XS to Adult 4XL (detailed size guides available)"
    },
    featured: {
      name: 'Pro Wrestling Singlet Elite',
      image: '/images/slide1.jpg',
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
      { name: 'Wrestling Singlet A', image: '/images/slide1.jpg' },
      { name: 'Wrestling Singlet B', image: '/images/slide2.jpg' },
      { name: 'Training Gear', image: '/images/slide1.jpg' },
      { name: 'Competition Set', image: '/images/slide2.jpg' },
      { name: 'Practice Singlet', image: '/images/slide1.jpg' },
      { name: 'Team Bundle', image: '/images/slide2.jpg' },
      { name: 'Youth Singlet', image: '/images/slide1.jpg' },
      { name: 'Pro Kit', image: '/images/slide2.jpg' },
    ],
  },
  hockey: {
    name: 'Hockey Kits & Apparel',
    heroDescription: 'Durable, flexible uniforms engineered for fast-paced play.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Pro Hockey Kit Elite',
      image: '/images/slide2.jpg',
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
      { name: 'Hockey Kit A', image: '/images/slide2.jpg' },
      { name: 'Hockey Kit B', image: '/images/slide1.jpg' },
      { name: 'Training Jersey', image: '/images/slide2.jpg' },
      { name: 'Goalie Set', image: '/images/slide1.jpg' },
      { name: 'Practice Kit', image: '/images/slide2.jpg' },
      { name: 'Match Bundle', image: '/images/slide1.jpg' },
    ],
  },
  rugby: {
    name: 'Rugby Kits & Apparel',
    heroDescription: 'Tough, breathable jerseys built for the hardest hits, rucks, and scrums with reinforced shoulders.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Ice Hockey Jerseys & Uniforms — 260 GSM Knit | Zarko",
    seoDescription: "OEM rugby clothing manufacturer. Heavy-duty custom rugby jerseys with reinforced shoulders, scrum shorts & team kits. Low 15-kit MOQ & fast USA shipping.",
    seoKeywords: "rugby clothing manufacturer, who makes rugby jerseys with reinforced shoulders, oem rugby jerseys manufacturer, rugby jersey manufacturer, rugby clothing manufacturers, rugby apparel manufacturers",
    technicalSpecs: {
      fabric: "280-320 GSM Heavy-Duty Poly-Elastane with Reinforced Double Shoulder Yokes",
      printing: "Full 4K digital dye-sublimation (non-peeling, tackle-proof)",
      compliance: "World Rugby Regulation 12 specifications compliant",
      moq: "15 kits per design",
      shipping: "Direct door-to-door express air delivery to USA (4-6 business days)",
      sizing: "Youth XS to Adult 4XL (Scrum-fit and modern athletic semi-fit)"
    },
    featured: {
      name: 'Rugby Kit Elite (Reinforced Shoulders)',
      image: '/images/slide1.jpg',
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
      { name: 'Rugby Kit A', image: '/images/slide1.jpg' },
      { name: 'Rugby Kit B', image: '/images/slide2.jpg' },
      { name: 'Training Jersey', image: '/images/slide1.jpg' },
      { name: 'Match Bundle', image: '/images/slide2.jpg' },
      { name: 'Youth Kit', image: '/images/slide1.jpg' },
      { name: 'Forward Pack', image: '/images/slide2.jpg' },
    ],
  },
  tennis: {
    name: 'Tennis Kits & Apparel',
    heroDescription: 'Lightweight polos, skirts, and shorts designed for agility on the court.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Performance Tennis Set',
      image: '/images/slide2.jpg',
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
      { name: 'Tennis Polo Set', image: '/images/slide2.jpg' },
      { name: 'Baseline Dress', image: '/images/slide1.jpg' },
      { name: 'Training Tee', image: '/images/slide2.jpg' },
      { name: 'Match Shorts', image: '/images/slide1.jpg' },
      { name: 'Warm-up Jacket', image: '/images/slide2.jpg' },
      { name: 'Youth Tennis Kit', image: '/images/slide1.jpg' },
    ],
  },
  running: {
    name: 'Running Apparel & Accessories',
    heroDescription: 'Lightweight, breathable kits to keep you moving through every mile.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Pro Running Kit',
      image: '/images/slide1.jpg',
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
      { name: 'Performance Singlet', image: '/images/slide1.jpg' },
      { name: 'Distance Shorts', image: '/images/slide2.jpg' },
      { name: 'Warm-Up Jacket', image: '/images/slide1.jpg' },
      { name: 'Race Day Kit', image: '/images/slide2.jpg' },
      { name: 'Lightweight Hoodie', image: '/images/slide1.jpg' },
    ],
  },
  gym: {
    name: 'Gym & Training Gear',
    heroDescription: 'Versatile training apparel that moves with you through every workout.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Gym Wear & Fitness Activewear — OEM Private Label | Zarko",
    seoDescription: "Direct-factory OEM activewear & private label gym wear manufacturer. Low MOQ, custom woven tags, custom branding, and premium fabrics for apparel brands.",
    seoKeywords: "private label activewear manufacturer, oem gym wear supplier, custom activewear manufacturer low MOQ, sportswear direct factory, custom gym clothing wholesale, activewear direct manufacturer",
    technicalSpecs: {
      fabric: "Nylon-Spandex blends, premium French Terry, Flex Fleece",
      printing: "Silicone print, 3D embroidery, heat-transfer, sublimation",
      compliance: "OEM Brand Standards & Private Label Customization",
      moq: "50 pieces per style/color",
      shipping: "Direct factory wholesale shipping worldwide",
      sizing: "Tailored fitments (Western sizing benchmarks)"
    },
    featured: {
      name: 'Hybrid Training Set',
      image: '/images/slide2.jpg',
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
      { name: 'Training Tee', image: '/images/slide1.jpg' },
      { name: 'Compression Tights', image: '/images/slide2.jpg' },
      { name: 'Performance Hoodie', image: '/images/slide1.jpg' },
      { name: 'Workout Shorts', image: '/images/slide2.jpg' },
      { name: 'Training Tank', image: '/images/slide1.jpg' },
      { name: 'Athletic Joggers', image: '/images/slide2.jpg' },
    ],
  },
  shoes: {
    name: 'Shoes & Footwear',
    heroDescription: 'High-traction, supportive footwear for training, running, and competition.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Pro Traction Shoes',
      image: '/images/slide1.jpg',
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
      { name: 'Speed Runner', image: '/images/slide1.jpg' },
      { name: 'Court Grip Shoe', image: '/images/slide2.jpg' },
      { name: 'Trail Trainer', image: '/images/slide1.jpg' },
      { name: 'Agility Cleat', image: '/images/slide2.jpg' },
      { name: 'Training Sneaker', image: '/images/slide1.jpg' },
    ],
  },
  gloves: {
    name: 'Gloves & Hand Protection',
    heroDescription: 'Grip-enhancing, impact-resistant gloves for football, gym, and training.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Grip Control Gloves',
      image: '/images/slide2.jpg',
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
      { name: 'Receiver Gloves', image: '/images/slide2.jpg' },
      { name: 'Training Gloves', image: '/images/slide1.jpg' },
      { name: 'Goalkeeper Gloves', image: '/images/slide2.jpg' },
      { name: 'Weightlifting Gloves', image: '/images/slide1.jpg' },
      { name: 'Winter Grip Gloves', image: '/images/slide2.jpg' },
    ],
  },
  caps: {
    name: 'Caps & Headwear',
    heroDescription: 'Snapbacks, visors, and fitted caps with premium embroidery and prints.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Classic Snapback Cap',
      image: '/images/slide1.jpg',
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
      { name: 'Team Snapback', image: '/images/slide1.jpg' },
      { name: 'Performance Visor', image: '/images/slide2.jpg' },
      { name: 'Fitted Cap', image: '/images/slide1.jpg' },
      { name: 'Dad Hat', image: '/images/slide2.jpg' },
      { name: 'Bucket Hat', image: '/images/slide1.jpg' },
    ],
  },
  bags: {
    name: 'Bags & Gear Packs',
    heroDescription: 'Durable, spacious gear bags built for travel, training, and tournaments.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    featured: {
      name: 'Pro Gear Bag',
      image: '/images/slide2.jpg',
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
      { name: 'Team Duffel', image: '/images/slide2.jpg' },
      { name: 'Backpack Pack', image: '/images/slide1.jpg' },
      { name: 'Rolling Gear Bag', image: '/images/slide2.jpg' },
      { name: 'Equipment Tote', image: '/images/slide1.jpg' },
      { name: 'Travel Duffel', image: '/images/slide2.jpg' },
    ],
  },
  soccer: {
    name: 'Soccer Kits & Jerseys',
    heroDescription: 'Lightweight, aerated mesh soccer uniforms engineered for high-intensity movement and durability on the pitch.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Sports Bags & Team Duffels USA | Zarko Sportswear",
    seoDescription: "Custom sublimated soccer jerseys & full kits for youth, high school, club & travel teams. Free 12-hour mockup, NFHS/NCAA compliant, DDP delivery to the USA.",
    seoKeywords: "custom soccer jerseys USA, sublimated soccer uniforms wholesale, soccer jerseys Sialkot direct factory, custom team soccer kits wholesale supplier, sublimated soccer uniforms Sialkot",
    technicalSpecs: {
      fabric: "160-180 GSM Moisture-Wicking Dri-FIT Interlock Polyester",
      printing: "Eco-friendly Italian ink 4K dye sublimation",
      compliance: "USSF and high school soccer uniform standards compliant",
      moq: "15 sets per design",
      shipping: "Express door-to-door delivery within 3-5 business days to US/Canada",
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
    seoTitle: "Custom Goalkeeper Jerseys & Gloves — Padded Kits | Zarko",
    seoDescription: "Custom goalkeeper jerseys, padded shorts and German-latex gloves for youth, high school and club keepers. Free 12-hour mockup, DDP delivery to the USA.",
    seoKeywords: "custom goalkeeper jerseys, custom goalkeeper kits, soccer goalkeeper gloves, padded goalkeeper jerseys, IFAB Law 4 goalkeeper uniforms",
    technicalSpecs: {
      fabric: "180-220 GSM High-Tensile Interlock with Ergonomic High-Density EVA Foam Padding",
      printing: "4K Full digital dye-sublimation with neon and high-vis Pantone options",
      compliance: "IFAB Law 4 & NFHS soccer uniform rules compliant",
      moq: "15 sets per design (or bundled with field player orders)",
      shipping: "Express door-to-door delivery within 3-5 business days to US/Canada",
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
    seoTitle: "Custom Volleyball Uniforms & Libero Match Sets | Zarko",
    seoDescription: "What volleyball apparel provides maximum flexibility and breathability? Explore direct manufacturer custom volleyball jerseys, spandex shorts & libero sets. DDP USA delivery.",
    seoKeywords: "what volleyball apparel provides maximum flexibility and breathability, volleyball clothing manufacturers, volleyball apparel manufacturer, custom volleyball uniforms, wholesale volleyball jerseys, volleyball jersey manufacturer, sublimated volleyball apparel",
    technicalSpecs: {
      fabric: "190-220 GSM Premium Elastane-Polyester Blend with 4-Way Multi-Directional Stretch",
      printing: "4K fade-resistant dye sublimation",
      compliance: "USAV and NFHS volleyball uniform compliant",
      moq: "15 sets per design",
      shipping: "Direct factory express shipping worldwide (3-5 days to USA)",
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
    seoTitle: "Custom Baseball Uniforms & Full-Button Jerseys | Zarko",
    seoDescription: "Custom baseball jerseys & full-button uniform sets for youth, travel ball & high school teams. Sublimation or tackle twill, free mockup, DDP USA delivery.",
    seoKeywords: "custom baseball jerseys, wholesale baseball uniforms, baseball jersey manufacturer, sublimated baseball uniforms USA",
    technicalSpecs: {
      fabric: "250-280 GSM Heavy-Duty Double-Knit Polyester",
      printing: "Tackle twill, custom embroidery, or dye-sublimation",
      compliance: "USSSA and high school baseball compliance guidelines",
      moq: "15 pieces per style",
      shipping: "3-5 business days express delivery to US/Canada",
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
    heroDescription: 'Ergonomic, lightweight fastpitch softball uniforms and sublimated team jerseys tailored for pitching mobility, dirt slide protection, and high school tournament competition.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Softball Uniforms & Fastpitch Team Kits | Zarko",
    seoDescription: "Wholesale custom fastpitch softball jerseys & uniform sets for high school, travel ball, 8U-14U teams & tournament clubs. Sublimated jerseys & sliding pants. Fast DDP USA delivery!",
    seoKeywords: "fastpitch uniforms, softball uniforms manhattan ny, wholesale softball jerseys, fastpitch softball team uniforms, high school softball uniforms, 8u softball uniforms, softball sportswear manufacturer, bulk softball jerseys, 25 softball uniforms, fastpitch softball jersey, custom design softball uniforms",
    technicalSpecs: {
      fabric: "180-220 GSM High-Flex Moisture-Wicking Dry-Fit Polyester & Reinforced Sliding Mesh",
      printing: "4K full digital dye-sublimation (fade/crack-proof) or multi-layer tackle-twill embroidery",
      compliance: "USA Softball, NFHS & NCAA fastpitch regulations compliant",
      moq: "15-25 sets per design (custom roster packages with player names & numbers)",
      shipping: "Direct door-to-door express air delivery to USA (New York, California, Texas & all 50 states)",
      sizing: "Youth 8U, 10U, 12U, 14U & Women's Adult XS-4XL (Female-specific athletic tailored cut)"
    },
    featured: {
      name: 'Fastpitch Elite Tournament Jersey & Sliding Pant Set',
      image: '/images/sports/softball.webp',
      description: 'Moisture-wicking, flexible softball uniforms with professional piping, two-button or full-button plackets, and double-layer sliding knee panels.',
      details: [
        'Lightweight, high-flex dry-fit performance fabric (200 GSM)',
        'Tailored specifically for High School varsity & youth 8U / 10U / 12U fastpitch teams',
        'Complete 15-25 set team uniform packages with matching sliding pants & caps',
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
    heroDescription: 'Heavyweight, oversized jerseys built to wear over protective padding while ensuring full range of motion.',
    gradient: defaultGradient,
    accent: { ...defaultAccent },
    seoTitle: "Custom Ice Hockey Jerseys & Team Uniforms Wholesale | Zarko",
    seoDescription: "Order premium heavyweight custom ice hockey jerseys wholesale direct from factory. Double-layer elbows, heavy knit polyester, low MOQ.",
    seoKeywords: "custom ice hockey jerseys, wholesale hockey jerseys, hockey uniform manufacturer, sublimated hockey jerseys USA",
    technicalSpecs: {
      fabric: "220-250 GSM Heavyweight Pro-Knit Polyester",
      printing: "Full 4K sublimation or tackle-twill embroidery",
      compliance: "USA Hockey uniform dimensions and padding specifications",
      moq: "15 pieces per style",
      shipping: "Express shipping within 3-5 business days to US/Canada",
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
    seoTitle: "Custom Lacrosse Uniforms & Pinnies — Reversible Kits | Zarko",
    seoDescription: "Direct factory manufacturer of custom lacrosse jerseys, shorts, skorts, and reversible pinnies for USA high schools, colleges, and clubs. Low 15-set MOQ.",
    seoKeywords: "custom lacrosse uniforms, wholesale lacrosse jerseys, sublimated lacrosse pinnies, women lacrosse skorts, men lacrosse shorts, USA lacrosse apparel manufacturer",
    technicalSpecs: {
      fabric: "160-220 GSM Breathable Pinhole Mesh & 4-Way Stretch Interlock",
      printing: "High-definition full digital dye-sublimation with Japanese inks",
      compliance: "USA Lacrosse & NFHS equipment clearance compliant",
      moq: "15 sets per design",
      shipping: "Door-to-Door DDP Air Express (4-6 business days to USA/Canada)",
      sizing: "Youth S-XL and Adult XS-4XL (Athletic pad-compatible cuts)"
    },
    featured: {
      name: 'Pro Lacrosse Championship Game Uniform',
      image: '/uploads/products/lacrosse/jerseys/1.jpg',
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
    seoTitle: "Custom Streetwear & Activewear Manufacturer Wholesale | Zarko",
    seoDescription: "OEM private label manufacturer of heavyweight French terry hoodies, sweatshirts, polo shirts, tracksuits, and activewear for USA brands and sports clubs.",
    seoKeywords: "custom hoodies manufacturer Sialkot, wholesale streetwear supplier, private label tracksuits, custom embroidered sweatshirts, athletic polo shirts wholesale",
    technicalSpecs: {
      fabric: "300-380 GSM Heavyweight Cotton/Poly Fleece, French Terry & Pique Poly",
      printing: "Screen printing, 3D puff embroidery, high-density silicone & sublimation",
      compliance: "OEKO-TEX Standard 100 eco-friendly certified dyes",
      moq: "15 pieces per style",
      shipping: "Door-to-Door DDP Air Express (4-6 business days to USA/Canada)",
      sizing: "Unisex XS to 4XL (Oversized, regular, and slim athletic fits available)"
    },
    featured: {
      name: 'Heavyweight French Terry Streetwear Hoodie',
      image: '/uploads/products/streetwear/hoodies/1.jpg',
      description: 'Constructed from luxurious 380 GSM combed cotton-rich fleece with a double-layered structured hood, front kangaroo pocket, and heavy 2x2 lycra ribbing.',
      details: [
        '380 GSM ultra-heavyweight combed cotton fleece',
        'Double-layered structured hood without synthetic drawcord fraying',
        'Drop-shoulder modern athletic streetwear silhouette',
        'Pre-shrunk premium yarn to prevent post-wash shrinkage',
        'Available with 3D high-density embroidery, screen print, or silicone patch',
        'Low 15-piece factory direct MOQ with rapid international dispatch'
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
    seoTitle: "Custom Esports Jerseys & Gaming Teamwear — Pro Fit | Zarko",
    seoDescription: "Order factory-direct custom esports jerseys, gaming hoodies, and competitive teamwear. Low 15-piece MOQ, custom gamertags, sponsor branding, and express USA delivery.",
    seoKeywords: "custom esports jerseys, custom gaming jerseys, esports jersey manufacturer, custom gamer hoodies, sublimated esports teamwear, custom twitch streamer jerseys, competitive gaming apparel",
    technicalSpecs: {
      fabric: "160 GSM Ultra-Lightweight Breathable Micro-Mesh with Anti-Snag Weave",
      printing: "4K Full Italian dye-sublimation with ultra-vibrant Pantone color infusion",
      compliance: "Global tournament and streaming standard ergonomics (seated cut)",
      moq: "15 sets per design",
      shipping: "Door-to-Door DDP Air Express (4-6 business days to USA/Canada)",
      sizing: "Youth S to Adult 5XL"
    },
    featured: {
      name: 'Pro Championship Esports Match Jersey',
      image: '/images/hero_gym.webp',
      description: 'Engineered specifically for pro gaming athletes. Features anti-friction ergonomic shoulder seams, moisture-wicking cooling airflow mesh, and dedicated sponsor logo areas.',
      details: [
        '160 GSM high-density cooling micro-interlock fabric',
        'Custom gamertags, player real names, and national flags included',
        'Dedicated high-visibility chest, sleeve, and back sponsor panels',
        'Ergonomic seated-forward torso cut prevents fabric bunching',
        'V-neck or athletic crew collar options with reinforced taping',
        'Free 12-hour 3D digital mockup proofs with unlimited revisions'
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
    seoTitle: "Custom Flag Football Uniforms & 7v7 Tournament Sets | Zarko",
    seoDescription: "Custom flag football jerseys & 7v7 tournament uniforms for youth, girls, and adult leagues. Zero-snag fitted cuts, sublimated graphics, low 15-set MOQ, and fast DDP USA delivery.",
    seoKeywords: "custom flag football uniforms, 7v7 football jerseys, custom flag football jerseys, girls flag football uniforms, non-contact football uniforms, sublimated 7v7 gear wholesale",
    technicalSpecs: {
      fabric: "180-220 GSM High-Stretch Micro-Poly Interlock with Spandex Flex Panels",
      printing: "Edge-to-edge 4K dye-sublimation with permanent color infusion",
      compliance: "US Flag & Touch Football League regulations compliant",
      moq: "15 sets per design",
      shipping: "Door-to-Door DDP Air Express (4-6 business days to USA/Canada)",
      sizing: "Youth XS to Adult 4XL (Girls, Women's & Men's cuts available)"
    },
    featured: {
      name: 'Elite 7v7 Tournament Flag Football Uniform Set',
      image: '/images/hero_football.webp',
      description: 'Streamlined zero-snag design prevents defenders from accidentally grabbing the jersey while pulling flags. Paired with lightweight pocketless performance game shorts.',
      details: [
        '180 GSM athletic interlock with 4-way stretch shoulder zones',
        'Fitted tuck-in or cropped length tailored specifically for flag belts',
        'Pocketless game shorts compliant with official tournament flag rules',
        'Anti-microbial and rapid moisture-expelling yarn treatment',
        'Full custom team roster names and contrasting numbers included',
        'Low 15-set factory MOQ direct from Sialkot manufacturing hub'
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
    seoTitle: "Custom Field Hockey Uniforms & Skorts — Breathable Kits | Zarko",
    seoDescription: "Custom field hockey jerseys, racerbacks & match skorts for high school and college teams. 180 GSM moisture-wicking fabrics, low 15-set MOQ, and express DDP USA delivery.",
    seoKeywords: "custom field hockey uniforms, field hockey jerseys wholesale, custom field hockey skorts, high school field hockey teamwear, sublimated field hockey kits",
    technicalSpecs: {
      fabric: "180 GSM High-Filament Performance Polyester with 220 GSM Spandex Inner Short",
      printing: "Full dye-sublimation with eco-friendly Italian certified inks",
      compliance: "NFHS and NCAA field hockey uniform rule compliant",
      moq: "15 sets per design",
      shipping: "Door-to-Door DDP Air Express (4-6 business days to USA/Canada)",
      sizing: "Youth S to Adult 3XL (Fitted women's and girls' sizing)"
    },
    featured: {
      name: 'Championship Field Hockey Match Kit & Skort',
      image: '/images/sports/ice-hockey.webp',
      description: 'Built for intense lateral agility and all-weather stick play. Lightweight moisture-wicking racerback top paired with an ergonomic 2-in-1 performance skort.',
      details: [
        '180 GSM breathable polyester mesh with anti-chafe flatlock seams',
        'Matched performance skort with built-in compression spandex under-short',
        'Full custom sublimation for crest, player names, and legal NFHS numbers',
        'UPF 40+ UV sun protection for outdoor turf and grass matches',
        'Free 12-hour 3D digital mockup before production',
        'Delivered door-to-door with all customs duties pre-paid (DDP)'
      ],
      sizes: ['YS', 'YM', 'YL', 'S', 'M', 'L', 'XL', '2XL']
    },
    products: []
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


