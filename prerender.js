import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SPORT_CATEGORY_MAP, buildProductSlug } from './src/utils/seo-urls.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.join(__dirname, 'dist');
const PUBLIC_DIR = path.join(__dirname, 'public');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');
const CATALOG_PRODUCTS_PATH = path.join(__dirname, 'src', 'data', 'catalog-products.data.json');
const BASE_URL = 'https://www.zarkosportswear.com';
const TODAY_ISO = '2026-12-19T00:00:00+05:00';

function escapeAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatProductTitle(name) {
  const clean = (name || 'Custom Team Uniform').trim();
  const trimmed = clean.length > 58 ? clean.slice(0, 58).trim() : clean;
  return `${trimmed} | ZARKO`;
}

function formatProductDescription(name, fromLabel = '') {
  const clean = (name || 'custom team uniform').trim().toLowerCase();
  const priceSnippet = fromLabel ? ` ${fromLabel} all-inclusive,` : '';
  const base = `Order ${clean} from Sialkot.${priceSnippet} MOQ 10 sets or pieces, free mockup within 12 hours & free 4–7 day express duty-paid shipping.`;
  return base.length > 160 ? `${base.slice(0, 157).trim()}...` : base;
}

const routesData = {
  '/about': {
    title: 'About Zarko Sportswear — Sialkot Teamwear Factory',
    description: 'Learn how Zarko Sportswear manufactures custom team uniforms in Sialkot with in-house sublimation, seam QC, and direct shipping to USA clubs.',
    canonical: `${BASE_URL}/about`,
    h1: 'About Zarko Sportswear — Made in Sialkot',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/contact': {
    title: 'Contact Zarko Sportswear — Factory Quote Desk',
    description: 'Message Zarko Sportswear on WhatsApp or email for custom uniform pricing, MOQ 10 sets or pieces, and free mockup within 12 hours direct from Sialkot.',
    canonical: `${BASE_URL}/contact`,
    h1: 'Contact Our Uniform Manufacturing Desk',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom': {
    title: 'Custom Team Uniforms USA | MOQ 10 Sets, Free Mockup | Zarko',
    description: 'Order custom team uniforms made for USA schools and clubs. MOQ 10 sets, free mockup in 12 hours, factory direct pricing and duty paid USA delivery.',
    canonical: `${BASE_URL}/custom`,
    h1: 'Custom Team Uniforms Made for USA Schools and Clubs',
    priority: '1.00',
    changefreq: 'daily',
  },
  '/sportswear-fabrics': {
    title: 'Sportswear Fabrics & GSM Specs | ZARKO Sportswear',
    description: 'Explore athletic fabric weights from 150 GSM micro-mesh to 320 GSM poly-elastane used in Zarko Sportswear uniforms, with seam and stretch specs.',
    canonical: `${BASE_URL}/sportswear-fabrics`,
    h1: 'Sportswear Fabrics, GSM Weights & Seam Specs',
    priority: '0.90',
    changefreq: 'weekly',
  },
  '/sublimation-sportswear': {
    title: 'Full-Dye Sublimation Sportswear | ZARKO Sportswear',
    description: "Learn how Zarko's 4K full-dye sublimation infuses team colours, crests, and numbers directly into athletic fabrics without cracking or peeling.",
    canonical: `${BASE_URL}/sublimation-sportswear`,
    h1: '4K Full-Dye Sublimation Sportswear Printing',
    priority: '0.90',
    changefreq: 'weekly',
  },
  '/builder': {
    title: 'Design Your Own Custom Uniform | Free Mockup | Zarko',
    description: 'Design your own custom uniform online, then get a free mockup in 12 hours. MOQ 10 sets, factory direct pricing and duty paid delivery across the USA.',
    canonical: `${BASE_URL}/builder`,
    h1: 'Design Your Own Custom Uniform Online',
    priority: '0.40',
    changefreq: 'weekly',
  },
  '/builder/models': {
    title: '3D Uniform Templates & Model Catalog | ZARKO',
    description: 'Browse base 3D uniform templates for soccer, football, basketball, wrestling, and baseball. Customize any cut in real-time 3D before ordering.',
    canonical: `${BASE_URL}/builder/models`,
    h1: '3D Sports Uniform Templates & Base Models',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/blogs': {
    title: 'Custom Sportswear Guides & Resources | ZARKO',
    description: 'Practical guides on athletic sportswear fabrics, dye-sublimation printing, NFHS uniform compliance rules, sizing charts, and teamwear pricing.',
    canonical: `${BASE_URL}/blogs`,
    h1: 'Custom Sportswear Buying & Spec Guides',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/blogs/why-custom-sportswear-is-essential-for-modern-teams-1': {
    title: 'Why Custom Sportswear Matters for Teams | ZARKO',
    description: 'How moisture-wicking polyester fabrics, consistent team colours, and durable flatlock seams support athletic performance across school and club teams.',
    canonical: `${BASE_URL}/blogs/why-custom-sportswear-is-essential-for-modern-teams-1`,
    h1: 'Why Custom Sportswear Matters for Modern Teams',
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/blogs/how-to-choose-the-best-custom-wrestling-gear-for-your-team': {
    title: 'How to Choose Custom Wrestling Gear | ZARKO',
    description: 'Practical guide to choosing custom wrestling singlets and 2-piece sets: 280 GSM lycra compression, NFHS rules, flatlock seams, and leg grippers.',
    canonical: `${BASE_URL}/blogs/how-to-choose-the-best-custom-wrestling-gear-for-your-team`,
    h1: 'How to Choose the Best Custom Wrestling Gear for Your Team',
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/blogs/basketball-uniform-cost-for-local-teams': {
    title: 'Average Cost of Basketball Uniforms for Teams | ZARKO',
    description: 'Compare 6-tier basketball uniform costs: uniform sets from $20.19, reversible sets from $26.49, MOQ 10 sets or pieces & free express duty-paid shipping.',
    canonical: `${BASE_URL}/blogs/basketball-uniform-cost-for-local-teams`,
    h1: 'Average Cost of Basketball Uniforms for Local Teams',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/custom-team-uniform-cost-guide-2026': {
    title: 'Custom Team Uniform Cost Guide 2026 | ZARKO',
    description: 'Transparent 6-tier custom team uniform pricing from Sialkot: MOQ 10 sets or pieces, all-inclusive fabric, decoration, free express shipping & duty paid.',
    canonical: `${BASE_URL}/blogs/custom-team-uniform-cost-guide-2026`,
    h1: 'Custom Team Uniform Cost Guide 2026',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/how-zarko-sportswear-delivers-factory': {
    title: 'How Zarko Delivers Factory Direct | ZARKO',
    description: 'Inside Zarko Sportswear manufacturing in Sialkot: free mockup within 12 hours, 10d samples, 15–25d bulk production, MOQ 10 sets or pieces & free 4–7 day express shipping.',
    canonical: `${BASE_URL}/blogs/how-zarko-sportswear-delivers-factory`,
    h1: 'How Zarko Sportswear Delivers Factory Direct',
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/blogs/custom-sportswear-fabrics-gsm-weights-guide': {
    title: 'Custom Sportswear Fabrics & GSM Weights Guide | ZARKO',
    description: 'Compare 150–380 GSM sportswear fabrics: air mesh, interlock, pro dazzle, compression lycra & rugby poly-elastane for sublimation vs cut & sew.',
    canonical: `${BASE_URL}/blogs/custom-sportswear-fabrics-gsm-weights-guide`,
    h1: 'Complete Guide to Custom Sportswear Fabrics & GSM Weights',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/order-custom-team-uniforms-sialkot-to-usa': {
    title: 'Order Custom Uniforms Sialkot to USA Guide | ZARKO',
    description: 'Complete buyer guide to ordering uniforms from Sialkot to New York, Texas, California & Florida: 12-hour mockups, 10d samples & free express duty-paid delivery.',
    canonical: `${BASE_URL}/blogs/order-custom-team-uniforms-sialkot-to-usa`,
    h1: 'How to Order Custom Team Uniforms from Sialkot to USA',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/sublimation-vs-tackle-twill-vs-screen-printing': {
    title: 'Sublimation vs Tackle Twill vs Screen Printing | ZARKO',
    description: 'Compare 4K full-dye sublimation, stitched tackle twill & screen printing for basketball, football & ice hockey uniforms. Zero setup fees.',
    canonical: `${BASE_URL}/blogs/sublimation-vs-tackle-twill-vs-screen-printing`,
    h1: 'Sublimation vs. Tackle Twill vs. Screen Printing for Jerseys',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/youth-club-uniform-sizing-chart-roster-guide': {
    title: '2026 Youth & Club Uniform Sizing Guide | ZARKO',
    description: 'North American Youth YXS–YXL & Adult XS–5XL uniform measurement guide for coaches submitting player rosters with MOQ 10 sets or pieces.',
    canonical: `${BASE_URL}/blogs/youth-club-uniform-sizing-chart-roster-guide`,
    h1: '2026 Youth & Club Uniform Sizing Chart & Roster Guide',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/launch-private-label-activewear-no-minimum': {
    title: 'Launch Private Label Activewear MOQ 10 sets | ZARKO',
    description: 'Start your own gym wear or activewear brand direct from Sialkot with MOQ 10 sets or pieces, 10-day custom samples & woven neck labels.',
    canonical: `${BASE_URL}/blogs/launch-private-label-activewear-no-minimum`,
    h1: 'How Clothing Startups Launch Private Label Activewear with MOQ 10 sets',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/rugby-jerseys-reinforced-shoulders-guide': {
    title: 'Rugby Jerseys Reinforced Shoulders Guide | ZARKO',
    description: 'Why USA rugby clubs choose 280–320 GSM rugby jerseys with reinforced shoulders and triple-needle seams. MOQ 10 sets, free mockup 12 hours, duty paid USA.',
    canonical: `${BASE_URL}/blogs/rugby-jerseys-reinforced-shoulders-guide`,
    h1: 'Rugby Jerseys with Reinforced Shoulders: Fabric & Stitching Guide',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/custom-wrestling-singlets-usa-teams-guide': {
    title: 'Custom Wrestling Singlets USA Team Guide | ZARKO',
    description: 'Choose custom wrestling singlets for USA schools and clubs: 280 GSM stretch lycra, flatlock seams, silicone leg grippers, MOQ 10 pieces & free 12h mockup.',
    canonical: `${BASE_URL}/blogs/custom-wrestling-singlets-usa-teams-guide`,
    h1: 'Custom Wrestling Singlets for USA Teams: Fabric, Fit & Sizing Guide',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/custom-uniform-moq-10-delivery-time-usa': {
    title: 'MOQ 10 Custom Uniforms & USA Delivery Time | ZARKO',
    description: 'Exact timeline for MOQ 10 custom team uniforms from Sialkot to USA: free mockup in 12 hours, 10d sample, 15–25d bulk & 4–7d duty paid express delivery.',
    canonical: `${BASE_URL}/blogs/custom-uniform-moq-10-delivery-time-usa`,
    h1: 'MOQ 10 Custom Uniforms: Mockup, Production & USA Delivery Timeline',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/reversible-basketball-jerseys-bulk-guide': {
    title: 'Reversible Basketball Jerseys Bulk Guide | ZARKO',
    description: 'Order custom reversible basketball jerseys in bulk for AAU, schools, and clubs. Dual-layer opaque mesh, MOQ 10 sets, free mockup 12 hours, duty paid USA.',
    canonical: `${BASE_URL}/blogs/reversible-basketball-jerseys-bulk-guide`,
    h1: 'Reversible Basketball Jerseys in Bulk: Dual-Layer Fabric & Ordering Guide',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/custom-american-football-uniforms-buyer-guide': {
    title: 'Custom American Football Uniforms Guide | ZARKO',
    description: 'Buyer guide for custom American football uniforms: shoulder pad clearance, 260 GSM cowls, 7-pad pants, MOQ 10 sets, free 12h mockup & duty paid USA.',
    canonical: `${BASE_URL}/blogs/custom-american-football-uniforms-buyer-guide`,
    h1: 'Custom American Football Uniforms: Padded Jerseys, Pants & Sizing Guide',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/custom-fastpitch-softball-uniforms-girls-women-guide': {
    title: 'Custom Fastpitch Softball Uniforms Guide | ZARKO',
    description: 'Order custom fastpitch softball uniforms built for girls and women: jerseys, pants, socks, MOQ 10 sets, free mockup in 12 hours & duty paid USA delivery.',
    canonical: `${BASE_URL}/blogs/custom-fastpitch-softball-uniforms-girls-women-guide`,
    h1: 'Custom Fastpitch Softball Uniforms: Girls & Women Sizing & Style Guide',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/custom-baseball-uniforms-youth-league-guide': {
    title: 'Custom Baseball Uniforms Youth League Guide | ZARKO',
    description: 'Order custom baseball uniforms for USA schools and youth leagues: button-up vs pullover jerseys, pants, caps, MOQ 10 sets, free 12h mockup & duty paid USA.',
    canonical: `${BASE_URL}/blogs/custom-baseball-uniforms-youth-league-guide`,
    h1: 'Custom Baseball Uniforms Guide: Button-Up vs Pullover & Youth Leagues',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/custom-soccer-uniforms-clubs-schools-guide': {
    title: 'Custom Soccer Uniforms Clubs & Schools Guide | ZARKO',
    description: 'Order matched home, away, and keeper custom soccer uniforms for USA clubs and schools. 150–160 GSM interlock, MOQ 10 sets, free 12h mockup & duty paid USA.',
    canonical: `${BASE_URL}/blogs/custom-soccer-uniforms-clubs-schools-guide`,
    h1: 'Custom Soccer Uniforms for Clubs & Schools: Kits, Fabrics & Dye Lots',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/custom-volleyball-uniforms-libero-rules-guide': {
    title: 'Custom Volleyball Uniforms & Libero Guide | ZARKO',
    description: 'Order custom volleyball uniforms with contrasting libero jerseys for USA schools and clubs. MOQ 10 sets, free mockup 12 hours, duty paid USA delivery.',
    canonical: `${BASE_URL}/blogs/custom-volleyball-uniforms-libero-rules-guide`,
    h1: 'Custom Volleyball Uniforms & Contrasting Libero Jersey Guide',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/custom-cricket-uniforms-colored-white-kits-guide': {
    title: 'Custom Cricket Uniforms Colored & White Guide | ZARKO',
    description: 'Order custom cricket uniforms for USA clubs and leagues: T20 colored kits, traditional white kits, sponsor logos, MOQ 10 sets, free 12h mockup & duty paid.',
    canonical: `${BASE_URL}/blogs/custom-cricket-uniforms-colored-white-kits-guide`,
    h1: 'Custom Cricket Uniforms: T20 Colored vs Traditional White Kits Guide',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/builder/basketball': {
    title: '3D Basketball Uniform Builder & Jersey Designer | ZARKO',
    description: 'Design your own custom basketball jerseys in 3D online. Choose mesh colours, reversible trim & numbers. Sets from $20.19, MOQ 10 sets or pieces & free express delivery.',
    canonical: `${BASE_URL}/builder/basketball`,
    h1: '3D Custom Basketball Jersey Builder & Designer',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/builder/softball': {
    title: '3D Softball Uniform Builder & Jersey Customizer | ZARKO',
    description: 'Customize fastpitch softball racerbacks, two-button jerseys & sliding sets in 3D online. MOQ 10 sets or pieces, free mockup within 12 hours & free 4–7d express delivery.',
    canonical: `${BASE_URL}/builder/softball`,
    h1: '3D Fastpitch Softball Uniform Builder & Customizer',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/builder/football': {
    title: '3D Football Uniform Builder & Jersey Customizer | ZARKO',
    description: 'Design custom football jerseys and 7v7 flag kits in 3D online. Heavyweight pad-ready yokes, MOQ 10 sets or pieces & free express duty-paid delivery.',
    canonical: `${BASE_URL}/builder/football`,
    h1: '3D American Football Jersey Builder & Customizer',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/builder/soccer': {
    title: '3D Soccer Kit Builder & Uniform Customizer | ZARKO',
    description: 'Design sublimated custom soccer jerseys and club kits in 3D online. Kits from $17.16, MOQ 10 sets or pieces, free mockup within 12 hours & free 4–7d express shipping.',
    canonical: `${BASE_URL}/builder/soccer`,
    h1: '3D Custom Soccer Jersey Builder & Kit Designer',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/builder/rugby': {
    title: '3D Rugby Uniform Builder & Kit Customizer | ZARKO',
    description: 'Customize heavyweight 320 GSM rugby jerseys and team kits in 3D online. Reinforced yokes, MOQ 10 sets or pieces & free express duty-paid shipping.',
    canonical: `${BASE_URL}/builder/rugby`,
    h1: '3D Custom Rugby Uniform Builder & Jersey Creator',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-sportswear-new-york': {
    title: 'Custom Uniforms New York & Manhattan NY | ZARKO',
    description: 'Order custom softball, basketball & team uniforms in New York & Manhattan NY from Sialkot. MOQ 10 sets or pieces, 12-hour mockup & free 4–7d express shipping.',
    canonical: `${BASE_URL}/custom-sportswear-new-york`,
    h1: 'Custom Team Uniforms Delivered to New York & Manhattan NY',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-sportswear-texas': {
    title: 'Custom Team Uniforms Texas | MOQ 10 sets | ZARKO',
    description: 'Factory-direct custom football, baseball & soccer uniforms delivered duty-paid to Texas (Houston, Dallas, Austin). MOQ 10 sets or pieces & free 4–7d express shipping.',
    canonical: `${BASE_URL}/custom-sportswear-texas`,
    h1: 'Custom Team Uniforms Delivered to Texas',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-sportswear-california': {
    title: 'Custom Team Uniforms California | MOQ 10 sets | ZARKO',
    description: 'Custom soccer, wrestling & fastpitch uniforms delivered duty-paid to Los Angeles, San Diego & California schools. MOQ 10 sets or pieces & free express shipping.',
    canonical: `${BASE_URL}/custom-sportswear-california`,
    h1: 'Custom Team Uniforms Delivered to California',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-sportswear-florida': {
    title: 'Custom Team Uniforms Florida | MOQ 10 sets | ZARKO',
    description: 'Breathable sublimated uniforms shipped duty-paid to Miami, Orlando & Tampa clubs. MOQ 10 sets or pieces, free mockup within 12 hours & free 4–7d express shipping.',
    canonical: `${BASE_URL}/custom-sportswear-florida`,
    h1: 'Custom Team Uniforms Delivered to Florida',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-sportswear-illinois': {
    title: 'Custom Team Uniforms Illinois & Chicago | ZARKO',
    description: 'Custom basketball, football & ice hockey uniforms delivered duty-paid to Chicago and Illinois programs. MOQ 10 sets or pieces & free 4–7d express shipping.',
    canonical: `${BASE_URL}/custom-sportswear-illinois`,
    h1: 'Custom Team Uniforms Delivered to Illinois & Chicago',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | ZARKO Sportswear',
    description: 'Read how Zarko Sportswear collects, secures, and handles team artwork, player rosters, and customer contact information on quote orders.',
    canonical: `${BASE_URL}/privacy-policy`,
    h1: 'Privacy Policy',
    priority: '0.30',
    changefreq: 'monthly',
  },
  '/terms': {
    title: 'Terms of Service | ZARKO Sportswear',
    description: 'Review Zarko Sportswear order terms: MOQ 10 sets or pieces, free mockup within 12 hours, 10d sample, 15–25d bulk, 50/50 payment (<$500 upfront) & 30d quote validity.',
    canonical: `${BASE_URL}/terms`,
    h1: 'Terms of Service',
    priority: '0.30',
    changefreq: 'monthly',
  },
  '/products': {
    title: 'Custom Sportswear Products USA | MOQ 10, Free Mockup | Zarko',
    description: 'Browse custom uniforms and teamwear for USA teams in every sport. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid delivery.',
    canonical: `${BASE_URL}/products`,
    h1: 'Custom Sportswear Products for USA Teams',
    priority: '0.40',
    changefreq: 'weekly',
  },
  '/manufacturing': {
    title: 'Sportswear Manufacturing for USA Teams | Zarko Sportswear',
    description: 'See how Zarko manufactures custom sportswear in Sialkot for USA teams. MOQ 10 sets, free mockup in 12 hours, quality checks, duty paid USA delivery.',
    canonical: `${BASE_URL}/manufacturing`,
    h1: 'Custom Sportswear Manufacturing in Sialkot, Pakistan',
    priority: '0.40',
    changefreq: 'weekly',
  },
  '/shipping': {
    title: 'Free Express Shipping Worldwide (Duty Paid) | ZARKO',
    description: 'Free express shipping on every ZARKO order with MOQ 10 sets or pieces, duty paid (no surprise bill on delivery), and 4–7 day transit via DHL, FedEx or UPS across 50+ countries.',
    canonical: `${BASE_URL}/shipping`,
    h1: 'Free Express Duty-Paid Shipping Worldwide',
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/faq': {
    title: 'Frequently Asked Questions | MOQ 10, Pricing & Delivery | ZARKO',
    description: 'Answers on MOQ 10 sets or pieces, 6-tier all-inclusive USD pricing, free mockup within 12 hours, 10d samples, 15–25d bulk & free 4–7d express delivery.',
    canonical: `${BASE_URL}/faq`,
    h1: 'Teamwear Procurement & Ordering FAQ',
    priority: '0.75',
    changefreq: 'monthly',
  },

  // Canonical Sport Category Pages (Tier 1 priority 0.80)
  '/custom-soccer-uniforms': {
    title: 'Custom Soccer Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom soccer uniforms for USA schools, clubs and academies. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
    canonical: `${BASE_URL}/custom-soccer-uniforms`,
    h1: 'Custom Soccer Uniforms for USA Schools and Clubs',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-football-uniforms': {
    title: 'Custom Football Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom American football uniforms for USA schools and clubs. MOQ 10 sets, free mockup in 12 hours, factory direct pricing and duty paid USA delivery.',
    canonical: `${BASE_URL}/custom-football-uniforms`,
    h1: 'Custom American Football Uniforms for USA Teams',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-basketball-uniforms': {
    title: 'Custom Basketball Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom basketball uniforms and reversible jerseys for USA teams. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
    canonical: `${BASE_URL}/custom-basketball-uniforms`,
    h1: 'Custom Basketball Uniforms Manufacturer for USA Teams',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-rugby-uniforms': {
    title: 'Custom Rugby Jerseys Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom rugby jerseys with reinforced shoulders for USA clubs. MOQ 10 sets, free mockup in 12 hours, factory direct pricing and duty paid USA delivery.',
    canonical: `${BASE_URL}/custom-rugby-uniforms`,
    h1: 'Custom Rugby Jerseys for USA Clubs and Teams',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-wrestling-singlets': {
    title: 'Custom Wrestling Singlets Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom wrestling singlets for USA schools, clubs and teams. MOQ 10 pieces, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
    canonical: `${BASE_URL}/custom-wrestling-singlets`,
    h1: 'Custom Wrestling Singlets for USA Teams',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-cricket-uniforms': {
    title: 'Custom Cricket Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom cricket uniforms for USA clubs, leagues and academies. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
    canonical: `${BASE_URL}/custom-cricket-uniforms`,
    h1: 'Custom Cricket Uniforms for USA Clubs and Leagues',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-baseball-uniforms': {
    title: 'Custom Baseball Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom baseball uniforms for USA schools, leagues and clubs. MOQ 10 sets, free mockup in 12 hours, factory direct pricing and duty paid USA delivery.',
    canonical: `${BASE_URL}/custom-baseball-uniforms`,
    h1: 'Custom Baseball Uniforms for USA Schools and Leagues',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-softball-uniforms': {
    title: 'Custom Softball Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom fastpitch softball uniforms for USA teams and schools. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
    canonical: `${BASE_URL}/custom-softball-uniforms`,
    h1: 'Custom Fastpitch Softball Uniforms for USA Teams',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-volleyball-uniforms': {
    title: 'Custom Volleyball Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom volleyball uniforms for USA schools, clubs and teams. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
    canonical: `${BASE_URL}/custom-volleyball-uniforms`,
    h1: 'Custom Volleyball Uniforms for USA Schools and Clubs',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-lacrosse-uniforms': {
    title: 'Custom Lacrosse Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Sublimated custom lacrosse uniforms, reversible practice pinnies, shorts, and skorts engineered for high school, college, and club rosters.',
    canonical: `${BASE_URL}/custom-lacrosse-uniforms`,
    h1: 'Custom Lacrosse Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-ice-hockey-uniforms': {
    title: 'Custom Ice Hockey Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Factory-direct custom ice hockey jerseys from $11.66 & 260 GSM pro-knit kits. Goalie cuts, tackle twill, MOQ 10 sets or pieces & free 4–7 day express shipping.',
    canonical: `${BASE_URL}/custom-ice-hockey-uniforms`,
    h1: 'Custom Ice Hockey Uniform & Jerseys',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-flag-football-uniforms': {
    title: 'Custom Flag Football Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Lightweight zero-snag custom flag football jerseys and 7v7 tournament uniforms with sublimated graphics and compression cuts for all divisions.',
    canonical: `${BASE_URL}/custom-flag-football-uniforms`,
    h1: 'Custom Flag Football Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-esports-uniforms': {
    title: 'Custom Esports Jerseys Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom sublimated esports jerseys, team zip hoodies, and gaming sleeves featuring gamertags, sponsor logos, and breathable poly-interlock knit.',
    canonical: `${BASE_URL}/custom-esports-uniforms`,
    h1: 'Custom Esports Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-goalkeeper-uniforms': {
    title: 'Custom Goalkeeper Jerseys Manufacturer USA | MOQ 10 | Zarko',
    description: 'High-visibility custom goalkeeper jerseys and padded shorts with impact foam protection, paired with custom latex gloves and team branding.',
    canonical: `${BASE_URL}/custom-goalkeeper-uniforms`,
    h1: 'Custom Goalkeeper Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-field-hockey-uniforms': {
    title: 'Custom Field Hockey Uniforms Manufacturer USA | MOQ 10 | Zarko',
    description: 'Custom field hockey jerseys, racerback tops, and 2-in-1 performance skorts in 180 GSM moisture-wicking fabric for school and club squads.',
    canonical: `${BASE_URL}/custom-field-hockey-uniforms`,
    h1: 'Custom Field Hockey Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-gym-fitness-wear': {
    title: 'Custom Activewear & Private Label Gym Wear | ZARKO',
    description: 'OEM private label gym wear, compression gear, custom tracksuits & team hoodies from Sialkot. MOQ 10 sets or pieces, custom labels & free express shipping.',
    canonical: `${BASE_URL}/custom-gym-fitness-wear`,
    h1: 'Custom Gym & Fitness Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-streetwear-apparel': {
    title: 'Custom Streetwear & Team Hoodies | ZARKO',
    description: 'Wholesale custom hoodies, fleece pullovers, tracksuits, and coach polos manufactured in Sialkot with embroidery, chenille, or sublimation.',
    canonical: `${BASE_URL}/custom-streetwear-apparel`,
    h1: 'Custom Streetwear Apparel',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom-tennis-apparel': {
    title: 'Custom Tennis Uniforms & Team Apparel | ZARKO',
    description: 'Custom breathable tennis polos, match skirts, and warmup jackets with UV protection and tailored club branding for schools and academies.',
    canonical: `${BASE_URL}/custom-tennis-apparel`,
    h1: 'Custom Tennis Uniforms',
    priority: '0.75',
    changefreq: 'weekly',
  },
  '/custom-running-apparel': {
    title: 'Custom Running Singlets & Track Uniforms | ZARKO',
    description: 'Featherweight custom track singlets, cross-country jerseys, and split running shorts engineered for moisture release and zero-chafe sprints.',
    canonical: `${BASE_URL}/custom-running-apparel`,
    h1: 'Custom Running Uniforms',
    priority: '0.75',
    changefreq: 'weekly',
  },
  '/shoes': {
    title: 'Custom Team Shoes Manufacturer USA | MOQ 10 Pairs | Zarko',
    description: 'Custom team-branded athletic turf footwear, cleats, and sideline slides built in matching club colours for schools and sports organizations.',
    canonical: `${BASE_URL}/shoes`,
    h1: 'Custom Athletic Shoes',
    priority: '0.75',
    changefreq: 'weekly',
  },
  '/custom-sports-gloves': {
    title: 'Custom Sports, Batting & Keeper Gloves | ZARKO',
    description: 'Custom-branded batting gloves, football receiver gloves, and goalkeeper gloves manufactured in Sialkot with team logos and colour matching.',
    canonical: `${BASE_URL}/custom-sports-gloves`,
    h1: 'Custom Sports Gloves',
    priority: '0.75',
    changefreq: 'weekly',
  },
  '/custom-sports-caps-headwear': {
    title: 'Custom Embroidered Sports & Team Caps | ZARKO',
    description: 'Structured baseball caps, snapbacks, and performance visors with 3D puff embroidery and custom team patches made to match your uniforms.',
    canonical: `${BASE_URL}/custom-sports-caps-headwear`,
    h1: 'Custom Caps & Headwear',
    priority: '0.75',
    changefreq: 'weekly',
  },
  '/custom-sports-gear-bags': {
    title: 'Custom Team Duffels & Sports Gear Bags | ZARKO',
    description: 'Heavy-duty custom team duffel bags, bat packs, and equipment totes printed with your club crest, sponsor logos, and individual player numbers.',
    canonical: `${BASE_URL}/custom-sports-gear-bags`,
    h1: 'Custom Sports Bags',
    priority: '0.75',
    changefreq: 'weekly',
  },
};

function optimizeHtmlAssets(htmlContent) {
  return htmlContent.replace(
    /<link\s+rel="modulepreload"\s+crossorigin\s+href="\/assets\/vendor-three-[^"]+\.js"\s*\/?>\s*/gi,
    ''
  );
}

function buildSharedFooterHtml() {
  const categoryLinks = Object.values(SPORT_CATEGORY_MAP)
    .map((entry) => `<a href="/${entry.parentSlug}">${escapeHtml(entry.sportName)}</a>`)
    .join(' · ');
  return `<div style="display:flex;flex-direction:column;gap:12px;">
          <div><strong>Sports &amp; Categories:</strong> ${categoryLinks}</div>
          <div><strong>USA Regional Supply:</strong> <a href="/custom-sportswear-new-york">New York / Manhattan NY</a> · <a href="/custom-sportswear-texas">Texas</a> · <a href="/custom-sportswear-california">California</a> · <a href="/custom-sportswear-florida">Florida</a> · <a href="/custom-sportswear-illinois">Illinois / Chicago</a></div>
          <div><strong>Factory &amp; Ordering:</strong> <a href="/">Home</a> · <a href="/products">All Products</a> · <a href="/custom">Start Custom Order</a> · <a href="/builder">3D Builder</a> · <a href="/builder/basketball">3D Basketball</a> · <a href="/builder/soccer">3D Soccer</a> · <a href="/builder/models">3D Templates</a> · <a href="/sportswear-fabrics">Fabrics</a> · <a href="/sublimation-sportswear">Sublimation</a> · <a href="/manufacturing">Manufacturing</a> · <a href="/shipping">Free Express Shipping</a> · <a href="/faq">FAQ</a> · <a href="/blogs">Blogs</a> · <a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms of Service</a></div>
        </div>`;
}

function buildSportSpecsMeta(route, h1) {
  const specs = {
    '/custom-football-uniforms': { fabric: '240–260 GSM Pro-Interlock & Dazzle Cowl', print: '4K Sublimation or Tackle Twill', compliance: 'NFHS & NCAA Compliant' },
    '/custom-soccer-uniforms': { fabric: '150–160 GSM High-Filament Micro-Mesh', print: '4K Full-Dye Sublimation', compliance: 'FIFA / Club Cut Standards' },
    '/custom-basketball-uniforms': { fabric: '160–190 GSM Open-Cell Mesh & Reversible Interlock', print: '4K Sublimation or Tackle Twill', compliance: 'NFHS & NCAA Compliant' },
    '/custom-wrestling-singlets': { fabric: '260–280 GSM 4-Way Stretch Lycra', print: 'Zero-Crack Dye Sublimation', compliance: 'NFHS & USA Wrestling Compliant' },
    '/custom-rugby-uniforms': { fabric: '280–320 GSM Reinforced Poly-Elastane', print: 'Sublimation + Bar-Tacked Seams', compliance: 'Match-Grade Collision Cut' },
    '/custom-baseball-uniforms': { fabric: '220–250 GSM Double-Knit & Pin-Mesh', print: 'Tackle Twill or Full Sublimation', compliance: 'NFHS & Travel Ball Ready' },
    '/custom-softball-uniforms': { fabric: '160–220 GSM Moisture-Wicking Interlock', print: '4K Full-Dye Sublimation', compliance: 'Fastpitch & Racerback Cuts' },
    '/custom-volleyball-uniforms': { fabric: '180–220 GSM 4-Way Stretch Poly-Spandex', print: '4K Sublimation', compliance: 'Contrasting Libero Kit Options' },
    '/custom-lacrosse-uniforms': { fabric: '160–220 GSM Pinhole Mesh & Interlock', print: 'Sublimation & Reversible Pinnies', compliance: 'USA Lacrosse & NFHS Ready' },
    '/custom-ice-hockey-uniforms': { fabric: '220–260 GSM Heavy Pro-Knit Sweater', print: 'Sublimation or Tackle Twill Crest', compliance: 'Double-Layer Elbows & Goalie Cuts' },
    '/custom-flag-football-uniforms': { fabric: '180 GSM Zero-Snag Stretch Interlock', print: '4K Full-Dye Sublimation', compliance: 'Pocketless Shorts & 7v7 Fit' },
    '/custom-esports-uniforms': { fabric: '160 GSM Cooling Anti-Snag Micro-Mesh', print: '4K Full-Dye Sublimation', compliance: 'Seated Fit & Gamertag Ready' },
    '/custom-field-hockey-uniforms': { fabric: '180 GSM Polyester + 220 GSM Skort Short', print: '4K Full-Dye Sublimation', compliance: 'NFHS & NCAA Compliant' },
  };
  return specs[route] || {
    fabric: '150–320 GSM Custom Athletic Textiles',
    print: '4K Full-Dye Sublimation, Tackle Twill & Embroidery',
    compliance: `${h1} — Direct Sialkot Cut & Sew`,
  };
}

function buildRouteJsonLd(route, meta, categoryProductsMap) {
  if (route === '/404') return '';
  if (meta.parentRoute) {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          name: meta.h1,
          image: meta.image || 'https://www.zarkosportswear.com/images/hero/zarko-hero-football-jersey.webp',
          description: meta.description,
          brand: { '@type': 'Brand', name: 'Zarko Sportswear' },
          manufacturer: { '@type': 'Organization', name: 'Zarko Sportswear', address: { '@type': 'PostalAddress', addressLocality: 'Sialkot', addressCountry: 'PK' } },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: meta.parentLabel || 'Category', item: `${BASE_URL}${meta.parentRoute}` },
            { '@type': 'ListItem', position: 3, name: meta.h1, item: meta.canonical },
          ],
        },
      ],
    });
  }
  if (categoryProductsMap.has(route)) {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: meta.h1,
          description: meta.description,
          url: meta.canonical,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: meta.h1, item: meta.canonical },
          ],
        },
      ],
    });
  }
  if (route.startsWith('/blogs/')) {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: meta.h1,
      description: meta.description,
      url: meta.canonical,
      author: { '@type': 'Organization', name: 'Zarko Sportswear' },
      publisher: { '@type': 'Organization', name: 'Zarko Sportswear', url: `${BASE_URL}/` },
    });
  }
  return '';
}

