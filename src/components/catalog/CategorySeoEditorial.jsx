import React from 'react';
import { Link } from 'react-router-dom';

const EDITORIAL_BY_SPORT = {
  soccer: {
    heading: 'Sublimated Soccer Uniforms & Goalkeeper Manufacturing Guide',
    sections: [
      {
        h3: 'Matchday Soccer Kits for Clubs, Schools & Youth Academies',
        paragraphs: [
          'Zarko Sportswear manufactures custom soccer uniforms directly from Sialkot for club organizations, high school varsity rosters, and youth recreational academies worldwide. Every jersey runs 150–160 GSM breathable moisture-wicking interlock paired with laser-perforated side panels and matte non-sheer match shorts built for 90-minute pitch endurance.',
          'Order standard uniform sets from $17.16 per set (501–1000 pcs) up to $28.50 (1–20 pcs), standalone jerseys from $10.03, and reversible scrimmage sets from $23.11—with MOQ 10 sets or pieces even for single mid-season replacement kits.',
        ],
      },
      {
        h3: 'Zero-Minimum Reorders & Padded Goalkeeper Packages',
        paragraphs: [
          'Your approved Pantone dye profile and crest artwork remain archived, so clubs can reorder single player kits later with zero minimum quantity. Include contrasting IFAB Law 4 goalkeeper tops (From $10.67), training shirts (From $9.21), and team socks (From $7.04) inside the same color-matched order.',
          'Every USD rate covers fabric, cut and sew, player names and numbers, private woven labelling, packaging, free 4–7 day express shipping (DHL/FedEx/UPS across 50+ countries), and import duty.',
        ],
      },
    ],
  },
  football: {
    heading: 'Custom American Football & Gridiron Manufacturing Standards',
    sections: [
      {
        h3: 'Pad-Ready Tackle Jerseys, Dazzle Cowls & Stitched Twill',
        paragraphs: [
          'Designed over varsity and youth shoulder pads, ZARKO American football game jerseys (From $14.66) combine 240–260 GSM heavyweight pro-interlock bodies with 220 GSM reinforced dazzle cowls and spandex side flex panels. Triple-needle bar-tacked yokes resist turf grabs and four quarters of hard tackling.',
          'Schools and semi-pro programs can specify lightweight edge-to-edge 4K sublimation or raised stitched tackle twill numbers adhering strictly to NFHS Rule 1-5 and NCAA uniform contrast standards, with zero setup or artwork fees.',
        ],
      },
      {
        h3: 'Practice Mesh, 7v7 Compression & Quote-Configured Pad Pants',
        paragraphs: [
          'Bundle reversible or porthole practice jerseys (From $10.19), compression base-layer shirts (From $13.81), and coaching quarter-zip pullovers (From $17.72) alongside your game uniform run. Integrated 7-pad pants, slotted pants, girdles, and custom grip gloves are configured and quoted precisely to your pad spec.',
          'Order 1 sample at the 1–20 price (10 days production, credited in full against bulk), review Free mockup within 12 hours with unlimited revisions, and receive bulk orders in 15–25 days with free duty-paid express shipping.',
        ],
      },
    ],
  },
  'flag-football': {
    heading: 'Zero-Snag Flag Football & 7v7 Uniform Engineering',
    sections: [
      {
        h3: 'Girls High School Flag & Competitive 7v7 Compression Jerseys',
        paragraphs: [
          'Tournament rules require streamlined hems and pocketless shorts so defenders cannot grab loose fabric near flag belts. Our custom flag football compression jerseys (From $12.90) and hooded 7v7 jerseys (From $15.74) use 180–220 GSM high-recovery 4-way stretch interlock.',
          'Combine pocketless 7v7 game shorts (From $9.05) and high-tight compression pants (From $11.59) with custom player names and contrasting league numbers included at all-inclusive 6-tier USD pricing.',
        ],
      },
      {
        h3: 'Youth NFL Flag Rosters with Zero Minimum Order',
        paragraphs: [
          'Outfitting an 8-player park league squad or a 300-player regional association works on the same factory line with zero minimum order (order from 10 sets). Free digital proofs arrive within 12 hours with free 4–7 day express shipping worldwide.',
        ],
      },
    ],
  },
  baseball: {
    heading: 'Custom Button-Down Baseball Uniforms & Piped Pants Guide',
    sections: [
      {
        h3: 'Full-Button, Two-Button & V-Neck Sublimated Jerseys',
        paragraphs: [
          'Cut from stain-release 220–250 GSM double-knit and pin-mesh polyester, ZARKO custom baseball jerseys keep diamond clubs crisp from spring scrimmages through fall playoffs. Choose full-button varsity plackets (From $12.40), two-button Henley cuts (From $11.66), sleeveless tops, or V-neck practice jerseys (From $10.19).',
          'Customize chest scripts, pinstripes, sleeve flags, and player numbers via breathable 4K sublimation or multi-layer stitched tackle twill with zero screen or setup charges.',
        ],
      },
      {
        h3: 'Piped Game Pants, Knickers & Dugout Warmups',
        paragraphs: [
          'Complete your roster kit with double-knee reinforced baseball pants (From $12.76), belted knickers (From $12.76), wind-resistant cage jackets (From $17.72), dugout jackets (From $17.72), and custom stirrup socks (From $7.04). Youth YXS–YXL and Adult XS–4XL sizes mix freely with MOQ 10 sets or pieces.',
        ],
      },
    ],
  },
  'ice-hockey': {
    heading: 'Heavyweight Pro-Knit Ice Hockey Sweaters & Team Gear',
    sections: [
      {
        h3: 'Pad-Cleared Skater Cuts, Goalie Cuts & Double-Layer Elbows',
        paragraphs: [
          'Built for rink boards and heavy puck impact, ZARKO custom ice hockey jerseys (From $11.66) are stitched from 250–260 GSM heavyweight pro air-knit polyester with double-reinforced elbows, shoulder yokes, lace-up or V-neck pro collars, and optional pro fight straps.',
          'Order tapered Youth/Adult skater patterns alongside wide-torso Goalie cuts, Captain C/A chest letters, and matching pant shells (From $17.72) or knit hockey socks (From $7.04) dyed to exact school Pantone codes.',
        ],
      },
      {
        h3: 'All-Inclusive Factory Pricing & Free Express Rink Delivery',
        paragraphs: [
          'Sublimated player names, crest layouts, woven private labelling, and free 4–7 day duty-paid express courier delivery across the US, Canada, and Europe are built straight into every tier price with zero minimum order.',
        ],
      },
    ],
  },
  lacrosse: {
    heading: 'Sublimated Lacrosse Jerseys, Reversible Pinnies & Skorts',
    sections: [
      {
        h3: 'Men’s Padded Cuts & Women’s 2-in-1 Performance Skorts',
        paragraphs: [
          'On the lacrosse field, stick-check resilience and summer breathability matter equally. Outfit men’s programs with 200 GSM interlock jerseys (From $11.66), dual-layer reversible pinhole-mesh pinnies (From $10.50), and motion shorts (From $9.05), or equip women’s squads with racerbacks (From $10.50) and 2-in-1 skorts (From $11.59).',
          'All Youth, High School, and Showcase orders qualify for Free mockup within 12 hours, unlimited revisions, and zero-minimum fill-in reorders.',
        ],
      },
    ],
  },
  gym: {
    heading: 'Private Label Activewear & OEM Gym Apparel Manufacturing',
    sections: [
      {
        h3: 'Launch Activewear & Compression Lines with Zero Minimum Barrier',
        paragraphs: [
          'Fitness startups, athletic studios, and gym apparel brands partner with ZARKO to manufacture custom 220–260 GSM nylon-spandex compression tops, seamless-look shorts, brushed French terry hoodies (300–380 GSM), and laser-perforated training tees with custom woven neck labels, hangtags, silicone transfers, and 3D embroidery.',
          'Start with 1 sample (10-day production, credited in full against your bulk run) to verify compression stretch and fit before scaling wholesale production with free 4–7 day express duty-paid delivery across 50+ countries.',
        ],
      },
      {
        h3: 'Transparent Custom Spec Quotes & Bundled Apparel Pricing',
        paragraphs: [
          'Because OEM gym apparel often requires custom blended fabrics, metallic/silicone trims, and custom woven branding hardware, items inside this category are Price on Quote—free of any design or setup fees, with 50% deposit / 50% before dispatch payment terms (orders under $500 paid upfront; quotes valid 30 days).',
        ],
      },
    ],
  },
  basketball: {
    heading: 'NFHS Custom Basketball Jerseys & Reversible AAU Uniforms Guide',
    sections: [
      {
        h3: 'Single-Layer Pro Mesh & Dual-Layer Reversible AAU Sets',
        paragraphs: [
          'Outfit local rec teams, travel AAU circuits, and varsity high schools with breathable 180 GSM open-cell mesh uniforms (From $20.19 per full set) or dual-layer 150 GSM reversible basketball kits (From $26.49 per set). Contoured women’s armholes, wide shooter cuts, and 2-inch non-roll waistbands meet NFHS Rule 3-4 contrast guidelines.',
          'Pair uniform orders with shooting shirts (From $13.12), performance court shorts (From $11.59), and practice tees (From $9.21)—all covered under our 6-tier all-inclusive USD pricing with MOQ 10 sets or pieces.',
        ],
      },
    ],
  },
  softball: {
    heading: 'Fastpitch & Slowpitch Softball Uniforms for Schools & Leagues',
    sections: [
      {
        h3: 'Built for Windmill Pitching & Dirt Sliding Protection',
        paragraphs: [
          'Our fastpitch softball uniforms pair lightweight 180–200 GSM moisture-wicking sleeveless racerbacks (From $10.50), two-button jerseys (From $11.66), and full-button tops (From $12.40) with double-layer reinforced knee sliding pants (From $12.76) and knickers (From $12.76).',
          'Whether ordering 1 replacement piece or full league packages for Manhattan NY and Tri-State programs, every price includes custom names, numbers, crests, private labelling, and free 4–7 day express duty-paid delivery.',
        ],
      },
    ],
  },
};

