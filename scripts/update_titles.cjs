const fs = require('fs');

// Exact 64-char max titles for all prerender.js routes
const TITLE_MAP = {
  '/about': 'About Zarko Sportswear — Custom Team Uniforms Manufacturer', // 58
  '/contact': 'Contact Zarko Sportswear — Custom Uniform Quote in 2-4 Hours', // 60
  '/custom': 'Start Custom Uniform Order | Factory Direct Teamwear USA', // 56
  '/builder': '3D Custom Sports Jersey & Uniform Builder USA | Zarko', // 53
  '/builder/models': '3D Custom Uniform Templates & Catalog USA | Zarko Sportswear', // 61
  '/blogs': 'Custom Sportswear Blog — Uniform Guides & Cost Breakdown | Zarko', // 64
  '/blogs/why-custom-sportswear-is-essential-for-modern-teams-1': 'Why Custom Sportswear is Essential for Modern Teams | Zarko', // 60
  '/blogs/how-to-choose-the-best-custom-wrestling-gear-for-your-team': 'How to Choose the Best Custom Wrestling Gear | Zarko Sportswear', // 64
  '/blogs/custom-team-uniform-cost-guide-2026': 'Custom Uniform Cost Guide 2026: Factory-Direct Pricing | Zarko', // 62
  '/blogs/how-zarko-sportswear-delivers-factory': 'Custom Sportswear USA: How Zarko Delivers Factory Direct', // 56
  '/privacy-policy': 'Privacy Policy | Zarko Sportswear USA', // 37
  '/terms': 'Terms of Service | Zarko Sportswear USA', // 39
  '/custom-football-uniforms': 'Custom Football Uniforms — Heavy Dazzle & Pad Pants | Zarko', // 59
  '/football': 'Custom Football Uniforms — Heavy Dazzle & Pad Pants | Zarko', // 59
  '/custom-baseball-uniforms': 'Custom Baseball Uniforms & Full-Button Jerseys | Zarko', // 54
  '/baseball': 'Custom Baseball Uniforms & Full-Button Jerseys | Zarko', // 54
  '/custom-wrestling-singlets': 'Custom Wrestling Singlets & Gear — 280 GSM Lycra | Zarko', // 56
  '/wrestling': 'Custom Wrestling Singlets & Gear — 280 GSM Lycra | Zarko', // 56
  '/custom-cricket-uniforms': 'Custom Cricket Uniforms & Sublimated Kits — T20 Whites | Zarko', // 62
  '/cricket': 'Custom Cricket Uniforms & Sublimated Kits — T20 Whites | Zarko', // 62
  '/custom-basketball-uniforms': 'Custom Basketball Uniforms & Reversible Sets | Zarko', // 52
  '/basketball': 'Custom Basketball Uniforms & Reversible Sets | Zarko', // 52
  '/custom-rugby-uniforms': 'Custom Rugby Uniforms & Reinforced Jerseys — 320 GSM | Zarko', // 60
  '/rugby': 'Custom Rugby Uniforms & Reinforced Jerseys — 320 GSM | Zarko', // 60
  '/custom-tennis-apparel': 'Custom Tennis Apparel & Teamwear — UV Protection | Zarko', // 56
  '/tennis': 'Custom Tennis Apparel & Teamwear — UV Protection | Zarko', // 56
  '/custom-running-apparel': 'Custom Running Apparel & Cross-Country Singlets | Zarko', // 55
  '/running': 'Custom Running Apparel & Cross-Country Singlets | Zarko', // 55
  '/custom-gym-fitness-wear': 'Custom Gym Wear & Fitness Activewear — OEM Private Label | Zarko', // 64
  '/custom-softball-uniforms': 'Custom Softball Uniforms & Fastpitch Team Kits | Zarko', // 54
  '/softball': 'Custom Softball Uniforms & Fastpitch Team Kits | Zarko', // 54
  '/custom-soccer-uniforms': 'Custom Soccer Jerseys & Uniforms — 160 GSM Dri-FIT Kits | Zarko', // 63
  '/soccer': 'Custom Soccer Jerseys & Uniforms — 160 GSM Dri-FIT Kits | Zarko', // 63
  '/custom-goalkeeper-uniforms': 'Custom Goalkeeper Jerseys & Gloves — Padded Kits | Zarko', // 56
  '/custom-volleyball-uniforms': 'Custom Volleyball Uniforms & Libero Match Sets | Zarko', // 54
  '/volleyball': 'Custom Volleyball Uniforms & Libero Match Sets | Zarko', // 54
  '/custom-ice-hockey-uniforms': 'Custom Ice Hockey Jerseys & Uniforms — 260 GSM Knit | Zarko', // 59
  '/ice-hockey': 'Custom Ice Hockey Jerseys & Uniforms — 260 GSM Knit | Zarko', // 59
  '/shoes': 'Custom Sports Shoes & Athletic Turf Footwear USA | Zarko', // 56
  '/custom-sports-gloves': 'Custom Sports Gloves & Goalkeeper Gear USA | Zarko Sportswear', // 61
  '/gloves': 'Custom Sports Gloves & Goalkeeper Gear USA | Zarko Sportswear', // 61
  '/custom-sports-caps-headwear': 'Custom Team Caps & Sports Headwear USA | Zarko Sportswear', // 57
  '/caps': 'Custom Team Caps & Sports Headwear USA | Zarko Sportswear', // 57
  '/custom-sports-gear-bags': 'Custom Sports Bags & Team Duffels USA | Zarko Sportswear', // 56
  '/bags': 'Custom Sports Bags & Team Duffels USA | Zarko Sportswear', // 56
  '/custom-lacrosse-uniforms': 'Custom Lacrosse Uniforms & Pinnies — Reversible Kits | Zarko', // 60
  '/custom-streetwear-apparel': 'Custom Streetwear & Activewear Manufacturer Wholesale | Zarko', // 62
  '/custom-esports-uniforms': 'Custom Esports Jerseys & Gaming Teamwear — Pro Fit | Zarko', // 58
  '/custom-flag-football-uniforms': 'Custom Flag Football Uniforms & 7v7 Tournament Sets | Zarko', // 60
  '/custom-field-hockey-uniforms': 'Custom Field Hockey Uniforms & Skorts — Breathable Kits | Zarko', // 64
};