function buildRouteShellHtml(route, meta, categoryProductsMap, allProductsList) {
  if (route === '/') {
    const sportItems = Object.values(SPORT_CATEGORY_MAP)
      .map((entry) => `<li><a href="/${entry.parentSlug}">Custom ${escapeHtml(entry.sportName)} Uniforms</a></li>`)
      .join('');
    const blogLinks = Object.entries(routesData)
      .filter(([r]) => r.startsWith('/blogs/'))
      .map(([r, m]) => `<li><a href="${r}">${escapeHtml(m.h1)}</a></li>`)
      .join('');
    const infoLinks = ['/products', '/custom', '/builder', '/builder/basketball', '/builder/softball', '/builder/football', '/builder/soccer', '/builder/rugby', '/builder/models', '/sportswear-fabrics', '/sublimation-sportswear', '/manufacturing', '/shipping', '/faq', '/custom-sportswear-new-york', '/custom-sportswear-texas', '/custom-sportswear-california', '/custom-sportswear-florida', '/custom-sportswear-illinois', '/about', '/contact', '/blogs', '/privacy-policy', '/terms']
      .map((r) => `<li><a href="${r}">${escapeHtml(routesData[r]?.h1 || r)}</a></li>`)
      .join('');
    return `<section class="zarko-shell-kpis">
          <div class="zarko-shell-kpi"><strong>MOQ 10 sets</strong><br/><span style="font-size:12px;color:#525252;">Minimum order 10 sets or pieces</span></div>
          <div class="zarko-shell-kpi"><strong>12 hours</strong><br/><span style="font-size:12px;color:#525252;">Free Mockup • Unlimited Revisions</span></div>
          <div class="zarko-shell-kpi"><strong>15–25 DAYS</strong><br/><span style="font-size:12px;color:#525252;">Bulk Production (10d Sample)</span></div>
          <div class="zarko-shell-kpi"><strong>FREE EXPRESS</strong><br/><span style="font-size:12px;color:#525252;">4–7d DHL/FedEx/UPS • Duty Paid</span></div>
        </section>
        <section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">How Custom Ordering Works</h2>
          <ol style="margin:0;padding-left:18px;font-size:14px;color:#333;line-height:1.6;">
            <li>Choose your sport uniform layout in our catalog or <a href="/builder"><strong>3D Custom Kit Builder</strong></a> (MOQ 10 sets or pieces — order 10 sets).</li>
            <li>Submit team colours, crests, and roster sizes for a free mockup within 12 hours with unlimited revisions and zero design or setup fees.</li>
            <li>Minimum order 10 sets or pieces, followed by 15–25 day cut &amp; sew production in Motra, Sialkot.</li>
            <li>All-inclusive pricing with free express duty-paid shipping (4–7 days via DHL, FedEx, or UPS across 50+ countries).</li>
          </ol>
        </section>
        <section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">Custom Sportswear by Sport</h2>
          <ul class="zarko-shell-links">${sportItems}</ul>
        </section>
        <section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">Athletic Fabric GSM Matrix</h2>
          <table class="zarko-shell-table">
            <thead><tr><th>Textile Grade</th><th>Weight</th><th>Best Used For</th></tr></thead>
            <tbody>
              <tr><td>Dri-FIT Air-Mesh</td><td>150–160 GSM</td><td>Soccer, Basketball, Cricket, Esports Jerseys</td></tr>
              <tr><td>Performance Interlock</td><td>180–220 GSM</td><td>Flag Football, Volleyball, Lacrosse, Field Hockey</td></tr>
              <tr><td>Pro-Interlock &amp; Dazzle</td><td>240–260 GSM</td><td>American Football, Ice Hockey Sweaters, Baseball Pants</td></tr>
              <tr><td>4-Way Stretch Lycra</td><td>260–280 GSM</td><td>NFHS Wrestling Singlets &amp; Compression Gear</td></tr>
              <tr><td>Collision Poly-Elastane</td><td>280–320 GSM</td><td>Match Rugby Jerseys &amp; Heavyweight Training Hoodies</td></tr>
            </tbody>
          </table>
        </section>
        <section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">Factory Guides &amp; Tools</h2>
          <ul class="zarko-shell-links">${infoLinks}${blogLinks}</ul>
        </section>`;
  }

  if (route === '/404') {
    return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <span>404 Page Not Found</span></nav>
        <section style="border:1px solid #000;padding:24px;border-radius:6px;background:#fafafa;">
          <h2 style="font-size:18px;text-transform:uppercase;margin:0 0 8px 0;">The Requested Page Was Not Found</h2>
          <p style="font-size:14px;color:#333;margin:0 0 16px 0;">This URL may have moved or is unavailable. Explore our primary sport uniform catalogs below or request a direct quote.</p>
          <p style="font-size:13px;"><a href="/"><strong>Back Home</strong></a> · <a href="/products">All Custom Uniforms</a> · <a href="/custom-wrestling-singlets">Custom Wrestling Singlets</a> · <a href="/custom-football-uniforms">Custom Football Uniforms</a> · <a href="/custom-soccer-uniforms">Custom Soccer Uniforms</a> · <a href="/custom">Start Custom Order</a></p>
        </section>`;
  }

  const categoryProducts = categoryProductsMap.get(route);
  if (categoryProducts && categoryProducts.length > 0) {
    const specMeta = buildSportSpecsMeta(route, meta.h1);
    const productCards = categoryProducts
      .map((p) => `<article class="zarko-shell-card">
          ${p.image ? `<a href="${p.route}"><img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" width="240" height="180" loading="lazy" /></a>` : ''}
          <div style="font-size:11px;text-transform:uppercase;color:#525252;">${escapeHtml(p.category || 'Teamwear')} · MOQ 10 sets</div>
          <h3 style="font-size:14px;font-weight:700;margin:0;text-transform:uppercase;"><a href="${p.route}">${escapeHtml(p.name)}</a></h3>
          <div style="font-size:12px;font-weight:600;">${p.fromLabel ? escapeHtml(p.fromLabel) : 'Price on Quote'} <span style="color:#525252;font-weight:400;">${p.fromLabel ? '(All-Inclusive)' : ''}</span></div>
        </article>`)
      .join('');
    return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <a href="/products">All Products</a> / <span>${escapeHtml(meta.h1)}</span></nav>
        <section class="zarko-shell-kpis">
          <div class="zarko-shell-kpi"><strong>FABRIC SPEC</strong><br/><span style="font-size:12px;color:#525252;">${escapeHtml(specMeta.fabric)}</span></div>
          <div class="zarko-shell-kpi"><strong>DECORATION</strong><br/><span style="font-size:12px;color:#525252;">${escapeHtml(specMeta.print)}</span></div>
          <div class="zarko-shell-kpi"><strong>COMPLIANCE</strong><br/><span style="font-size:12px;color:#525252;">${escapeHtml(specMeta.compliance)}</span></div>
          <div class="zarko-shell-kpi"><strong>MOQ 10 sets</strong><br/><span style="font-size:12px;color:#525252;">10 sets · 12-hour mockup · Free Express</span></div>
        </section>
        <section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 14px 0;">${escapeHtml(meta.h1)} Catalog (${categoryProducts.length} Styles)</h2>
          <div class="zarko-shell-grid">${productCards}</div>
        </section>`;
  }

  if (route === '/products') {
    const productItems = allProductsList
      .map((p) => `<li><a href="${p.route}">${escapeHtml(p.name)}</a>${p.fromLabel ? ` <span style="color:#525252;">(${escapeHtml(p.fromLabel)})</span>` : ' <span style="color:#525252;">(Quote)</span>'}</li>`)
      .join('');
    return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <span>All Products</span></nav>
        <section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">Complete Custom Uniform Catalog (${allProductsList.length} Styles)</h2>
          <ul class="zarko-shell-links">${productItems}</ul>
        </section>`;
  }

  if (route === '/blogs') {
    const blogCards = Object.entries(routesData)
      .filter(([r]) => r.startsWith('/blogs/'))
      .map(([r, m]) => `<article class="zarko-shell-card"><h3 style="font-size:16px;margin:0;"><a href="${r}">${escapeHtml(m.h1)}</a></h3><p style="font-size:13px;color:#525252;margin:0;">${escapeHtml(m.description)}</p></article>`)
      .join('');
    return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <span>Blogs &amp; Buying Guides</span></nav>
        <section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">All Teamwear &amp; Manufacturing Guides</h2>
          <div class="zarko-shell-grid">${blogCards}</div>
        </section>`;
  }

  if (meta.parentRoute) {
    const related = (categoryProductsMap.get(meta.parentRoute) || [])
      .filter((p) => p.route !== route)
      .slice(0, 8)
      .map((p) => `<li><a href="${p.route}">${escapeHtml(p.name)}</a></li>`)
      .join('');
    const tierRowsHtml = Array.isArray(meta.tiers) && meta.tiers.length > 0
      ? meta.tiers.map((t) => `<tr><td>${escapeHtml(t.label)} pcs (${escapeHtml(meta.unitLabel || 'Per Piece')})</td><td>${escapeHtml(t.formatted)}</td><td>15–25 Days Bulk (10d Sample)</td></tr>`).join('')
      : '<tr><td>10 sets or pieces (MOQ 10)</td><td>Price on Quote</td><td>15–25 Days Bulk</td></tr>';
    return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <a href="${meta.parentRoute}">${escapeHtml(meta.parentLabel || 'Category')}</a> / <span>${escapeHtml(meta.h1)}</span></nav>
        <section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px;align-items:start;">
          ${meta.image ? `<div style="border:1px solid #e5e5e5;border-radius:6px;background:#fafafa;padding:24px;text-align:center;"><img src="${escapeAttr(meta.image)}" alt="${escapeAttr(meta.h1)} — Custom Team Uniform USA" width="360" height="360" style="max-width:100%;height:auto;object-fit:contain;" /></div>` : ''}
          <div style="display:flex;flex-direction:column;gap:14px;">
            <p style="font-size:14px;color:#333;margin:0;">${escapeHtml(meta.description)}</p>
            <table class="zarko-shell-table">
              <thead><tr><th>Quantity Tier (MOQ 10)</th><th>All-Inclusive USD</th><th>Lead Time</th></tr></thead>
              <tbody>${tierRowsHtml}</tbody>
            </table>
            <p style="font-size:12px;color:#525252;margin:0;">All-inclusive: fabric, cut &amp; sew, names, numbers, logos, private labelling, packaging, free express shipping (4–7d via DHL/FedEx/UPS across 50+ countries) &amp; import duty.</p>
            <p style="font-size:13px;margin:0;"><a href="/custom"><strong>Start Custom Order</strong></a> · <a href="/builder">Open 3D Builder</a> · <a href="/contact">Request free mockup within 12 hours</a></p>
          </div>
        </section>
        ${related ? `<section><h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">More in ${escapeHtml(meta.parentLabel || 'This Category')}</h2><ul class="zarko-shell-links">${related}</ul></section>` : ''}`;
  }

  if (route === '/builder' || route.startsWith('/builder/')) {
    const sportHubLinks = ['/builder', '/builder/basketball', '/builder/softball', '/builder/football', '/builder/soccer', '/builder/rugby']
      .map((r) => `<li><a href="${r}">${escapeHtml(routesData[r]?.h1 || r)}</a></li>`)
      .join('');
    return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <a href="/builder">3D Builder</a> / <span>${escapeHtml(meta.h1)}</span></nav>
      <section style="border:1px solid #000;padding:24px;border-radius:6px;background:#fafafa;">
        <h2 style="font-size:18px;text-transform:uppercase;margin:0 0 10px 0;">How to Design Your Team Jersey Online in 3D</h2>
        <p style="font-size:14px;color:#333;margin:0 0 14px 0;">Customize Pantone body, sleeve, and collar colours with MOQ 10 sets or pieces, free mockup within 12 hours, and duty paid express delivery across the USA.</p>
        <table class="zarko-shell-table">
          <thead><tr><th>Fabric Selector Option</th><th>GSM Weight</th><th>Best Sport Use</th></tr></thead>
          <tbody>
            <tr><td>Air-Mesh Polyester</td><td>150–160 GSM</td><td>Basketball, Soccer, Flag Football</td></tr>
            <tr><td>Pro Performance Interlock</td><td>180–220 GSM</td><td>Softball, Volleyball, Lacrosse</td></tr>
            <tr><td>Pro-Dazzle &amp; Heavy Knit</td><td>240–260 GSM</td><td>American Football &amp; Ice Hockey</td></tr>
            <tr><td>Collision Poly-Elastane</td><td>280–320 GSM</td><td>Wrestling Singlets &amp; Match Rugby</td></tr>
          </tbody>
        </table>
      </section>
      <section><h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">Sport 3D Uniform Builders</h2><ul class="zarko-shell-links">${sportHubLinks}</ul></section>`;
  }

  if (route.startsWith('/custom-sportswear-')) {
    const stateLinks = ['/custom-sportswear-new-york', '/custom-sportswear-texas', '/custom-sportswear-california', '/custom-sportswear-florida', '/custom-sportswear-illinois']
      .map((r) => `<li><a href="${r}">${escapeHtml(routesData[r]?.h1 || r)}</a></li>`)
      .join('');
    return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <span>${escapeHtml(meta.h1)}</span></nav>
      <section class="zarko-shell-kpis">
        <div class="zarko-shell-kpi"><strong>MOQ 10 sets</strong><br/><span style="font-size:12px;color:#525252;">Minimum order 10 sets or pieces</span></div>
        <div class="zarko-shell-kpi"><strong>12 hours</strong><br/><span style="font-size:12px;color:#525252;">Free Mockup • Zero Setup Fees</span></div>
        <div class="zarko-shell-kpi"><strong>15–25 DAYS</strong><br/><span style="font-size:12px;color:#525252;">Bulk Production (10d Sample)</span></div>
        <div class="zarko-shell-kpi"><strong>FREE EXPRESS</strong><br/><span style="font-size:12px;color:#525252;">4–7d DHL/FedEx/UPS • Duty Paid</span></div>
      </section>
      <section><h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">USA Regional Team Uniform Supply</h2><ul class="zarko-shell-links">${stateLinks}</ul></section>`;
  }

  return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <span>${escapeHtml(meta.h1)}</span></nav>
      <section style="border:1px solid #e5e5e5;padding:20px;border-radius:6px;">
        <h2 style="font-size:16px;text-transform:uppercase;margin:0 0 10px 0;">Factory Direct Specifications &amp; Ordering</h2>
        <p style="font-size:14px;color:#333;margin:0 0 14px 0;">${escapeHtml(meta.description)}</p>
        <ul style="font-size:13px;color:#333;margin:0 0 14px 0;padding-left:18px;line-height:1.7;">
          <li><strong>Minimum Order:</strong> Minimum order is 10 sets or pieces. (reorders also MOQ 10)</li>
          <li><strong>Mockup Speed:</strong> Free digital mockup within 12 hours with unlimited revisions and zero design or setup fees</li>
          <li><strong>Production &amp; Samples:</strong> 10 days sample (at 10–20 tier price, credited in full against bulk); 15–25 days bulk production after mockup approval</li>
          <li><strong>All-Inclusive Free Express Shipping:</strong> 4–7 days via DHL, FedEx or UPS across 50+ countries with import duty paid</li>
        </ul>
        <p style="font-size:13px;margin:0;"><a href="/custom"><strong>Start Custom Order</strong></a> · <a href="/products">Browse All Products</a> · <a href="/contact">WhatsApp +92 303 9200750</a></p>
      </section>`;
}

function buildRouteHtml(baseHtml, route, meta, shellLinksHtml, footerHtml, jsonLd = '') {
  let html = baseHtml;

  html = html.replace(/<title>[^]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^]*?"\s*\/?>/i,
    `<meta name="description"\n    content="${escapeAttr(meta.description)}" />`
  );
  if (meta.robots) {
    html = html.replace(
      /<meta\s+name="robots"\s+content="[^]*?"\s*\/?>/i,
      `<meta name="robots" content="${escapeAttr(meta.robots)}" />`
    );
    html = html.replace(
      /<meta\s+name="googlebot"\s+content="[^]*?"\s*\/?>/i,
      `<meta name="googlebot" content="${escapeAttr(meta.robots)}" />`
    );
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${meta.canonical}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en-US"\s+href="[^"]*"\s*\/?>\s*/gi,
    ''
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>\s*/gi,
    ''
  );

  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${meta.canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^]*?"\s*\/?>/i,
    `<meta property="og:description"\n    content="${escapeAttr(meta.description)}" />`
  );
  if (meta.image) {
    html = html.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeAttr(meta.image)}" />`
    );
  }

  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${meta.canonical}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^]*?"\s*\/?>/i,
    `<meta name="twitter:description"\n    content="${escapeAttr(meta.description)}" />`
  );
  if (meta.image) {
    html = html.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeAttr(meta.image)}" />`
    );
  }
  if (jsonLd) {
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json" data-seo-head="prerender">${jsonLd}</script>\n</head>`
    );
  }

  html = html.replace(
    /<h1\s+class="zarko-shell-title">[^]*?<\/h1>/i,
    `<h1 class="zarko-shell-title">${escapeHtml(meta.h1)}</h1>`
  );
  html = html.replace(
    /<p\s+class="zarko-shell-lead"[^>]*>[^]*?<\/p>/i,
    `<p class="zarko-shell-lead" style="color: #525252; font-size: 16px; max-width: 720px; margin: 0;">${escapeHtml(meta.description)}</p>`
  );
  html = html.replace('<!-- PRERENDER_LINKS -->', shellLinksHtml || '');
  html = html.replace('<!-- PRERENDER_FOOTER -->', footerHtml || '');
  html = html.replace('<!-- PRERENDER_NOSCRIPT -->', '');

  return html;
}