export default function CategorySeoEditorial({ slug = '', cleanSport = 'Sportswear' }) {
  const entry = EDITORIAL_BY_SPORT[(slug || '').toLowerCase()];
  if (!entry) return null;

  return (
    <article className="py-10 sm:py-12 border-t border-[#E5E5E5] space-y-6">
      <div className="border-b border-black pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <h2 className="font-display text-3xl font-extrabold uppercase text-black">
          {entry.heading}
        </h2>
        <span className="font-sans text-xs uppercase text-[#525252]">
          MOQ 10 Sets or Pieces • Free Express Shipping (Duty Paid)
        </span>
      </div>

      <div className={`grid grid-cols-1 ${entry.sections.length > 1 ? 'md:grid-cols-2' : ''} gap-6`}>
        {entry.sections.map((sec) => (
          <div key={sec.h3} className="border border-[#E5E5E5] bg-[#FAFAFA] p-6 rounded-[6px] space-y-2.5">
            <h3 className="font-display text-xl font-bold uppercase text-black">{sec.h3}</h3>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="text-xs sm:text-sm text-[#525252] leading-relaxed">{p}</p>
            ))}
          </div>
        ))}
      </div>

      <div className="bg-black text-white p-6 rounded-[6px] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display text-2xl font-bold uppercase">
            Free {cleanSport} Digital Mockup within 12 hours
          </h3>
          <p className="text-xs text-[#D4D4D4]">
            Order 10 sets with zero design/setup fees. Sample in 10 days (credited in full against bulk); 15–25 days bulk production; free 4–7d express delivery across 50+ countries.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/custom"
            className="px-5 py-3 bg-white text-black font-sans text-xs font-semibold uppercase tracking-widest rounded-[6px] hover:bg-[#E5E5E5] transition-colors"
          >
            Request Free Mockup
          </Link>
          <Link
            to="/builder"
            className="px-5 py-3 border border-white text-white font-sans text-xs font-semibold uppercase tracking-widest rounded-[6px] hover:bg-white hover:text-black transition-colors"
          >
            Launch 3D Builder
          </Link>
        </div>
      </div>
    </article>
  );
}