// Check lengths
for (const [r, t] of Object.entries(TITLE_MAP)) {
  if (t.length > 64) {
    console.error(`ERROR: Title exceeds 64 chars! (${t.length}) ${r}: "${t}"`);
    process.exit(1);
  }
}
console.log('All TITLE_MAP entries are valid and <= 64 characters!');

// Update prerender.js
let prerenderCode = fs.readFileSync('prerender.js', 'utf8');
for (const [r, t] of Object.entries(TITLE_MAP)) {
  // Regex to match the title under this route block
  const routeEscaped = r.replace(/\//g, '\\/');
  const regex = new RegExp(`('${routeEscaped}':\\s*\\{[\\s\\S]*?title:\\s*)'[^']+'`, 'g');
  if (regex.test(prerenderCode)) {
    prerenderCode = prerenderCode.replace(regex, `$1'${t}'`);
  }
}
fs.writeFileSync('prerender.js', prerenderCode, 'utf8');
console.log('prerender.js updated successfully!');

// Also update categories.js seoTitles
let catCode = fs.readFileSync('src/data/categories.js', 'utf8');
const CAT_TITLE_MAP = {
  football: 'Custom Football Uniforms — Heavy Dazzle & Pad Pants | Zarko',
  baseball: 'Custom Baseball Uniforms & Full-Button Jerseys | Zarko',
  basketball: 'Custom Basketball Uniforms & Reversible Sets | Zarko',
  wrestling: 'Custom Wrestling Singlets & Gear — 280 GSM Lycra | Zarko',
  cricket: 'Custom Cricket Uniforms & Sublimated Kits — T20 Whites | Zarko',
  rugby: 'Custom Rugby Uniforms & Reinforced Jerseys — 320 GSM | Zarko',
  tennis: 'Custom Tennis Apparel & Teamwear — UV Protection | Zarko',
  running: 'Custom Running Apparel & Cross-Country Singlets | Zarko',
  gym: 'Custom Gym Wear & Fitness Activewear — OEM Private Label | Zarko',
  soccer: 'Custom Soccer Jerseys & Uniforms — 160 GSM Dri-FIT Kits | Zarko',
  goalkeeper: 'Custom Goalkeeper Jerseys & Gloves — Padded Kits | Zarko',
  volleyball: 'Custom Volleyball Uniforms & Libero Match Sets | Zarko',
  softball: 'Custom Softball Uniforms & Fastpitch Team Kits | Zarko',
  lacrosse: 'Custom Lacrosse Uniforms & Pinnies — Reversible Kits | Zarko',
  streetwear: 'Custom Streetwear & Activewear Manufacturer Wholesale | Zarko',
  shoes: 'Custom Sports Shoes & Athletic Turf Footwear USA | Zarko',
  gloves: 'Custom Sports Gloves & Goalkeeper Gear USA | Zarko Sportswear',
  caps: 'Custom Team Caps & Sports Headwear USA | Zarko Sportswear',
  bags: 'Custom Sports Bags & Team Duffels USA | Zarko Sportswear',
  hockey: 'Custom Ice Hockey Jerseys & Uniforms — 260 GSM Knit | Zarko'
};

for (const [k, t] of Object.entries(CAT_TITLE_MAP)) {
  const reg = new RegExp(`(${k}:\\s*\\{[\\s\\S]*?seoTitle:\\s*)["'][^"']+["']`, 'g');
  if (reg.test(catCode)) {
    catCode = catCode.replace(reg, `$1"${t}"`);
  }
}
fs.writeFileSync('src/data/categories.js', catCode, 'utf8');
console.log('src/data/categories.js updated successfully!');
