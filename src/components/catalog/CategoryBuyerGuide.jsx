import React from 'react';
import { Link } from 'react-router-dom';

const BUYER_CONTENT = {
  soccer: {
    youth: {
      title: 'Youth & Rec League Soccer Uniforms (Ages U6 to U18)',
      desc: '150 GSM micro-interlock fabric paired with flatlock interior seams and heavy drawstring shorts built to wash clean every weekend.',
      bullets: ['Machine-washable stain-resistant knit', 'Youth YXS through YXL sizing', 'Pre-numbered player sets', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'High School Varsity & JV Soccer Kits (NFHS Compliant)',
      desc: 'Built strictly to NFHS contrast rules for numbers, legal crest sizing, and same dye-batch white home jerseys.',
      bullets: ['NFHS number contrast compliant', 'Home white & contrasting away kits', 'Bar-tacked collar & shoulder seams', 'School purchase order (PO) accepted'],
    },
    club: {
      title: 'Competitive Club & Travel Soccer Packages',
      desc: 'Matched home, away, and keeper uniforms alongside sideline tracksuits produced from one approved Pantone batch.',
      bullets: ['Home, Away, Keeper & Training Bibs', 'Deep 4K dye-sublimation print', 'Laser-perforated side panels', 'Direct WhatsApp & email order tracking'],
    },
    womens: {
      title: "Women's & Girls' Cut Soccer Uniforms",
      desc: 'Patterned specifically with narrower shoulder slopes, contoured side seams, and non-sheer double-knit shorts.',
      bullets: ['Women-specific athletic shoulder cut', 'Opaque double-knit polyester', 'Reinforced split-leg hems', 'Youth girls through adult 3XL'],
    },
    subProduct: {
      title: 'Padded Goalkeeper Kits & IFAB Law 4 Color Rules',
      desc: 'High-visibility keeper uniforms with integrated EVA foam elbow and hip padding.',
      linkText: 'Explore Goalkeeper Gear →',
      linkTo: '/custom-goalkeeper-uniforms',
    },
  },
  basketball: {
    youth: {
      title: 'Youth & Rec Basketball Uniforms (YXS to YXL)',
      desc: 'Breathable 160 GSM open-cell mesh with smooth inner finish that stays cool on court floors.',
      bullets: ['Lightweight breathable poly-mesh', 'Triple-stitched drawstring shorts', 'Youth YXS through YXL sizing', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'High School Varsity & JV Basketball (NFHS Compliant)',
      desc: 'Meets NFHS Rule 3-4 number sizing on 180 GSM micro-interlock knit with wide shooter armholes.',
      bullets: ['NFHS Rule 3-4 legal number placement', 'Pro wide-armhole shooting cuts', '2-inch non-roll waistbands', 'Sublimation or stitched tackle twill'],
    },
    club: {
      title: 'AAU Circuit & Travel Tournament Basketball Kits',
      desc: 'Reversible two-layer practice and tournament sets built for back-to-back weekend games.',
      bullets: ['Dual-layer reversible scrimmage sets', 'Reinforced neckline & armholes', '15–25 days bulk • 10 days sample', 'Free express duty-paid shipping (4–7 days)'],
    },
    womens: {
      title: "Women's & Girls' Basketball Uniforms",
      desc: 'Compact armhole openings that prevent gapping, matched with 5-inch to 7-inch inseam court shorts.',
      bullets: ['Contoured armhole coverage', 'Static-free interlock fabric', 'Stay-put athletic waistbands', 'Youth girls through adult 3XL'],
    },
    subProduct: {
      title: 'Dual-Layer Reversible Scrimmage Sets & Warmups',
      desc: 'Two-in-one sublimated reversible jerseys using lightweight air mesh on both sides.',
      linkText: 'Start Reversible Order →',
      linkTo: '/custom',
    },
  },
  football: {
    youth: {
      title: 'Youth Tackle Football Uniforms (Pad-Ready Cuts)',
      desc: '240 GSM interlock jerseys graded over youth shoulder pads paired with slotted elastic waist pants.',
      bullets: ['Generous sleeve cuff over pads', 'Bar-tacked V-neck gussets', 'Integrated or slotted pad pants', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'Varsity & JV Football Jerseys (NFHS Rule 1-5)',
      desc: 'Heavy 260 GSM cowl yokes with spandex side inserts and stitched tackle twill or sublimated numbers.',
      bullets: ['Double-ply shoulder yoke', '8-inch front & 10-inch back numbers', 'Tackle twill or 4K sublimation', 'School purchase orders supported'],
    },
    club: {
      title: 'Semi-Pro & 7v7 Football Packages',
      desc: 'Matched full-contact game sets and lightweight compression jerseys for off-season passing leagues.',
      bullets: ['Compression side gusset flex', 'Reinforced belt-tunnel pants', 'Custom coach polos & sidelines', 'DDP air express delivery'],
    },
    womens: {
      title: "Girls' & Women's Flag & Tackle Football",
      desc: 'Streamlined shoulder and torso grading built for women’s tackle and high school girls flag divisions.',
      bullets: ['Zero-snag contoured jersey cut', 'Pocketless tournament shorts', 'Breathable 180 GSM interlock', 'Youth through adult 3XL'],
    },
    subProduct: {
      title: 'Zero-Snag 7v7 & Flag Football Sets',
      desc: 'Fitted compression uniforms designed specifically for non-contact flag pull rules.',
      linkText: 'Explore Flag Football →',
      linkTo: '/custom-flag-football-uniforms',
    },
  },
  rugby: {
    youth: {
      title: 'Youth & Junior Rugby Kits',
      desc: '260 GSM interlock jerseys that protect young players in tackles without weighing down open-field runs.',
      bullets: ['Reinforced collar loops', 'Elasticated ripstop rugby shorts', 'Youth YXS to YXL sizing', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'High School & Collegiate Rugby Uniforms',
      desc: '280–320 GSM poly-elastane collision jerseys with double-layer shoulder yokes and bar-tacked seams.',
      bullets: ['280–320 GSM poly-elastane', 'Triple-needle bar-tacked stress zones', 'Scrum-ready cotton-twill or ripstop shorts', 'World Rugby Reg 12 compliant'],
    },
    club: {
      title: 'Men’s & Women’s Senior Club Rugby Kits',
      desc: 'Tackle-resistant sublimated kits engineered to endure rucks, mauls, and weekly mud washes.',
      bullets: ['Silicone grip hem option', 'Sublimated sponsor & crest art', 'Zero-minimum single-piece reorders', 'DDP delivery to USA, UK & AU'],
    },
    womens: {
      title: "Women's Rugby & Sevens Match Kits",
      desc: 'Athletic shoulder and hip grading tailored for 15s and 7s tournaments with non-sheer shorts.',
      bullets: ['Tailored women’s athletic fit', 'Reinforced inner-thigh gussets', 'Breathable underarm panels', 'XS through 3XL sizing'],
    },
    subProduct: {
      title: '280–320 GSM Collision Fabric Engineering',
      desc: 'Compare our heavyweight rugby shell weaves and bar-tacked stress-seam construction.',
      linkText: 'Inspect Fabric Specs →',
      linkTo: '/sportswear-fabrics',
    },
  },
  wrestling: {
    youth: {
      title: 'Youth & Club Wrestling Singlets',
      desc: '260–280 GSM 4-way stretch poly-lycra with soft flatlock interior seams and non-pinch leg bands.',
      bullets: ['Zero-chafe 6-thread flatlock seams', 'Non-slip silicone leg grippers', 'Sublimated ink never cracks', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'High School & College Singlets (NFHS Compliant)',
      desc: 'Cut to NFHS underarm and neckline depth regulations with high-contrast red/blue or school home sets.',
      bullets: ['NFHS underarm & cut compliant', 'High-cut or low-cut leg styles', 'Opaque 280 GSM compression lycra', 'School PO billing accepted'],
    },
    club: {
      title: 'Two-Piece Fight Gear & Travel Sets',
      desc: 'Tight-fit compression rash guards paired with pocketless fight shorts and internal waist drawstrings.',
      bullets: ['Sanctioned 2-piece uniform option', 'Anti-slip silicone hem on tops', 'Matching warm-up hoodies & bags', '15–25 days bulk • 10 days sample'],
    },
    womens: {
      title: "Women's & Girls' Freestyle Singlets",
      desc: 'Higher chest and back coverage engineered specifically for female wrestlers without shifting on the mat.',
      bullets: ['Women-specific high-cut torso', 'Double-lined front panel option', 'Secure elastic leg openings', 'Youth girls through adult 3XL'],
    },
    subProduct: {
      title: 'Full-Dye Sublimation on 4-Way Stretch Lycra',
      desc: 'See how ink fuses directly into high-stretch elastane so graphics expand without whitening.',
      linkText: 'Explore Sublimation →',
      linkTo: '/sublimation-sportswear',
    },
  },
  cricket: {
    youth: {
      title: 'Junior & Academy Cricket Kits',
      desc: 'Lightweight 150 GSM UPF-shielded shirts and track trousers built for weekend outdoor innings.',
      bullets: ['Breathable 150 GSM dry-fit knit', 'UPF sun-shielded outdoor weave', 'Youth sizing YXS–YXL', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'Club T20 Coloured Kits & ODI Sets',
      desc: 'Full sublimated T20 jerseys with raglan sleeves, collar plackets, and contrast side ventilation.',
      bullets: ['Raglan bowling shoulder cut', 'Custom sponsor & league crests', 'Button or zip polo collars', 'Matching floppy hats & caps'],
    },
    club: {
      title: 'Traditional Test Whites & Multi-Day Apparel',
      desc: 'Cream and pure-white breathable interlock test shirts, cable-knit style vests, and reinforced trousers.',
      bullets: ['Same-batch white dye matching', 'Grass-stain resistant poly knit', 'Articulated knee trouser panels', 'Worldwide air courier dispatch'],
    },
    womens: {
      title: "Women's Cricket Jerseys & Trousers",
      desc: 'Contoured polo and crew-neck shirts paired with mid-rise athletic trousers for long fielding spells.',
      bullets: ['Women’s contoured shoulder cut', 'Underarm mesh cooling panels', 'Moisture-wicking waistband', 'XS through 3XL sizing'],
    },
    subProduct: {
      title: 'Custom Team Caps & Sun Hats',
      desc: 'Complete your squad kit with 3D-embroidered baggy caps and wide-brim fielding hats.',
      linkText: 'Explore Team Caps →',
      linkTo: '/custom-sports-caps-headwear',
    },
  },
  baseball: {
    youth: {
      title: 'Little League & Youth Travel Baseball Sets',
      desc: 'Easy-wash 200 GSM double-knit jerseys and piped pants engineered for dirt slides and weekend tournaments.',
      bullets: ['2-button or full-button plackets', 'Stain-release double-knit poly', 'Youth YXS to YXL sizing', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'High School Varsity Full-Button & Tackle Twill',
      desc: '250 GSM heavy pro-knit jerseys with stitched multi-layer tackle twill numbers, crests, and braided piping.',
      bullets: ['Stitched tackle twill or sublimation', 'Reinforced knee sliding pants', 'NFHS compliant number heights', 'Matched embroidered caps'],
    },
    club: {
      title: 'Travel Ball & Cage Batting Jackets',
      desc: 'Combine game jerseys with wind-resistant quarter-zip cage jackets and pullover fleece tops.',
      bullets: ['Wind-resistant woven cage tops', 'Custom player names & numbers', 'Archived Pantone dye profiles', 'DDP air shipping to USA'],
    },
    womens: {
      title: "Women's Baseball & Softball Crossover Cuts",
      desc: 'Tailored two-button and V-neck tops cut cleanly for female rosters.',
      bullets: ['Tailored shoulder & hem grading', 'High-flex raglan sleeves', 'Reinforced belt-loop pants', 'XS through 3XL sizing'],
    },
    subProduct: {
      title: 'Stitched Tackle Twill vs. Sublimation',
      desc: 'Compare stitched varsity twill against lightweight all-over sublimated baseball jerseys.',
      linkText: 'Compare Decoration Methods →',
      linkTo: '/sublimation-sportswear',
    },
  },
  softball: {
    youth: {
      title: '8U–14U Youth Fastpitch Softball Uniforms',
      desc: 'Lightweight 180 GSM quick-dry racerbacks and two-button jerseys paired with durable sliding shorts.',
      bullets: ['8U, 10U, 12U, 14U graded fits', 'Two-button & V-neck options', 'Dirt-resistant polyester knit', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'High School Varsity Fastpitch Uniforms',
      desc: 'Double-layer sliding knee pants and sleeveless racerbacks patterned specifically for windmill pitching.',
      bullets: ['Wide shoulder blade clearance', 'Double-knee sliding reinforcement', 'NFHS contrast compliant numbers', 'School PO billing accepted'],
    },
    club: {
      title: 'Tournament Travel Softball Packages',
      desc: 'Mix home jerseys, alternate racerbacks, visors, and team gear bags in one cohesive dye batch.',
      bullets: ['Matching visors & headbands', 'Zero-fade 4K dye sublimation', '15–25 days bulk • 10 days sample', 'Free express duty-paid shipping (4–7 days)'],
    },
    womens: {
      title: "Women's Collegiate & Adult Slowpitch Kits",
      desc: 'Custom jersey cuts from sleeveless to 3/4 raglan sleeves tailored for female athletes.',
      bullets: ['Opaque stretch pant fabrics', 'Custom braided collar piping', 'Individual player sizing', 'XS through 4XL availability'],
    },
    subProduct: {
      title: 'Custom Team Visors & Headwear',
      desc: 'Pair your fastpitch uniforms with custom embroidered visors and adjustable team caps.',
      linkText: 'Explore Team Headwear →',
      linkTo: '/custom-sports-caps-headwear',
    },
  },
  volleyball: {
    youth: {
      title: 'Youth & Club Volleyball Uniforms',
      desc: '180 GSM 4-way stretch interlock tops with breathable underarm zones and matching spandex shorts.',
      bullets: ['Sleeveless & cap-sleeve cuts', 'Flatlock seams prevent floor chafe', 'Youth sizing YXS–YXL', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'Varsity & USAV Libero Jersey Sets',
      desc: 'Contrasting libero jerseys dyed to match your main squad pattern while meeting NFHS/USAV contrast rules.',
      bullets: ['Compliant contrasting libero kit', '4-inch front / 6-inch back numbers', 'Opaque stretch court shorts', 'Long-sleeve & sleeveless options'],
    },
    club: {
      title: 'Travel Volleyball & Beach Apparel',
      desc: 'Full tournament kits including warm-up pullovers, knee-pad friendly shorts, and team backpacks.',
      bullets: ['Overhead spike shoulder flex', 'Zero-peel sublimated graphics', '15–25 days bulk • 10 days sample', 'Free express duty-paid shipping (4–7 days)'],
    },
    womens: {
      title: "Women's & Girls' Athletic Volleyball Cuts",
      desc: 'Contoured raglan and racerback patterns paired with 3-inch, 5-inch, or 7-inch inseam court shorts.',
      bullets: ['3", 5" & 7" short inseam options', 'Wide non-roll waistbands', 'Sweat-wicking poly-elastane', 'XS through 3XL sizing'],
    },
    subProduct: {
      title: 'Stretch Fabric GSM Guide',
      desc: 'See why 190–220 GSM poly-elastane gives optimal snap-back recovery during net play.',
      linkText: 'View Fabric Specs →',
      linkTo: '/sportswear-fabrics',
    },
  },
  'ice-hockey': {
    youth: {
      title: 'Youth Ice Hockey Sweaters & Socks',
      desc: '220–250 GSM heavyweight pro-knit jerseys sized cleanly over youth chest protectors and elbow pads.',
      bullets: ['Pad-ready oversized shoulder cut', 'Double-layer elbow reinforcement', 'Matched sublimated knit socks', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'Varsity & Travel Club Hockey Jerseys',
      desc: 'Lace-up pro collars, fight straps, and stitched tackle twill crests on durable rink-tested mesh.',
      bullets: ['Lace-up & V-neck collar options', 'Optional sewn fight straps', 'Tackle twill or 4K sublimation', 'School PO billing supported'],
    },
    club: {
      title: 'Senior League & Beer-League Custom Sets',
      desc: 'Full home and away hockey jerseys with custom shoulder patches, captain letters, and player numbers.',
      bullets: ['Captain "C" & "A" twill letters', 'Reinforced double-ply yokes', '15–25 days bulk • 10 days sample', 'Free express duty-paid shipping (4–7 days)'],
    },
    womens: {
      title: "Women's & Girls' Ice Hockey & Goalie Cuts",
      desc: 'Dedicated goalie cuts with wider chest and arm gussets alongside tapered skater sizing.',
      bullets: ['Dedicated Goalie Cut sizing', 'Abrasion-resistant pro knit', 'Custom pant shells available', 'Youth through 4XL'],
    },
    subProduct: {
      title: 'Tackle Twill vs. Sublimated Crests',
      desc: 'Compare traditional stitched varsity hockey crests with lightweight sublimated sweaters.',
      linkText: 'Compare Print Methods →',
      linkTo: '/sublimation-sportswear',
    },
  },
  lacrosse: {
    youth: {
      title: 'Youth Lacrosse Jerseys & Reversible Pinnies',
      desc: '160–180 GSM breathable pinhole mesh pinnies and practice sets designed to clear shoulder pads easily.',
      bullets: ['Dual-layer reversible pinnies', 'Wide shoulder pad armholes', 'Youth YXS to YXL sizing', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'High School Men’s & Women’s Lacrosse Kits',
      desc: 'Men’s padded jerseys and motion shorts alongside women’s racerback tops and 2-in-1 athletic skorts.',
      bullets: ['NFHS/USA Lacrosse number sizing', 'Bar-tacked side slits on shorts', '2-in-1 women’s lacrosse skorts', 'Sublimated or twill numbers'],
    },
    club: {
      title: 'Travel & Showcase Tournament Pinnies',
      desc: 'Fast-turnaround reversible sublimated pinnies and shooter shirts for summer showcase events.',
      bullets: ['Free mockup within 12 hours', 'Two-sided full-bleed graphics', 'Matched team duffel bags', 'Free express duty-paid shipping (4–7 days)'],
    },
    womens: {
      title: "Women's Lacrosse Racerbacks & Skorts",
      desc: 'High-wicking racerback tanks paired with opaque spandex-lined skorts for unrestricted midfield speed.',
      bullets: ['Contoured racerback straps', 'Built-in compression undershort', 'Anti-chafe flatlock seams', 'XS through 3XL sizing'],
    },
    subProduct: {
      title: 'Breathable Pinhole Mesh Specs',
      desc: 'Review our 160–220 GSM mesh options engineered for summer tournament heat.',
      linkText: 'Explore Fabric Specs →',
      linkTo: '/sportswear-fabrics',
    },
  },
  'flag-football': {
    youth: {
      title: 'Youth NFL Flag & Rec League Sets',
      desc: '180 GSM smooth interlock jerseys with tucked or fitted hems that stay clear of flag belts.',
      bullets: ['Zero-snag fitted jersey cut', 'Pocketless game shorts included', 'Youth YXS to YXL sizing', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'Girls High School Flag Football Uniforms',
      desc: 'Contoured athletic silhouettes built specifically for sanctioned high school girls flag football.',
      bullets: ['Pocketless rule-compliant shorts', 'Fitted flag-belt waist hemline', '4K full-dye sublimation', 'School PO billing accepted'],
    },
    club: {
      title: '7v7 Travel & Tournament Compression Kits',
      desc: '4-way stretch compression jerseys and matching shorts built for high-speed 7v7 passing circuits.',
      bullets: ['Spandex flex shoulder panels', 'Anti-grab slim compression fit', 'Custom receiver gloves matching kit', 'DDP USA delivery'],
    },
    womens: {
      title: "Women's Collegiate & Adult Flag Kits",
      desc: 'High-recovery poly-spandex uniforms with crisp numbers and zero pocket snag hazards.',
      bullets: ['Female-specific torso grading', 'Soft flatlock interior seams', 'Unlimited custom colours', 'XS through 4XL sizing'],
    },
    subProduct: {
      title: 'Custom Receiver & Grip Gloves',
      desc: 'Match your 7v7 uniform design with custom silicone-palm receiver gloves.',
      linkText: 'Explore Custom Gloves →',
      linkTo: '/custom-sports-gloves',
    },
  },
  esports: {
    youth: {
      title: 'High School & Collegiate Esports Jerseys',
      desc: '160 GSM cool-touch anti-snag interlock jerseys with school crests, gamertags, and sponsor zones.',
      bullets: ['Individual gamertags included', 'Anti-snag cooling micro-mesh', 'Youth & adult XS–5XL sizing', 'MOQ 10 sets or pieces — order 10 sets'],
    },
    highSchool: {
      title: 'Pro Tournament & LAN Event Teamwear',
      desc: 'Seated-ergonomic forward torso patterns that prevent collar bunching during long LAN broadcasts.',
      bullets: ['Seated-cut collar & hem comfort', 'High-contrast broadcast logos', 'V-neck, crew, or quarter-zip', 'Zero setup fee for sponsors'],
    },
    club: {
      title: 'Streamer Hoodies, Sleeves & Arm Compression',
      desc: 'Complete organization merch drops including sublimated arm sleeves, zip hoodies, and player jerseys.',
      bullets: ['Sublimated gaming arm sleeves', 'Heavyweight team zip hoodies', '15–25 days bulk • 10 days sample', 'Free express shipping across 50+ countries'],
    },
    womens: {
      title: "Women's & Unisex Esports Apparel",
      desc: 'Tailored women’s and relaxed unisex silhouettes printed from the same Pantone-matched dye lot.',
      bullets: ['Women’s & unisex size grading', '4K full-bleed artwork', 'Vibrant neon & dark blacks', 'XS through 5XL availability'],
    },
    subProduct: {
      title: '4K All-Over Sublimation Details',
      desc: 'Learn how intricate gradients and sponsor logos bond seamlessly into 160 GSM esports mesh.',
      linkText: 'Explore Sublimation →',
      linkTo: '/sublimation-sportswear',
    },
  },
};

const DEFAULT_BUYER_CONTENT = {
  youth: {
    title: 'Youth & Rec League Uniforms',
    desc: 'Lightweight 160 GSM knit with reinforced collar seams built to survive grass stains and weekly washes.',
    bullets: ['Youth YXS to YXL sizing', 'Stain-resistant interlock polyester', 'Pre-numbered player sets', 'MOQ 10 sets or pieces — order 10 sets'],
  },
  highSchool: {
    title: 'High School Varsity & JV Teamwear (NFHS Compliant)',
    desc: 'Graded to match rulebook requirements for 4-inch front and 8-inch back numbers.',
    bullets: ['NFHS rulebook compliant', '160–320 GSM sport weights', 'Zero-crack dye sublimation', 'School PO billing available'],
  },
  club: {
    title: 'Club & Travel League Tournament Packages',
    desc: 'Unified home, away, and warm-up gear dyed from a single batch so club colours stay identical season to season.',
    bullets: ['Home, away & travel kits', 'Player names & sponsor crests included', 'Moisture-wicking knit', 'DDP air courier delivery'],
  },
  womens: {
    title: "Women's & Girls' Athletic Cut Teamwear",
    desc: 'Specifically graded patterns for female athletes with opaque double-knit fabrics and non-binding waistbands.',
    bullets: ['Women-specific athletic pattern', 'Opaque non-sheer polyester knit', 'Reinforced hip & waist elastic', 'Youth through adult 3XL'],
  },
  subProduct: {
    title: 'Custom Sideline Apparel & Training Gear',
    desc: 'Add matching coach polos, compression base layers, and custom team duffels to your main uniform order.',
    linkText: 'Start Custom Order →',
    linkTo: '/custom',
  },
};

export default function CategoryBuyerGuide({ slug = 'soccer', cleanSport = 'Soccer' }) {
  const content = BUYER_CONTENT[slug] || DEFAULT_BUYER_CONTENT;
  const cards = [
    { num: '01 / YOUTH', data: content.youth },
    { num: '02 / VARSITY', data: content.highSchool },
    { num: '03 / CLUB', data: content.club },
    { num: '04 / WOMENS', data: content.womens },
  ];

  return (
    <section className="w-full py-10 sm:py-12 border-t border-[#E5E5E5]">
      <div className="mb-8 border-b border-black pb-6">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
          Custom {cleanSport} Uniforms By Program Type
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((c) => (
          <div key={c.num} className="bg-white border border-black p-6 flex flex-col justify-between space-y-4 rounded-[6px]">
            <div>
              <span className="font-sans text-[11px] uppercase tracking-widest text-[#525252] block mb-2">
                {c.num}
              </span>
              <h3 className="font-display text-2xl font-bold uppercase text-black mb-2">{c.data.title}</h3>
              <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">{c.data.desc}</p>
            </div>
            <ul className="space-y-1.5 pt-3 border-t border-[#E5E5E5] font-sans text-xs text-black">
              {c.data.bullets.map((b, i) => (
                <li key={i}>&bull; {b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-black text-white p-6 rounded-[6px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h3 className="font-display text-2xl font-bold uppercase">{content.subProduct.title}</h3>
          <p className="text-xs sm:text-sm text-[#D4D4D4]">{content.subProduct.desc}</p>
        </div>
        <Link
          to={content.subProduct.linkTo}
          className="shrink-0 px-5 py-3 bg-white text-black border border-white hover:bg-black hover:text-white font-sans text-xs uppercase tracking-widest transition-colors rounded-[6px]"
        >
          {content.subProduct.linkText}
        </Link>
      </div>
    </section>
  );
}
