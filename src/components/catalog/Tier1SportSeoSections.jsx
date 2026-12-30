import React from 'react';
import { Link } from 'react-router-dom';

const TIER1_CONTENT = {
  soccer: {
    relatedLink: { to: '/blogs/custom-soccer-uniforms-clubs-schools-guide', label: 'Soccer Kits & Dye Lot Guide' },
    sections: [
      {
        h2: 'Soccer Jersey and Shorts Sets',
        body: 'Outfit USA schools, travel clubs, and youth academies with matched home, away, and goalkeeper soccer jersey and shorts sets. Choose crewneck, V-neck, or collared match silhouettes with matching sublimated team socks, all produced from the same Pantone dye lot so every player matches cleanly under stadium lights. Minimum order is 10 sets with factory direct pricing.',
      },
      {
        h2: 'Fabrics for Match and Training',
        body: 'Match jerseys are cut from lightweight 150–160 GSM moisture-wicking interlock polyester with breathable perforated side panels to release heat across 90 minutes. Training tops and warmup pinnies use durable snag-resistant mesh that handles daily turf drills and weekly washes without losing shape or color vibrancy.',
      },
      {
        h2: 'Names, Numbers and Club Logos',
        body: 'Full 4K dye-sublimation bonds club crests, front sponsor marks, sleeve patches, player names, and back numbers directly into the fabric fibers. Graphics never crack, peel, or add stiff plastic weight. Send your crest or rough sketch for a free digital mockup within 12 hours before production starts.',
      },
      {
        h2: 'Youth and Adult Sizes',
        body: 'Mix Youth (YXS–YXL), Women’s athletic cuts, and Adult (XS–4XL) sizing in the same 10-set team order. Standard North American grading ensures consistent chest, torso length, and short inseam fit across every division from U8 recreation leagues to varsity and semi-pro squads.',
      },
    ],
  },
  football: {
    relatedLink: { to: '/blogs/custom-american-football-uniforms-buyer-guide', label: 'American Football Buyer Guide' },
    sections: [
      {
        h2: 'Padded Football Jerseys and Pants',
        body: 'Built specifically for American football—never confused with soccer—our custom football jerseys are engineered to clear varsity, JV, and youth shoulder pads comfortably. Heavyweight double-ply shoulder yokes and reinforced elastic sleeve cuffs pair with slotted belt-tunnel or integrated 7-pad game pants for full-contact durability.',
      },
      {
        h2: 'Game and Practice Sets',
        body: 'Order complete home and away American football game uniforms alongside breathable mesh practice jerseys and compression base layers. Bar-tacked stress zones, reinforced collars, and four-way stretch side gussets hold up through four quarters of blocking, grabbing, and turf abrasion. Minimum order is 10 sets.',
      },
      {
        h2: 'Names, Numbers and Team Logos',
        body: 'Choose lightweight 4K full-dye sublimation or classic multi-layer stitched tackle twill front/back numbers, TV sleeve numbers, and mascot crests. Every lettering layout is checked for high-contrast visibility and rulebook proportion on your free mockup within 12 hours.',
      },
      {
        h2: 'Youth and Adult Sizes',
        body: 'Graded American football sizing runs from Youth Small–XL through Adult S–5XL, with lineman-friendly stretch cuts and skill-position tapered fits available in one combined roster order shipped duty paid to the USA.',
      },
    ],
  },
  basketball: {
    relatedLink: { to: '/blogs/reversible-basketball-jerseys-bulk-guide', label: 'Reversible Basketball Bulk Guide' },
    sections: [
      {
        h2: 'Reversible Basketball Jerseys',
        body: 'As a direct custom basketball uniforms manufacturer serving USA teams, we produce dual-layer reversible basketball jerseys designed for AAU tournaments, school practices, and leagues that need home and away looks in one piece. Breathable bonded mesh layers keep colors completely opaque with zero bleed-through.',
      },
      {
        h2: 'Jersey and Shorts Sets',
        body: 'Order single-layer game-day jersey and shorts sets with wide shooter armholes, tailored V-neck or crewneck collars, and deep side-pocket or clean pro-hem basketball shorts. Minimum order is 10 sets with matching shooting shirts and warmup pullovers available.',
      },
      {
        h2: 'Names, Numbers and Team Logos',
        body: 'All team names, front/back player numbers, mascot graphics, and trim stripes are dyed directly into the yarn using 4K sublimation—or finished with stitched tackle twill for traditional varsity programs. Free digital mockups arrive within 12 hours.',
      },
      {
        h2: 'Youth and Adult Sizes',
        body: 'Mix Boys, Girls, Women’s, and Men’s cuts from Youth YXS–YXL through Adult XS–4XL in a single 10-set order, individually bagged by player number and shipped duty paid across the USA.',
      },
    ],
  },
  rugby: {
    relatedLink: { to: '/blogs/rugby-jerseys-reinforced-shoulders-guide', label: 'Reinforced Shoulders Rugby Guide' },
    sections: [
      {
        h2: 'Rugby Jerseys with Reinforced Shoulders',
        body: 'Our custom rugby jerseys feature double-layer reinforced shoulder panels engineered specifically for high-impact scrums, rucks, mauls, and tackles. Reinforced shoulder yokes, collar loops, and armhole gussets resist tearing and grabbing throughout demanding USA club and collegiate seasons.',
      },
      {
        h2: 'Heavy Fabric and Strong Stitching',
        body: 'Cut from heavyweight 280–320 GSM anti-rip poly-elastane knit, every jersey uses triple-needle stitching, bar-tacked stress points, and flatlock interior seams to eliminate chafing while maintaining athletic stretch across contact zones.',
      },
      {
        h2: 'Jersey, Shorts and Socks Sets',
        body: 'Complete your club strip with matching reinforced rugby shorts featuring heavy-duty waistbands and grip panels, plus knit team socks dyed to match your jersey hoops and stripes. Minimum order is 10 sets with free mockups within 12 hours.',
      },
      {
        h2: 'Youth and Adult Sizes',
        body: 'Combine forward scrum-fit and backline semi-fit silhouettes across Youth YXS–YXL and Adult XS–4XL in a single factory direct order shipped duty paid to USA clubs.',
      },
    ],
  },
  wrestling: {
    relatedLink: { to: '/blogs/custom-wrestling-singlets-usa-teams-guide', label: 'Wrestling Singlet Fit & Fabric Guide' },
    sections: [
      {
        h2: 'Sublimated Wrestling Singlet Styles',
        body: 'Equip USA high schools, youth clubs, and tournament squads with custom wrestling singlets built to competition cut lines. Choose traditional high-cut, low-cut freestyle/folkstyle, or sanctioned two-piece compression shirt and fight short sets. Minimum order is 10 pieces with factory direct pricing.',
      },
      {
        h2: 'Fabric and Fit for the Mat',
        body: 'Every wrestling singlet is cut from heavyweight 280 GSM four-way stretch poly-spandex (lycra) with non-slip silicone leg grippers and smooth 6-thread flatlock seams that sit flat against the skin to prevent mat burn. High-density penetration sublimation keeps deep blacks and bold colors opaque under full stretch.',
      },
      {
        h2: 'Team Colors, Names and Logos',
        body: 'Customize mascots, side panels, school lettering, sponsor marks, and individual wrestler names with zero cracking or peeling. Receive a free digital mockup within 12 hours showing front, back, and side seam alignment.',
      },
      {
        h2: 'Youth and Adult Sizes',
        body: 'Full North American wrestling sizing covers Youth YXS–YXL and Adult XS–4XL so every weight class gets a locked-in athletic fit in one combined 10-piece order delivered duty paid to the USA.',
      },
    ],
  },
  cricket: {
    relatedLink: { to: '/blogs/custom-cricket-uniforms-colored-white-kits-guide', label: 'Cricket Colored & White Kits Guide' },
    sections: [
      {
        h2: 'Cricket Jersey and Trouser Sets',
        body: 'Supply USA cricket clubs, academies, and corporate leagues with custom cricket jersey and trouser sets built for long hours in the sun. Choose short-sleeve or long-sleeve collared shirts with vented back mesh paired with flexible athletic match trousers. Minimum order is 10 sets.',
      },
      {
        h2: 'Colored and White Cricket Kits',
        body: 'Order vibrant full-dye sublimated T20 and one-day colored kits alongside crisp moisture-wicking traditional test whites with subtle contrast piping. Breathable 160–180 GSM performance fabrics keep bowlers and batters cool across weekend doubleheaders.',
      },
      {
        h2: 'Names, Numbers and Sponsor Logos',
        body: 'Include club crests, front/sleeve/back sponsor logos, player names, and jersey numbers seamlessly infused into the yarn via 4K sublimation—no heavy vinyl heat transfers that trap heat. Free digital mockups arrive within 12 hours.',
      },
      {
        h2: 'Youth and Adult Sizes',
        body: 'Mix Youth YXS–YXL and Adult XS–4XL across men’s and women’s squad rosters in one 10-set order, shipped duty paid to your USA club address.',
      },
    ],
  },
  baseball: {
    relatedLink: { to: '/blogs/custom-baseball-uniforms-youth-league-guide', label: 'Baseball Youth League Guide' },
    sections: [
      {
        h2: 'Button-Up and Pullover Baseball Jerseys',
        body: 'Outfit USA high schools, travel ball teams, and youth leagues with custom full-button, two-button, V-neck pullover, and sleeveless baseball jerseys. Lightweight moisture-wicking athletic knit keeps players comfortable from spring training through playoff tournaments. Minimum order is 10 sets.',
      },
      {
        h2: 'Pants, Caps and Full Sets',
        body: 'Build complete uniforms by pairing jerseys with full-length piped pants, knicker pants, structured embroidered caps, sliding shorts, and team stirrup socks. Reinforced knee zones and heavy elastic waistbands handle dirt slides and weekly washing.',
      },
      {
        h2: 'Names, Numbers and Team Logos',
        body: 'Pick crisp 4K full-dye sublimation or classic sewn multi-layer tackle twill wordmarks, script lettering, sleeve patches, and back numbers. Preview every seam and script angle on your free digital mockup within 12 hours.',
      },
      {
        h2: 'Youth and Adult Sizes',
        body: 'Full North American baseball grading runs Youth YXS–YXL through Adult XS–4XL so entire little league, varsity, and adult wood-bat rosters order together with duty paid USA delivery.',
      },
    ],
  },
  softball: {
    relatedLink: { to: '/blogs/custom-fastpitch-softball-uniforms-girls-women-guide', label: 'Fastpitch Softball Sizing Guide' },
    sections: [
      {
        h2: 'Fastpitch Jerseys, Pants and Socks',
        body: 'Purpose-built for USA fastpitch and slowpitch softball programs, our lineup features racerback sleeveless tops, two-button jerseys, short-sleeve V-necks, high-mobility sliding pants, knickers, and matching team socks. Minimum order is 10 sets with factory direct pricing.',
      },
      {
        h2: 'Girls and Women Sizing',
        body: 'Unlike boxy men’s baseball blocks, our fastpitch softball uniforms use tailored girls’ and women’s athletic sizing with comfortable shoulder room, tapered waists, and stretch pants engineered for pitching, catching, and base-stealing agility.',
      },
      {
        h2: 'Names, Numbers and Team Logos',
        body: 'Full 4K dye-sublimation bonds vibrant neon, pastel, and varsity colors, player names, numbers, and team crests directly into breathable polyester knit so graphics never peel after dusty slides. Free digital mockups arrive within 12 hours.',
      },
      {
        h2: 'Tournament Team Orders',
        body: 'Outfitting multiple travel squads or weekend tournament rosters? Mix youth girls’ and adult women’s sizes inside a single order with Pantone color repeatability for future player additions, shipped duty paid across the USA.',
      },
    ],
  },
  volleyball: {
    relatedLink: { to: '/blogs/custom-volleyball-uniforms-libero-rules-guide', label: 'Libero & Volleyball Kit Guide' },
    sections: [
      {
        h2: 'Volleyball Jersey and Shorts Sets',
        body: 'Equip USA high schools, club programs, and recreational leagues with custom volleyball jersey and shorts sets engineered for unrestricted overhead reach, diving, and lateral court movement. Choose short-sleeve, cap-sleeve, sleeveless, or long-sleeve match tops paired with stretch poly-spandex shorts. Minimum order is 10 sets.',
      },
      {
        h2: 'Libero and Team Jersey Styles',
        body: 'Order contrasting NFHS/NCAA-compliant libero jerseys alongside your main squad set in one dye-matched production run so color separation and number visibility pass referee checks on game day.',
      },
      {
        h2: 'Names, Numbers and Team Logos',
        body: 'Sublimated team names, front/back numbers, school mascots, and sponsor marks integrate seamlessly into soft moisture-wicking interlock fabric—zero stiff patches or cracking prints. Free digital mockups arrive within 12 hours.',
      },
      {
        h2: 'Youth and Adult Sizes',
        body: 'Tailored Girls’, Women’s, Boys’, and Men’s cuts span Youth YXS–YXL through Adult XS–4XL so every player gets a clean court-ready fit, delivered duty paid directly to the USA.',
      },
    ],
  },
  lacrosse: {
    relatedLink: { to: '/custom-football-uniforms', label: 'American Football Uniforms' },
    sections: [
      {
        h2: 'Custom Lacrosse Jerseys, Pinnies and Shorts',
        body: 'Equip USA high school, club, and collegiate lacrosse programs with breathable game-day jerseys, dual-layer reversible practice pinnies, shooter shirts, and athletic lacrosse shorts or kilts. Reinforced shoulder and armhole seams handle heavy stick checks and pad friction throughout the season. Minimum order is 10 sets with factory direct pricing.',
      },
      {
        h2: 'Pinhole Mesh and Performance Interlock',
        body: 'Match tops are cut from 180–220 GSM abrasion-resistant interlock polyester with breathable pinhole mesh panels that dump heat during fast-break transitions. Reversible pinnies use bonded lightweight mesh so dark and white sides stay fully opaque with zero bleed-through.',
      },
      {
        h2: 'Names, Numbers and Team Crests',
        body: 'Full 4K dye-sublimation embeds school mascots, front/back player numbers, sleeve stripes, and sponsor logos directly into the yarn—zero stiff vinyl that cracks under shoulder pads. Send your logo or sketch for a free digital mockup within 12 hours before production begins.',
      },
      {
        h2: 'Youth, Boys, Girls and Collegiate Sizing',
        body: 'Order Boys’ pad-clearance cuts, tailored Girls’ and Women’s silhouettes, and Adult XS–4XL sizes together inside one 10-set team order. Every jersey is individually bagged by player number and delivered duty paid to your USA address.',
      },
    ],
  },
  'ice-hockey': {
    relatedLink: { to: '/custom-rugby-uniforms', label: 'Heavy-Duty Rugby Uniforms' },
    sections: [
      {
        h2: 'Pro-Knit Ice Hockey Jerseys and Socks',
        body: 'Outfit USA youth associations, high school varsity teams, and adult beer-league squads with custom ice hockey sweaters, matching sublimated or knit hockey socks, and team shells. Double-layer reinforced elbows and shoulder yokes resist board friction and stick contact across full seasons. Minimum order is 10 sets.',
      },
      {
        h2: '220–260 GSM Heavyweight Fabrics',
        body: 'Built from durable 220–260 GSM pro-knit air polyester with moisture-wicking underarm mesh gussets, our hockey jerseys stay structured over chest protectors without trapping excess heat on the bench. Bar-tacked stress zones and reinforced fight straps are available for competitive tiers.',
      },
      {
        h2: 'Sublimation and Stitched Tackle Twill Crests',
        body: 'Choose lightweight full-dye sublimation for bold modern gradients or classic zig-zag stitched tackle twill front crests, TV sleeve numbers, and back lettering for traditional varsity looks. Preview every seam and number proportion on your free mockup within 12 hours.',
      },
      {
        h2: 'Youth, Adult and Goalie Cuts',
        body: 'Combine Youth YXS–YXL, Adult S–5XL, and generously graded Goalie cuts inside a single 10-set order, complete with matching dye-lot Pantone color repeatability and duty paid USA air delivery.',
      },
    ],
  },
  'flag-football': {
    relatedLink: { to: '/custom-football-uniforms', label: 'American Football Uniforms' },
    sections: [
      {
        h2: '7v7 and Flag Football Uniform Sets',
        body: 'Built for USA youth leagues, high school girls’ flag football, and competitive 7v7 travel tournaments, our custom flag football uniforms pair lightweight athletic jerseys or compression tops with rule-compliant pocketless shorts. Minimum order is 10 sets with factory direct pricing.',
      },
      {
        h2: 'Zero-Snag Stretch Interlock Fabric',
        body: 'Cut from 160–180 GSM zero-snag moisture-wicking interlock polyester with four-way stretch, jerseys resist accidental flag-grab pulls and turf tears while keeping players cool under summer tournament sun. Smooth flatlock seams prevent chafing across rapid lateral cuts.',
      },
      {
        h2: 'Bold Sublimated Colors, Names and Numbers',
        body: 'Full 4K dye-sublimation unlocks unlimited team colors, neon accents, camo or geometric patterns, crisp front/back numbers, and roster names with zero design or setup fees. Receive a free digital mockup within 12 hours to approve before we cut fabric.',
      },
      {
        h2: 'Youth, Girls and Adult League Sizing',
        body: 'Mix Boys’, Girls’, Women’s, and Men’s cuts from Youth YXS–YXL through Adult XS–4XL in one combined order, packed by squad and shipped duty paid across the USA.',
      },
    ],
  },
  esports: {
    relatedLink: { to: '/custom-soccer-uniforms', label: 'Custom Soccer Uniforms' },
    sections: [
      {
        h2: 'Custom Esports Jerseys, Hoodies and Sleeves',
        body: 'Supply USA collegiate esports programs, LAN tournament teams, and gaming organizations with custom crew, V-neck, or quarter-zip esports jerseys alongside matching zip-up hoodies, joggers, and arm sleeves. Minimum order is 10 pieces with factory direct pricing.',
      },
      {
        h2: 'Cooling Anti-Snag Micro-Mesh',
        body: 'Engineered from ultra-light 150–160 GSM cooling micro-mesh polyester with smooth soft-hand drape, our esports jerseys stay breathable under stage lights and long broadcast blocks while resisting desk-edge snagging.',
      },
      {
        h2: 'Gamertags, Sponsor Locks and Stage Graphics',
        body: 'High-resolution 4K sublimation reproduces intricate cyber gradients, tiny sponsor logos, tournament badges, and individual player gamertags with sharp edge fidelity—zero heavy vinyl that peels in the wash. Free digital mockups arrive within 12 hours.',
      },
      {
        h2: 'Relaxed Seated Fit Across All Sizes',
        body: 'Graded unisex, women’s, and youth silhouettes span Youth YXS–YXL through Adult XS–5XL with a relaxed seated torso cut so rosters stay comfortable on stage and during multi-day LAN events, shipped duty paid to the USA.',
      },
    ],
  },
  goalkeeper: {
    relatedLink: { to: '/custom-soccer-uniforms', label: 'Custom Soccer Uniforms' },
    sections: [
      {
        h2: 'Padded Goalkeeper Jerseys and Shorts',
        body: 'Protect keepers across USA soccer clubs, academies, and schools with long-sleeve and short-sleeve custom goalkeeper jerseys featuring optional ergonomic foam padding at the elbows and shoulders, paired with matching padded keeper shorts and tall team socks. Minimum order is 10 sets or pieces.',
      },
      {
        h2: 'Abrasion-Resistant Knit and Breathable Mesh',
        body: 'Goalkeeper tops combine tough 160–180 GSM anti-abrasion interlock on dive zones with vented underarm mesh to dump heat during active box play. Reinforced double-stitched seams handle repeated turf dives without ripping.',
      },
      {
        h2: 'High-Visibility Colors and Team Branding',
        body: 'Sublimate neon volt, coral, teal, or classic monochrome patterns that contrast cleanly against field players and pass referee checks. Club crests, sponsor logos, and player numbers fuse permanently into the fibers with a free mockup within 12 hours.',
      },
      {
        h2: 'Youth and Adult Keeper Sizing',
        body: 'Mix Youth YXS–YXL and Adult XS–4XL sizes across your club’s entire goalkeeper pool in one 10-piece order with Pantone repeatability for mid-season additions and duty paid USA delivery.',
      },
    ],
  },
  'field-hockey': {
    relatedLink: { to: '/custom-softball-uniforms', label: 'Fastpitch Softball Uniforms' },
    sections: [
      {
        h2: 'Field Hockey Jerseys, Skorts and Team Kits',
        body: 'Outfit USA high schools, club academies, and collegiate field hockey squads with custom NFHS and NCAA-compliant sleeveless, cap-sleeve, and short-sleeve jerseys paired with athletic skorts featuring built-in compression liners and matching socks. Minimum order is 10 sets.',
      },
      {
        h2: 'Moisture-Wicking Interlock and Stretch Skorts',
        body: 'Tops use lightweight 180 GSM breathable polyester interlock for unrestricted stick-handling mobility, while skorts and shorts are built from durable 220 GSM four-way stretch poly-spandex that stays opaque through lunges and sprints.',
      },
      {
        h2: 'Sublimated Numbers, Crests and School Colors',
        body: 'Full 4K dye-sublimation bonds school colors, front/back player numbers, mascots, and sponsor marks cleanly into the yarn—zero heavy peeling prints. Review every color and number spec on your free digital mockup within 12 hours.',
      },
      {
        h2: 'Girls, Women and Youth Sizing',
        body: 'Tailored Girls’ and Women’s athletic cuts cover Youth YXS–YXL through Adult XS–4XL so varsity, JV, and travel squads order together in one combined shipment delivered duty paid to the USA.',
      },
    ],
  },
  gym: {
    relatedLink: { to: '/sportswear-fabrics', label: 'Sportswear Fabrics & GSM Specs' },
    sections: [
      {
        h2: 'Private Label Gym and Activewear Manufacturing',
        body: 'Launch or expand your USA fitness brand, training facility apparel line, or team sideline collection with custom performance tees, compression rash guards, squat-proof leggings, athletic shorts, and heavyweight hoodies. Minimum order is 10 sets or pieces per design with factory direct pricing.',
      },
      {
        h2: 'Compression Lycra, Dry-Fit and Heavy French Terry',
        body: 'Select 150–160 GSM cooling dry-fit poly for training tees, 240–280 GSM high-recovery nylon/poly-spandex for compression tops and leggings, or 320–380 GSM combed cotton-poly fleece and French terry for gym hoodies and joggers.',
      },
      {
        h2: 'OEM Branding, Woven Labels and Packaging',
        body: 'Customize pieces with 4K sublimation, 3D puff embroidery, silicone heat transfers, screen printing, custom woven neck labels, hang tags, and individual polybag packaging. Preview every placement on a free digital mockup within 12 hours.',
      },
      {
        h2: 'Inclusive Men’s, Women’s and Youth Grading',
        body: 'Mix Men’s athletic fits, Women’s contoured cuts, and Youth YXS–YXL across Adult XS–4XL inside a single MOQ 10 production run, shipped duty paid via express air courier across the USA.',
      },
    ],
  },
};

export default function Tier1SportSeoSections({ slug }) {
  const data = TIER1_CONTENT[(slug || '').toLowerCase()];
  if (!data) return null;

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.sections.map((sec) => (
          <article key={sec.h2} className="border border-black bg-[#FAFAFA] p-6 rounded-[6px] space-y-2.5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-black leading-tight">
              {sec.h2}
            </h2>
            <p className="text-sm text-[#333333] leading-relaxed">{sec.body}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider">
        <Link to="/custom" className="underline underline-offset-4 hover:text-[#525252]">
          Start Custom Order (MOQ 10) &rarr;
        </Link>
        <Link to="/builder" className="underline underline-offset-4 hover:text-[#525252]">
          Design in 3D Builder &rarr;
        </Link>
        <Link to="/sportswear-fabrics" className="underline underline-offset-4 hover:text-[#525252]">
          View Fabric &amp; GSM Specs &rarr;
        </Link>
        {data.relatedLink && (
          <Link to={data.relatedLink.to} className="underline underline-offset-4 hover:text-[#525252]">
            {data.relatedLink.label} &rarr;
          </Link>
        )}
      </div>
    </section>
  );
}