function writeRouteFiles(route, html) {
  const cleanRoute = route.replace(/^\//, '');
  const routeDir = path.join(DIST_DIR, cleanRoute);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');

  const cleanFilePath = path.join(DIST_DIR, `${cleanRoute}.html`);
  fs.mkdirSync(path.dirname(cleanFilePath), { recursive: true });
  fs.writeFileSync(cleanFilePath, html, 'utf-8');
}

function generateSitemapIndexXml(sitemapUrls) {
  const blocks = sitemapUrls
    .map(
      (loc) => `  <sitemap>
    <loc>${loc}</loc>
    <lastmod>${TODAY_ISO}</lastmod>
  </sitemap>`
    )
    .join('\n\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${blocks}

</sitemapindex>
`;
}

function generateSitemapXml(allEntries) {
  const urlBlocks = allEntries
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${TODAY_ISO}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
  http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

${urlBlocks}

</urlset>
`;
}

function runPrerender() {
  if (!fs.existsSync(INDEX_HTML_PATH)) {
    console.error(`Error: index.html not found at ${INDEX_HTML_PATH}`);
    process.exit(1);
  }

  let baseHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf-8');
  baseHtml = optimizeHtmlAssets(baseHtml);
  const footerHtml = buildSharedFooterHtml();

  // Pre-compute catalog products grouped by canonical category route so category pages & home shell link cleanly
  const categoryProductsMap = new Map();
  const allProductsList = [];
  if (fs.existsSync(CATALOG_PRODUCTS_PATH)) {
    const catalogProducts = JSON.parse(fs.readFileSync(CATALOG_PRODUCTS_PATH, 'utf-8'));
    const seenProductUrls = new Set();

    catalogProducts.forEach((product) => {
      const sportKey = (product.sport || product.categorySlug || '').toLowerCase();
      const mapEntry = SPORT_CATEGORY_MAP[sportKey];
      const parentSlug = mapEntry?.parentSlug || `custom-${sportKey}-uniforms`;
      const parentRoute = `/${parentSlug}`;
      const productSlug = buildProductSlug(product.name, product.id, mapEntry?.sportName || sportKey);
      const route = `${parentRoute}/${productSlug}`;
      if (seenProductUrls.has(route)) return;
      seenProductUrls.add(route);

      const tiers = Array.isArray(product.tiers) ? product.tiers : [];
      const bottomTier = tiers.length > 0 ? tiers[tiers.length - 1] : null;
      const suffix = product.unitType === 'set' ? ' / set' : product.unitType === 'pair' ? ' / pair' : '';
      const fromLabel = !product.isQuoteOnly && bottomTier ? `From ${bottomTier.formatted}${suffix}` : '';
      const unitLabel = product.unitType === 'set' ? 'Full Set' : product.unitType === 'pair' ? 'Per Pair' : 'Per Piece';

      const item = {
        route,
        parentRoute,
        parentLabel: routesData[parentRoute]?.h1 || mapEntry?.sportName || sportKey,
        name: product.name,
        category: product.category || 'Teamwear',
        image: product.image || '',
        tiers,
        unitLabel,
        fromLabel,
        price: !product.isQuoteOnly && bottomTier ? bottomTier.price : null,
        title: formatProductTitle(product.name),
        description: formatProductDescription(product.name, fromLabel),
        canonical: `${BASE_URL}${route}`,
        h1: product.name,
      };
      allProductsList.push(item);
      if (!categoryProductsMap.has(parentRoute)) {
        categoryProductsMap.set(parentRoute, []);
      }
      categoryProductsMap.get(parentRoute).push(item);
    });
  }

  // Enrich root /index.html static shell with full content + internal links so non-JS crawlers see real content
  const rootLinksHtml = buildRouteShellHtml('/', {}, categoryProductsMap, allProductsList);
  const cleanRootHtml = baseHtml
    .replace('<!-- PRERENDER_LINKS -->', rootLinksHtml)
    .replace('<!-- PRERENDER_FOOTER -->', footerHtml)
    .replace('<!-- PRERENDER_NOSCRIPT -->', '');
  fs.writeFileSync(INDEX_HTML_PATH, cleanRootHtml, 'utf-8');

  const pageEntries = [
    { loc: `${BASE_URL}/`, changefreq: 'daily', priority: '1.00' },
  ];
  const blogEntries = [];
  const productEntries = [];

  // 1. Prerender core, info, builder, USA geo & canonical sport routes
  const coreEntries = Object.entries(routesData);
  coreEntries.forEach(([route, meta]) => {
    const shellHtml = buildRouteShellHtml(route, meta, categoryProductsMap, allProductsList);
    const jsonLd = buildRouteJsonLd(route, meta, categoryProductsMap);
    const html = buildRouteHtml(baseHtml, route, meta, shellHtml, footerHtml, jsonLd);
    writeRouteFiles(route, html);
    const entry = {
      loc: meta.canonical,
      changefreq: meta.changefreq || 'weekly',
      priority: meta.priority || '0.80',
    };
    if (route === '/blogs' || route.startsWith('/blogs/')) {
      blogEntries.push(entry);
    } else {
      pageEntries.push(entry);
    }
  });

  // 2. Prerender all catalog product detail routes & add to sitemap (priority 0.60)
  allProductsList.forEach((item) => {
    const shellHtml = buildRouteShellHtml(item.route, item, categoryProductsMap, allProductsList);
    const jsonLd = buildRouteJsonLd(item.route, item, categoryProductsMap);
    const html = buildRouteHtml(baseHtml, item.route, item, shellHtml, footerHtml, jsonLd);
    writeRouteFiles(item.route, html);
    productEntries.push({
      loc: item.canonical,
      changefreq: 'monthly',
      priority: '0.60',
    });
  });

  // 3. Enforce single canonical sitemap.xml sorted by priority (1.0 -> 0.8 -> 0.6 -> 0.4)
  const tier1SportPaths = new Set([
    '/custom-soccer-uniforms',
    '/custom-football-uniforms',
    '/custom-basketball-uniforms',
    '/custom-rugby-uniforms',
    '/custom-wrestling-singlets',
    '/custom-cricket-uniforms',
    '/custom-baseball-uniforms',
    '/custom-softball-uniforms',
    '/custom-volleyball-uniforms',
  ]);
  const sitemapEntries = [...pageEntries, ...productEntries, ...blogEntries]
    .map((entry) => {
      const p = new URL(entry.loc).pathname;
      if (p === '/' || p === '/custom') return { ...entry, priority: '1.00' };
      if (tier1SportPaths.has(p)) return { ...entry, priority: '0.80' };
      if (productEntries.some((pe) => pe.loc === entry.loc)) return { ...entry, priority: '0.60' };
      return { ...entry, priority: '0.40' };
    })
    .sort((a, b) => Number(b.priority) - Number(a.priority));

  const fullSitemapXml = generateSitemapXml(sitemapEntries);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), fullSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), fullSitemapXml, 'utf-8');

  // Remove any legacy duplicate sitemap files so only sitemap.xml is served
  ['sitemap-index.xml', 'sitemap-pages.xml', 'sitemap-products.xml', 'sitemap-blog.xml'].forEach((dup) => {
    [path.join(DIST_DIR, dup), path.join(PUBLIC_DIR, dup)].forEach((p) => {
      if (fs.existsSync(p)) fs.unlinkSync(p);
    });
  });

  // 4. Create dedicated 404.html with proper 404 title & noindex meta (never flashes homepage title)
  const meta404 = {
    title: 'Page Not Found | ZARKO Sportswear',
    description: 'The requested page could not be found on Zarko Sportswear. Browse our custom sport uniform collections or request a team quote.',
    canonical: `${BASE_URL}/404`,
    h1: 'Page Not Found (404)',
    robots: 'noindex, nofollow',
  };
  const shell404Html = buildRouteShellHtml('/404', meta404, categoryProductsMap, allProductsList);
  const html404 = buildRouteHtml(baseHtml, '/404', meta404, shell404Html, footerHtml);
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), html404, 'utf-8');

  console.log(
    `Pre-rendering complete: ${coreEntries.length} core/sport pages + ${allProductsList.length} product pages. Sitemap written with ${sitemapEntries.length} canonical URLs.`
  );
}

runPrerender();
