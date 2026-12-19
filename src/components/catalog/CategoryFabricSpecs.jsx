import React from 'react';
import { Link } from 'react-router-dom';

const SPORT_SPECS = {
  football: {
    heroFabric: '240–260 GSM Pro-Interlock + 220 GSM Dazzle Cowl',
    stitching: 'Triple-needle bar-tacked shoulder yoke & multi-panel flatlock',
    printTech: '4K Sublimation or Stitched Tackle Twill',
    compliance: 'NFHS Rule 1-5 & NCAA Gridiron Compliant',
    features: [
      { label: 'Primary Fabric', val: '240–260 GSM Pro-Interlock Polyester' },
      { label: 'Accent / Cowl', val: '220 GSM High-Shine Dazzle' },
      { label: 'Pants Fabric', val: '280 GSM Heavy Stretch Lycra with 7-pad slotting' },
      { label: 'Stitching', val: 'Triple-needle bar-tacked collar & yoke' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  soccer: {
    heroFabric: '150–160 GSM Breathable Micro-Interlock & Air Mesh',
    stitching: '4-thread overlock + bar-tacked collar & short hems',
    printTech: '4K Full-Dye Sublimation (Zero-Fade)',
    compliance: 'NFHS, NCAA & IFAB Match Rules Compliant',
    features: [
      { label: 'Jersey Fabric', val: '150–160 GSM Moisture-Wicking Polyester Interlock' },
      { label: 'Ventilation', val: 'Underarm & side laser-perforated air-mesh panels' },
      { label: 'Shorts Fabric', val: '160 GSM Double-Knit Matte Polyester (Non-Sheer)' },
      { label: 'Decoration', val: 'Full dye-sublimation with zero design or setup fees' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  basketball: {
    heroFabric: '160–180 GSM Open-Cell Mesh & Reversible Air Mesh',
    stitching: 'Reinforced wide-armhole binding + 2-inch non-roll waist',
    printTech: 'Dual-Layer Sublimation or Stitched Tackle Twill',
    compliance: 'NFHS Rule 3-4 & AAU Compliant',
    features: [
      { label: 'Game Jersey', val: '180 GSM Micro-Interlock or Open-Cell Court Mesh' },
      { label: 'Reversible Kit', val: 'Dual-Layer 150 GSM Breathable Air Mesh' },
      { label: 'Waistband', val: '2-inch heavy elastic with internal drawstring' },
      { label: 'Armhole Cut', val: 'Wide shooter cut or contoured women’s cut' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  rugby: {
    heroFabric: '280–320 GSM High-Tensile Poly-Elastane Blend',
    stitching: 'Triple-needle bar-tacked stress zones & reinforced neck loop',
    printTech: '4K Deep-Fiber Sublimation',
    compliance: 'World Rugby Regulation 12 Compliant',
    features: [
      { label: 'Rugby Fabric', val: '280–320 GSM poly-elastane collision blend' },
      { label: 'Seams', val: 'Triple-needle bar-tacked stress zones' },
      { label: 'Neck', val: 'Reinforced collar & rugby neck loop' },
      { label: 'Rugby Shorts', val: 'Heavy cotton-twill or reinforced ripstop' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  wrestling: {
    heroFabric: '260–280 GSM 4-Way Stretch Compression Lycra',
    stitching: '6-thread anti-chafe flatlock seams + silicone leg grippers',
    printTech: 'Stretch-Safe 4K Sublimation',
    compliance: 'NFHS & USA Wrestling Cut Compliant',
    features: [
      { label: 'Singlet Fabric', val: '280 GSM 92/8 Polyester-Elastane Compression Knit' },
      { label: 'Seams', val: 'Flush 6-thread flatlock stitching (zero mat burn)' },
      { label: 'Leg Grip', val: 'Non-slip inner silicone leg bands' },
      { label: '2-Piece Option', val: 'Compression rash guard + drawstring fight shorts' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  cricket: {
    heroFabric: '150–170 GSM UPF-Shielded Dry-Fit Polyester',
    stitching: 'Raglan bowling shoulder gusset + flatlock sides',
    printTech: '4K Full-Dye Sublimation',
    compliance: 'Club, T20 & Test Match Standards',
    features: [
      { label: 'Shirt Fabric', val: '160 GSM Breathable Honeycomb / Interlock Knit' },
      { label: 'Sun Protection', val: 'UPF outdoor-ready UV fabric finish' },
      { label: 'Trousers', val: '200 GSM articulated knee match trousers' },
      { label: 'Colour Matching', val: 'Same-batch whites and vibrant T20 palettes' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  baseball: {
    heroFabric: '220–260 GSM Heavy Double-Knit Polyester',
    stitching: 'Reinforced button plackets & double-layer sliding knees',
    printTech: 'Stitched Tackle Twill, Embroidery, or Sublimation',
    compliance: 'NFHS, USSSA & Travel Ball Compliant',
    features: [
      { label: 'Jersey Cut', val: 'Full-button, two-button, or V-neck crew' },
      { label: 'Pants Fabric', val: '260 GSM abrasion-resistant double-knit poly' },
      { label: 'Piping', val: 'Custom braided seam and collar piping' },
      { label: 'Lettering', val: 'Multi-layer tackle twill or 4K sublimation' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  softball: {
    heroFabric: '180–220 GSM High-Flex Dry-Fit Interlock & Sliding Knit',
    stitching: 'Double-layer sliding knee panels + gusseted armholes',
    printTech: '4K Full-Dye Sublimation or Tackle Twill',
    compliance: 'USA Softball, NFHS & NCAA Fastpitch Compliant',
    features: [
      { label: 'Top Styles', val: 'Racerback sleeveless, 2-button, or full-button' },
      { label: 'Back Panel', val: 'Pinhole breathable mesh for summer heat' },
      { label: 'Pants / Shorts', val: 'Reinforced knee & hip dirt-sliding panels' },
      { label: 'Sizing Range', val: 'Youth 8U–14U & Women’s XS–4XL' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  volleyball: {
    heroFabric: '180–220 GSM 4-Way Stretch Poly-Elastane',
    stitching: 'Smooth flatlock seams for floor dives',
    printTech: '4K Dye-Sublimation (Zero Peel)',
    compliance: 'NFHS & USAV Libero Contrast Compliant',
    features: [
      { label: 'Jersey Fabric', val: '190 GSM 4-way stretch interlock (sleeved or sleeveless)' },
      { label: 'Libero Kits', val: 'Contrasting jersey patterns included in team lot' },
      { label: 'Court Shorts', val: '240 GSM opaque spandex (3", 5", or 7" inseams)' },
      { label: 'Mobility', val: 'Ergonomic overhead spike shoulder cut' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  'ice-hockey': {
    heroFabric: '220–260 GSM Heavyweight Pro-Knit Mesh',
    stitching: 'Double-layer elbows & reinforced shoulder yokes',
    printTech: 'Stitched Tackle Twill Crests or 4K Sublimation',
    compliance: 'USA Hockey Pad-Clearance Sizing',
    features: [
      { label: 'Body Fabric', val: '250 GSM Air-Knit Heavyweight Polyester' },
      { label: 'Reinforcement', val: 'Double-layered elbows & shoulders for rink wear' },
      { label: 'Collars / Extras', val: 'Lace-up pro collars & optional fight straps' },
      { label: 'Cut Options', val: 'Skater S–3XL plus dedicated Goalie Cuts' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
  lacrosse: {
    heroFabric: '160–220 GSM Pinhole Mesh & Stretch Interlock',
    stitching: 'Bar-tacked side slits & reinforced pad-collar seams',
    printTech: 'Dual-Side Reversible Sublimation',
    compliance: 'USA Lacrosse & NFHS Compliant',
    features: [
      { label: 'Reversible Pinnies', val: 'Dual-layer 160 GSM pinhole cooling mesh' },
      { label: 'Game Jerseys', val: '200 GSM stick-check resistant interlock' },
      { label: 'Bottoms', val: 'Men’s pocketed/motion shorts & women’s 2-in-1 skorts' },
      { label: 'Pad Clearance', val: 'Wide shoulder opening over arm/chest pads' },
      { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
    ],
  },
};

const DEFAULT_SPECS = {
  heroFabric: '160–280 GSM Athletic Interlock / Poly-Spandex',
  stitching: 'Triple-needle bar-tacked stress zones',
  printTech: '4K Molecular Dye-Sublimation',
  compliance: 'NFHS, NCAA & Club Regulation Compliant',
  features: [
    { label: 'Primary Fabric', val: 'Moisture-wicking athletic polyester' },
    { label: 'Dye Technology', val: 'High-density sublimation or embroidery / tackle twill' },
    { label: 'Reinforcement', val: 'Bar-tacked seams & reinforced neck loop' },
    { label: 'Delivery Terms', val: 'Free express shipping, duty paid (4–7 days • 50+ countries)' },
    { label: 'MOQ / Turnaround', val: 'MOQ 10 Sets or Pieces • 15–25d Bulk (10d Sample)' },
  ],
};

export default function CategoryFabricSpecs({ cleanSport = 'Sportswear', slug = '' }) {
  const specs = SPORT_SPECS[(slug || '').toLowerCase()] || DEFAULT_SPECS;

  return (
    <section className="py-10 sm:py-12 border-t border-[#E5E5E5]">
      <div className="border-b border-black pb-5 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-black">
            Custom {cleanSport} Fabric &amp; Construction
          </h2>
        </div>
        <span className="font-sans text-xs text-[#525252] uppercase">
          {specs.compliance}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 border border-[#E5E5E5] bg-[#FAFAFA] rounded-[6px]">
          <span className="font-sans text-[10px] uppercase text-[#525252] block mb-1">Fabric Weave</span>
          <div className="font-sans text-xs font-bold text-black">{specs.heroFabric}</div>
        </div>
        <div className="p-4 border border-[#E5E5E5] bg-[#FAFAFA] rounded-[6px]">
          <span className="font-sans text-[10px] uppercase text-[#525252] block mb-1">Seams</span>
          <div className="font-sans text-xs font-bold text-black">{specs.stitching}</div>
        </div>
        <div className="p-4 border border-[#E5E5E5] bg-[#FAFAFA] rounded-[6px]">
          <span className="font-sans text-[10px] uppercase text-[#525252] block mb-1">Print Method</span>
          <div className="font-sans text-xs font-bold text-black">{specs.printTech}</div>
        </div>
      </div>

      <div className="border border-black overflow-x-auto rounded-[6px]">
        <table className="w-full text-left text-xs font-sans border-collapse">
          <tbody className="divide-y divide-[#E5E5E5]">
            {specs.features.map((item) => (
              <tr key={item.label}>
                <th scope="row" className="py-3 px-4 font-bold text-black bg-[#F5F5F5] border-r border-[#E5E5E5] w-48 uppercase">
                  {item.label}
                </th>
                <td className="py-3 px-4 text-[#525252]">{item.val}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 font-sans text-xs text-[#525252]">
        <Link to="/sportswear-fabrics" className="underline text-black hover:text-[#525252]">
          Compare all athletic fabric GSM weights &rarr;
        </Link>
        <Link to="/sublimation-sportswear" className="underline text-black hover:text-[#525252]">
          Explore 4K dye-sublimation vs. tackle twill &rarr;
        </Link>
      </div>
    </section>
  );
}
