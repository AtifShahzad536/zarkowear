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
const TODAY_ISO = '2026-12-04T00:00:00+05:00';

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

function formatProductDescription(name) {
  const clean = (name || 'custom team uniform').trim().toLowerCase();
  const base = `Order ${clean} direct from our Sialkot factory. Custom colours, player names, 15-set MOQ, 12-hour mockup, and DDP air delivery.`;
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
    description: 'Message Zarko Sportswear on WhatsApp or email for custom uniform pricing, fabric questions, and 12-hour digital mockups direct from Sialkot.',
    canonical: `${BASE_URL}/contact`,
    h1: 'Contact Our Uniform Manufacturing Desk',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/register-club-store': {
    title: 'Club & Store Wholesale Accounts | ZARKO Sportswear',
    description: 'Register your school, sports club, or retail store with Zarko Sportswear for volume partner pricing, saved colour profiles, and direct factory supply.',
    canonical: `${BASE_URL}/register-club-store`,
    h1: 'Club & Store Wholesale Partner Registration',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/custom': {
    title: 'Order Custom Team Uniforms & Mockups | ZARKO',
    description: 'Submit your sport, colours, logo, and roster size (15-set MOQ) for a free 12-hour uniform mockup and direct factory pricing with DDP shipping.',
    canonical: `${BASE_URL}/custom`,
    h1: 'Start Your Custom Team Uniform Order',
    priority: '0.90',
    changefreq: 'weekly',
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
    title: '3D Custom Jersey & Uniform Builder | ZARKO',
    description: 'Design custom sports jerseys and team uniforms online in real-time 3D. Pick colours, upload crests, preview 360°, and request a factory quote.',
    canonical: `${BASE_URL}/builder`,
    h1: '3D Custom Sports Jersey & Uniform Builder',
    priority: '0.90',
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
  '/blogs/custom-team-uniform-cost-guide-2026': {
    title: 'Custom Team Uniform Cost Guide 2026 | ZARKO',
    description: 'Transparent breakdown of custom team uniform pricing from Sialkot direct to the USA, covering sublimation, tackle twill, MOQs, and DDP shipping.',
    canonical: `${BASE_URL}/blogs/custom-team-uniform-cost-guide-2026`,
    h1: 'Custom Team Uniform Cost Guide 2026',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/blogs/how-zarko-sportswear-delivers-factory': {
    title: 'How Zarko Delivers Factory Direct | ZARKO',
    description: 'Inside Zarko Sportswear manufacturing in Sialkot: 12-hour mockups, 4K sublimation, seam QC, 15-set minimums, and DDP air shipping to the USA.',
    canonical: `${BASE_URL}/blogs/how-zarko-sportswear-delivers-factory`,
    h1: 'How Zarko Sportswear Delivers Factory Direct',
    priority: '0.75',
    changefreq: 'monthly',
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
    description: 'Review Zarko Sportswear order terms covering 15-set minimums, digital proof approval, production timelines, DDP delivery, and remake policies.',
    canonical: `${BASE_URL}/terms`,
    h1: 'Terms of Service',
    priority: '0.30',
    changefreq: 'monthly',
  },
  '/products': {
    title: 'All Custom Sports Uniforms & Catalog | ZARKO',
    description: 'Browse factory-direct custom team uniforms, jerseys, singlets, outerwear, and accessories across 20+ sports with 15-set MOQ and DDP delivery.',
    canonical: `${BASE_URL}/products`,
    h1: 'All Custom Sports Uniforms & Apparel',
    priority: '0.90',
    changefreq: 'weekly',
  },
  '/manufacturing': {
    title: 'Sialkot Sportswear Manufacturing Facility | ZARKO',
    description: 'Inside Zarko Sportswear in Sialkot: rotary dye sublimation, laser cutting tables, flatlock stitching, tackle twill applique, and DDP air logistics.',
    canonical: `${BASE_URL}/manufacturing`,
    h1: 'Vertical Cut-and-Sew Sportswear Manufacturing',
    priority: '0.80',
    changefreq: 'weekly',
  },
  '/shipping': {
    title: 'DDP Air Shipping & US Customs Clearance | ZARKO',
    description: 'Door-to-door Delivered Duty Paid (DDP) shipping from Sialkot to US schools and clubs with zero surprise customs invoices.',
    canonical: `${BASE_URL}/shipping`,
    h1: 'Delivered Duty Paid (DDP) Teamwear Shipping',
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/faq': {
    title: 'Frequently Asked Questions | MOQ, Sizing & Delivery | ZARKO',
    description: 'Answers on 15-unit minimums, Youth to 4XL sizing, Pantone color matching, DDP shipping timelines, and mid-season teamwear reorders.',
    canonical: `${BASE_URL}/faq`,
    h1: 'Teamwear Procurement & Ordering FAQ',
    priority: '0.75',
    changefreq: 'monthly',
  },

  // Canonical Sport Category Pages
  '/custom-soccer-uniforms': {
    title: 'Custom Soccer Uniforms & Jerseys | ZARKO',
    description: "Design custom soccer uniforms and jerseys tailored to your club's colours and roster. 15-set MOQ, 12-hour mockups, and direct factory delivery.",
    canonical: `${BASE_URL}/custom-soccer-uniforms`,
    h1: 'Custom Soccer Uniforms',
    priority: '0.95',
    changefreq: 'weekly',
  },
  '/custom-football-uniforms': {
    title: 'Custom Football Uniforms & Jerseys | ZARKO',
    description: 'Heavy-duty custom American football uniforms with double-ply yokes, 7-pad pants, and tackle twill or sublimated numbers. 15-set MOQ, DDP USA.',
    canonical: `${BASE_URL}/custom-football-uniforms`,
    h1: 'Custom American Football Uniforms',
    priority: '0.95',
    changefreq: 'weekly',
  },
  '/custom-basketball-uniforms': {
    title: 'Custom Basketball Uniforms & Kits | ZARKO',
    description: 'Order custom basketball uniforms, AAU game sets, and dual-layer reversible jerseys with wide shooter armholes and custom youth-to-adult sizing.',
    canonical: `${BASE_URL}/custom-basketball-uniforms`,
    h1: 'Custom Basketball Uniforms',
    priority: '0.95',
    changefreq: 'weekly',
  },
  '/custom-rugby-uniforms': {
    title: 'Custom Rugby Uniforms & Jerseys | ZARKO',
    description: 'Reinforced custom rugby uniforms in 280-320 GSM poly-elastane with bar-tacked stress seams and reinforced neck loops. Built for match play.',
    canonical: `${BASE_URL}/custom-rugby-uniforms`,
    h1: 'Custom Rugby Uniforms',
    priority: '0.95',
    changefreq: 'weekly',
  },
  '/custom-wrestling-singlets': {
    title: 'Custom Wrestling Singlets & Gear | ZARKO',
    description: 'NFHS-compliant custom wrestling singlets and 2-piece compression gear in 280 GSM 4-way stretch lycra with flatlock seams and leg grippers.',
    canonical: `${BASE_URL}/custom-wrestling-singlets`,
    h1: 'Custom Wrestling Singlets',
    priority: '0.95',
    changefreq: 'weekly',
  },
  '/custom-cricket-uniforms': {
    title: 'Custom Cricket Uniforms & T20 Kits | ZARKO',
    description: 'Custom T20 coloured kits, test whites, and moisture-wicking cricket jerseys with UPF protection, team crests, and full squad name customization.',
    canonical: `${BASE_URL}/custom-cricket-uniforms`,
    h1: 'Custom Cricket Uniforms',
    priority: '0.90',
    changefreq: 'weekly',
  },
  '/custom-baseball-uniforms': {
    title: 'Custom Baseball Uniforms & Jerseys | ZARKO',
    description: 'Full-button and two-button custom baseball uniforms with tackle twill or sublimated lettering, matched pants, and youth-to-adult team sizing.',
    canonical: `${BASE_URL}/custom-baseball-uniforms`,
    h1: 'Custom Baseball Uniforms',
    priority: '0.90',
    changefreq: 'weekly',
  },
  '/custom-softball-uniforms': {
    title: 'Custom Softball Uniforms & Fastpitch Kits | ZARKO',
    description: 'Fastpitch softball uniforms including racerbacks, two-button jerseys, and sliding pants tailored for high school, travel ball, and club rosters.',
    canonical: `${BASE_URL}/custom-softball-uniforms`,
    h1: 'Custom Softball Uniforms',
    priority: '0.90',
    changefreq: 'weekly',
  },
  '/custom-volleyball-uniforms': {
    title: 'Custom Volleyball Uniforms & Libero Kits | ZARKO',
    description: 'Breathable custom volleyball jerseys, contrasting libero kits, and stretch court shorts engineered for full shoulder mobility and match durability.',
    canonical: `${BASE_URL}/custom-volleyball-uniforms`,
    h1: 'Custom Volleyball Uniforms',
    priority: '0.90',
    changefreq: 'weekly',
  },
  '/custom-lacrosse-uniforms': {
    title: 'Custom Lacrosse Uniforms & Pinnies | ZARKO',
    description: 'Sublimated custom lacrosse uniforms, reversible practice pinnies, shorts, and skorts engineered for high school, college, and club rosters.',
    canonical: `${BASE_URL}/custom-lacrosse-uniforms`,
    h1: 'Custom Lacrosse Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-ice-hockey-uniforms': {
    title: 'Custom Ice Hockey Jerseys & Sweaters | ZARKO',
    description: 'Heavyweight 260 GSM custom ice hockey jerseys and goalie cuts with double-layer elbows, lace-up collars, and tackle twill or sublimated crests.',
    canonical: `${BASE_URL}/custom-ice-hockey-uniforms`,
    h1: 'Custom Ice Hockey Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-flag-football-uniforms': {
    title: 'Custom Flag Football & 7v7 Uniforms | ZARKO',
    description: 'Lightweight zero-snag custom flag football jerseys and 7v7 tournament uniforms with sublimated graphics and compression cuts for all divisions.',
    canonical: `${BASE_URL}/custom-flag-football-uniforms`,
    h1: 'Custom Flag Football Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-esports-uniforms': {
    title: 'Custom Esports Jerseys & Teamwear | ZARKO',
    description: 'Custom sublimated esports jerseys, team zip hoodies, and gaming sleeves featuring gamertags, sponsor logos, and breathable poly-interlock knit.',
    canonical: `${BASE_URL}/custom-esports-uniforms`,
    h1: 'Custom Esports Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-goalkeeper-uniforms': {
    title: 'Custom Goalkeeper Jerseys & Padded Kits | ZARKO',
    description: 'High-visibility custom goalkeeper jerseys and padded shorts with impact foam protection, paired with custom latex gloves and team branding.',
    canonical: `${BASE_URL}/custom-goalkeeper-uniforms`,
    h1: 'Custom Goalkeeper Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-field-hockey-uniforms': {
    title: 'Custom Field Hockey Uniforms & Skorts | ZARKO',
    description: 'Custom field hockey jerseys, racerback tops, and 2-in-1 performance skorts in 180 GSM moisture-wicking fabric for school and club squads.',
    canonical: `${BASE_URL}/custom-field-hockey-uniforms`,
    h1: 'Custom Field Hockey Uniforms',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/custom-gym-fitness-wear': {
    title: 'Custom Gym & Private Label Activewear | ZARKO',
    description: 'Direct factory OEM gym wear and private label activewear with custom woven neck tags, 4-way stretch fabrics, and low 15-piece minimums.',
    canonical: `${BASE_URL}/custom-gym-fitness-wear`,
    h1: 'Custom Gym & Fitness Uniforms',
    priority: '0.80',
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
    title: 'Custom Team Footwear & Turf Shoes | ZARKO',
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
          <div><strong>Factory &amp; Ordering:</strong> <a href="/">Home</a> · <a href="/products">All Products</a> · <a href="/custom">Start Custom Order</a> · <a href="/builder">3D Builder</a> · <a href="/builder/models">3D Templates</a> · <a href="/sportswear-fabrics">Fabrics</a> · <a href="/sublimation-sportswear">Sublimation</a> · <a href="/manufacturing">Manufacturing</a> · <a href="/shipping">DDP Shipping</a> · <a href="/faq">FAQ</a> · <a href="/register-club-store">Club &amp; Store</a> · <a href="/blogs">Blogs</a> · <a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms of Service</a></div>
        </div>`;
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
    const infoLinks = ['/products', '/custom', '/builder', '/builder/models', '/sportswear-fabrics', '/sublimation-sportswear', '/manufacturing', '/shipping', '/faq', '/register-club-store', '/about', '/contact', '/blogs', '/privacy-policy', '/terms']
      .map((r) => `<li><a href="${r}">${escapeHtml(routesData[r]?.h1 || r)}</a></li>`)
      .join('');
    return `<section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">Custom Sportswear by Sport</h2>
          <ul class="zarko-shell-links">${sportItems}</ul>
        </section>
        <section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">Factory Guides &amp; Tools</h2>
          <ul class="zarko-shell-links">${infoLinks}${blogLinks}</ul>
        </section>`;
  }

  const categoryProducts = categoryProductsMap.get(route);
  if (categoryProducts && categoryProducts.length > 0) {
    const productItems = categoryProducts
      .map((p) => `<li><a href="${p.route}">${escapeHtml(p.name)}</a></li>`)
      .join('');
    return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <a href="/products">All Products</a> / <span>${escapeHtml(meta.h1)}</span></nav>
        <section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">${escapeHtml(meta.h1)} Catalog (${categoryProducts.length})</h2>
          <ul class="zarko-shell-links">${productItems}</ul>
        </section>`;
  }

  if (route === '/products') {
    const productItems = allProductsList
      .map((p) => `<li><a href="${p.route}">${escapeHtml(p.name)}</a></li>`)
      .join('');
    return `<section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">Complete Custom Uniform Catalog (${allProductsList.length})</h2>
          <ul class="zarko-shell-links">${productItems}</ul>
        </section>`;
  }

  if (route === '/blogs') {
    const blogLinks = Object.entries(routesData)
      .filter(([r]) => r.startsWith('/blogs/'))
      .map(([r, m]) => `<li><a href="${r}">${escapeHtml(m.h1)}</a></li>`)
      .join('');
    return `<section>
          <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">All Teamwear &amp; Manufacturing Guides</h2>
          <ul class="zarko-shell-links">${blogLinks}</ul>
        </section>`;
  }

  if (meta.parentRoute) {
    const related = (categoryProductsMap.get(meta.parentRoute) || [])
      .filter((p) => p.route !== route)
      .slice(0, 12)
      .map((p) => `<li><a href="${p.route}">${escapeHtml(p.name)}</a></li>`)
      .join('');
    return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <a href="${meta.parentRoute}">${escapeHtml(meta.parentLabel || 'Category')}</a> / <span>${escapeHtml(meta.h1)}</span></nav>
        <p style="font-size:14px;color:#333;">${escapeHtml(meta.description)} <a href="/custom">Start Custom Order</a> · <a href="/builder">Open 3D Builder</a> · <a href="/contact">Request Free 12h Mockup</a></p>
        ${related ? `<section><h2 style="font-size:14px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px 0;">More in ${escapeHtml(meta.parentLabel || 'This Category')}</h2><ul class="zarko-shell-links">${related}</ul></section>` : ''}`;
  }

  return `<nav aria-label="Breadcrumb" style="font-size:12px;color:#525252;"><a href="/">Home</a> / <span>${escapeHtml(meta.h1)}</span></nav>
      <p style="font-size:14px;color:#333;">${escapeHtml(meta.description)} <a href="/custom">Start Custom Order</a> · <a href="/products">Browse All Products</a> · <a href="/contact">Get a Quote</a></p>`;
}

function buildRouteHtml(baseHtml, route, meta, shellLinksHtml, footerHtml) {
  let html = baseHtml;

  html = html.replace(/<title>[^]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^]*?"\s*\/?>/i,
    `<meta name="description"\n    content="${escapeAttr(meta.description)}" />`
  );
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

  html = html.replace(
    /<h1\s+class="zarko-shell-title">[^]*?<\/h1>/i,
    `<h1 class="zarko-shell-title">${escapeHtml(meta.h1)}</h1>`
  );
  html = html.replace('<!-- PRERENDER_LINKS -->', shellLinksHtml || '');
  html = html.replace('<!-- PRERENDER_FOOTER -->', footerHtml || '');

  const bodyNoscript = `  <noscript>
      <div style="max-width: 900px; margin: 24px auto; padding: 20px; font-family: Inter, sans-serif; line-height: 1.7;">
        <h2>${escapeHtml(meta.h1)}</h2>
        <p>${escapeHtml(meta.description)}</p>
        <p><a href="/custom-soccer-uniforms">Soccer Uniforms</a> | <a href="/custom-football-uniforms">Football Uniforms</a> | <a href="/custom-basketball-uniforms">Basketball Uniforms</a> | <a href="/custom-rugby-uniforms">Rugby Uniforms</a> | <a href="/custom-wrestling-singlets">Wrestling Singlets</a> | <a href="/sportswear-fabrics">Fabrics</a> | <a href="/sublimation-sportswear">Sublimation</a> | <a href="/custom">Start Custom Order</a></p>
      </div>
    </noscript>`;

  html = html.replace('<!-- PRERENDER_NOSCRIPT -->', bodyNoscript);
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

      const item = {
        route,
        parentRoute,
        parentLabel: routesData[parentRoute]?.h1 || mapEntry?.sportName || sportKey,
        name: product.name,
        title: formatProductTitle(product.name),
        description: formatProductDescription(product.name),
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

  // Enrich root /index.html static shell with internal links so non-JS crawlers find 0 orphan pages
  const rootLinksHtml = buildRouteShellHtml('/', {}, categoryProductsMap, allProductsList);
  const cleanRootHtml = baseHtml
    .replace('<!-- PRERENDER_LINKS -->', rootLinksHtml)
    .replace('<!-- PRERENDER_FOOTER -->', footerHtml)
    .replace('<!-- PRERENDER_NOSCRIPT -->', '');
  fs.writeFileSync(INDEX_HTML_PATH, cleanRootHtml, 'utf-8');

  const sitemapEntries = [
    { loc: `${BASE_URL}/`, changefreq: 'daily', priority: '1.00' },
  ];

  // 1. Prerender core, info & canonical sport routes
  const coreEntries = Object.entries(routesData);
  coreEntries.forEach(([route, meta]) => {
    const shellHtml = buildRouteShellHtml(route, meta, categoryProductsMap, allProductsList);
    const html = buildRouteHtml(baseHtml, route, meta, shellHtml, footerHtml);
    writeRouteFiles(route, html);
    sitemapEntries.push({
      loc: meta.canonical,
      changefreq: meta.changefreq || 'weekly',
      priority: meta.priority || '0.80',
    });
  });

  // 2. Prerender all catalog product detail routes & add to sitemap
  allProductsList.forEach((item) => {
    const shellHtml = buildRouteShellHtml(item.route, item, categoryProductsMap, allProductsList);
    const html = buildRouteHtml(baseHtml, item.route, item, shellHtml, footerHtml);
    writeRouteFiles(item.route, html);
    sitemapEntries.push({
      loc: item.canonical,
      changefreq: 'monthly',
      priority: '0.70',
    });
  });

  // 3. Write complete XML sitemap to dist/sitemap.xml & public/sitemap.xml
  const sitemapXml = generateSitemapXml(sitemapEntries);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  // 4. Create 404.html SPA fallback
  fs.copyFileSync(INDEX_HTML_PATH, path.join(DIST_DIR, '404.html'));

  console.log(
    `Pre-rendering complete: ${coreEntries.length} core/sport pages + ${allProductsList.length} product pages. Sitemap written with ${sitemapEntries.length} canonical URLs.`
  );
}

runPrerender();
