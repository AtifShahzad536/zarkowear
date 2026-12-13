import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { colors } from './data/designs';
import Card2DPreview from './Card2DPreview';
import { HiArrowRight, HiViewGrid, HiOutlineColorSwatch, HiOutlineX, HiSearch } from 'react-icons/hi';
import { FaChevronDown } from 'react-icons/fa';

const SPORT_BUILDER_GUIDES = [
  { key: 'basketball', label: 'Basketball 3D Builder', to: '/builder/basketball', categoryTo: '/custom-basketball-uniforms' },
  { key: 'softball', label: 'Softball 3D Builder', to: '/builder/softball', categoryTo: '/custom-softball-uniforms' },
  { key: 'football', label: 'Football 3D Builder', to: '/builder/football', categoryTo: '/custom-football-uniforms' },
  { key: 'soccer', label: 'Soccer 3D Builder', to: '/builder/soccer', categoryTo: '/custom-soccer-uniforms' },
  { key: 'rugby', label: 'Rugby 3D Builder', to: '/builder/rugby', categoryTo: '/custom-rugby-uniforms' },
];

const FABRIC_PREVIEW_OPTIONS = [
  { name: '150–160 GSM Air-Mesh Polyester', finish: 'Matte Breathable Pin-Dot', use: 'Basketball, Soccer, Flag Football & Esports' },
  { name: '180–220 GSM Performance Interlock', finish: 'Smooth High-Stretch Knit', use: 'Fastpitch Softball, Volleyball & Lacrosse' },
  { name: '240–260 GSM Pro-Dazzle & Heavy Knit', finish: 'Reinforced Double Yoke', use: 'American Football & Ice Hockey Sweaters' },
  { name: '280–320 GSM Collision Poly-Elastane', finish: '4-Way Stretch & Flatlock', use: 'NFHS Wrestling Singlets & Match Rugby' },
];

const ColorGridMini = ({ label, selected, onSelect, isGrad, onToggleGrad, selected2, onSelect2 }) => (
  <div className="flex flex-col gap-3 p-3.5 bg-white border border-[#E5E5E5] rounded-[6px]">
    <div className="flex justify-between items-center pb-2 border-b border-[#E5E5E5]">
      <span className="text-[11px] font-bold text-black uppercase tracking-wider">{label}</span>
      <div className="flex border border-[#E5E5E5] p-0.5 bg-[#FAFAFA] rounded-[6px]">
        <button
          type="button"
          onClick={() => isGrad && onToggleGrad()}
          className={`px-2.5 py-1 rounded-[4px] text-[9px] font-bold uppercase transition-colors cursor-pointer ${
            !isGrad ? 'bg-black text-white' : 'text-[#525252] hover:text-black'
          }`}
        >
          Solid
        </button>
        <button
          type="button"
          onClick={() => !isGrad && onToggleGrad()}
          className={`px-2.5 py-1 rounded-[4px] text-[9px] font-bold uppercase transition-colors cursor-pointer ${
            isGrad ? 'bg-black text-white' : 'text-[#525252] hover:text-black'
          }`}
        >
          Grad
        </button>
      </div>
    </div>

    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold text-[#525252] uppercase tracking-wider">
          {isGrad ? 'Start Color' : 'Color'}
        </span>
        <div className="relative w-6 h-6 rounded-[4px] border border-[#D4D4D4] overflow-hidden">
          <input
            type="color"
            value={selected}
            onChange={(e) => onSelect(e.target.value)}
            className="absolute inset-0 w-[150%] h-[150%] -top-[25%] -left-[25%] cursor-pointer border-none p-0 bg-transparent"
          />
        </div>
      </div>
      <div className="grid grid-cols-6 gap-1.5">
        {colors.slice(0, 12).map((c, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(c.hex)}
            title={c.name}
            className={`w-full aspect-square rounded-[4px] border transition-transform cursor-pointer ${
              selected === c.hex ? 'border-black scale-105 ring-1 ring-black' : 'border-[#E5E5E5] hover:border-black'
            }`}
            style={{ backgroundColor: c.hex }}
          />
        ))}
      </div>
    </div>

    {isGrad && (
      <div className="flex flex-col gap-2 pt-2 border-t border-[#E5E5E5]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold text-[#525252] uppercase tracking-wider">End Color</span>
          <div className="relative w-6 h-6 rounded-[4px] border border-[#D4D4D4] overflow-hidden">
            <input
              type="color"
              value={selected2}
              onChange={(e) => onSelect2(e.target.value)}
              className="absolute inset-0 w-[150%] h-[150%] -top-[25%] -left-[25%] cursor-pointer border-none p-0 bg-transparent"
            />
          </div>
        </div>
        <div className="grid grid-cols-6 gap-1.5">
          {colors.slice(0, 12).map((c, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onSelect2(c.hex)}
              title={c.name}
              className={`w-full aspect-square rounded-[4px] border transition-transform cursor-pointer ${
                selected2 === c.hex ? 'border-black scale-105 ring-1 ring-black' : 'border-[#E5E5E5] hover:border-black'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>
    )}
  </div>
);

const DesignCard = ({
  design,
  onSelectDesign,
  comparing,
  toggleCompare,
  primaryColor,
  primaryIsGrad,
  primaryColor2,
  secondaryColor,
  secondaryIsGrad,
  secondaryColor2,
  thirdColor,
  thirdIsGrad,
  thirdColor2,
  globalPattern,
  materialFinish,
}) => (
  <article
    className="group bg-white border border-[#E5E5E5] hover:border-black rounded-[6px] overflow-hidden flex flex-col justify-between transition-colors cursor-pointer"
    onClick={() => onSelectDesign(design)}
  >
    <div
      className={`aspect-[4/5] relative bg-[#F5F5F7] border-b border-[#E5E5E5] overflow-hidden ${
        comparing.includes(design.id) ? 'ring-2 ring-black' : ''
      }`}
    >
      <Card2DPreview
        modelUrl={design.modelUrl}
        mapping={design.mapping}
        primaryColor={primaryColor}
        primaryIsGrad={primaryIsGrad}
        primaryColor2={primaryColor2}
        secondaryColor={secondaryColor}
        secondaryIsGrad={secondaryIsGrad}
        secondaryColor2={secondaryColor2}
        thirdColor={thirdColor}
        thirdIsGrad={thirdIsGrad}
        thirdColor2={thirdColor2}
        pattern={globalPattern}
        finish={materialFinish}
        layersMetadata={design.layers_metadata || {}}
      />

      <div className="absolute top-3 left-3 px-2 py-0.5 bg-black text-white rounded-[4px] text-[9px] font-bold uppercase tracking-wider max-w-[130px] truncate">
        {design.category ? design.category : '3D Template'}
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleCompare(design.id);
        }}
        title="Compare model"
        className={`absolute top-3 right-3 w-8 h-8 rounded-[6px] flex items-center justify-center border transition-all cursor-pointer ${
          comparing.includes(design.id)
            ? 'bg-black border-black text-white'
            : 'bg-white/90 border-[#E5E5E5] text-black opacity-0 group-hover:opacity-100 hover:border-black'
        }`}
      >
        <HiViewGrid size={14} />
      </button>

      <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
        <span className="inline-flex items-center gap-1.5 bg-black text-white px-4 py-2 rounded-[6px] text-[10px] font-bold uppercase tracking-widest">
          Open 3D Studio <HiArrowRight size={11} />
        </span>
      </div>
    </div>

    <div className="p-3.5 flex flex-col gap-0.5 bg-white">
      <h3 className="font-display text-base font-bold text-black uppercase tracking-tight truncate">
        {design.name.split(' / ')[0]}
      </h3>
      <span className="text-[11px] font-medium text-[#525252] uppercase tracking-wider truncate">
        {design.name.split(' / ')[1] || design.category || 'Interactive 3D Cut'}
      </span>
    </div>
  </article>
);

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-[#E5E5E5] bg-white rounded-[6px] overflow-hidden hover:border-black transition-colors">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-4 flex items-center justify-between gap-4 cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="text-xs sm:text-sm font-bold text-black tracking-wide">{question}</span>
        <FaChevronDown
          className={`text-black text-xs transition-transform duration-200 flex-shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-4 pb-4 text-xs text-[#525252] leading-relaxed border-t border-[#E5E5E5] pt-3">
          {answer}
        </div>
      )}
    </div>
  );
};

const LandingPage = ({
  availableDesigns = [],
  primaryColor,
  setPrimaryColor,
  primaryIsGrad,
  setPrimaryIsGrad,
  primaryColor2,
  setPrimaryColor2,
  secondaryColor,
  setSecondaryColor,
  secondaryIsGrad,
  setSecondaryIsGrad,
  secondaryColor2,
  setSecondaryColor2,
  thirdColor,
  setThirdColor,
  thirdIsGrad,
  setThirdIsGrad,
  thirdColor2,
  setThirdColor2,
  onSelectDesign,
  globalPattern,
  setGlobalPattern,
  lightingPreset,
  setLightingPreset,
  materialFinish,
  setMaterialFinish,
  mouseFollow,
  setMouseFollow,
  initialSport = 'ALL',
  sportMeta = null,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [comparing, setComparing] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState(initialSport || 'ALL');

  useEffect(() => {
    setSelectedSport(initialSport || 'ALL');
  }, [initialSport]);

  const sportOptions = useMemo(() => {
    const map = new Map();
    availableDesigns.forEach((d) => {
      const cat = (d.category || 'Other').trim();
      const key = cat.toUpperCase();
      if (!map.has(key)) map.set(key, { key, label: cat, count: 0 });
      map.get(key).count += 1;
    });
    return [{ key: 'ALL', label: 'All Models', count: availableDesigns.length }, ...Array.from(map.values())];
  }, [availableDesigns]);

  const filteredDesigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return availableDesigns.filter((d) => {
      const catKey = (d.category || '').trim().toUpperCase();
      const matchesSport = selectedSport === 'ALL' || catKey === selectedSport;
      const matchesSearch =
        !q ||
        (d.name && d.name.toLowerCase().includes(q)) ||
        (d.category && d.category.toLowerCase().includes(q));
      return matchesSport && matchesSearch;
    });
  }, [availableDesigns, selectedSport, searchQuery]);

  const toggleCompare = (id) => {
    setComparing((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id].slice(-2)));
  };

  return (
    <div className="w-full h-[calc(100dvh-48px)] bg-white text-black flex flex-col lg:flex-row font-sans relative overflow-hidden">
      {/* Mobile Drawer Toggle */}
      <button
        type="button"
        onClick={() => setIsDrawerOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 bg-black text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
      >
        <HiOutlineColorSwatch size={18} />
        <span>Preview Colors</span>
      </button>

      {isDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 z-[60]"
          onClick={() => setIsDrawerOpen(false)}
        />
      )}

      {/* Left Palette Studio Controls (Clean Light Surface) */}
      <aside
        data-lenis-prevent
        className={`bg-[#FAFAFA] border-r border-[#E5E5E5] flex-shrink-0 flex flex-col transition-transform duration-300 z-[70] lg:z-10
          lg:w-[330px] lg:h-full lg:max-h-full lg:relative lg:translate-x-0
          fixed inset-y-0 left-0 w-[86%] max-w-[330px] h-full ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-4 border-b border-[#E5E5E5] bg-white flex items-center justify-between flex-shrink-0">
          <div>
            <h2 className="font-display text-lg font-extrabold text-black uppercase tracking-tight">
              Studio Colour Preview
            </h2>
            <p className="text-[10px] font-semibold text-[#525252] uppercase tracking-wider">
              Live Preview Across All 3D Models
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            className="lg:hidden text-[#525252] hover:text-black p-1.5 rounded-[6px] border border-[#E5E5E5]"
          >
            <HiOutlineX size={18} />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-5 flex-1 overflow-y-auto overscroll-contain" data-lenis-prevent>
          {/* Lighting & Finish */}
          <div className="bg-white border border-[#E5E5E5] rounded-[6px] p-3.5 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-black block">
              Material Finish &amp; Environment
            </span>

            <div>
              <span className="text-[10px] text-[#525252] uppercase font-semibold block mb-1.5">Lighting</span>
              <div className="grid grid-cols-3 gap-1">
                {['city', 'studio', 'night'].map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLightingPreset(l)}
                    className={`py-1.5 rounded-[4px] border text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                      lightingPreset === l
                        ? 'bg-black border-black text-white'
                        : 'bg-[#FAFAFA] border-[#E5E5E5] text-[#525252] hover:border-black hover:text-black'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] text-[#525252] uppercase font-semibold block mb-1.5">Finish</span>
              <div className="grid grid-cols-3 gap-1">
                {['matte', 'gloss', 'metallic'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setMaterialFinish(f)}
                    className={`py-1.5 rounded-[4px] border text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                      materialFinish === f
                        ? 'bg-black border-black text-white'
                        : 'bg-[#FAFAFA] border-[#E5E5E5] text-[#525252] hover:border-black hover:text-black'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMouseFollow(!mouseFollow)}
              className={`w-full py-2 rounded-[6px] text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                mouseFollow
                  ? 'bg-black border-black text-white'
                  : 'bg-[#FAFAFA] border-[#E5E5E5] text-black hover:border-black'
              }`}
            >
              360&deg; Mouse Follow: {mouseFollow ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Pattern Overlays */}
          <div className="bg-white border border-[#E5E5E5] rounded-[6px] p-3.5 space-y-2.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-black block">
              Pattern Overlay
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {['none', 'camo', 'carbon', 'hexagon', 'zebra'].map((p) => {
                const active = globalPattern === p || (p === 'none' && !globalPattern);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setGlobalPattern(p === 'none' ? null : p)}
                    className={`py-1.5 rounded-[4px] border text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                      active
                        ? 'bg-black border-black text-white'
                        : 'bg-[#FAFAFA] border-[#E5E5E5] text-[#525252] hover:border-black hover:text-black'
                    }`}
                  >
                    {p === 'none' ? 'Solid (None)' : p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Grids */}
          <div className="space-y-3">
            <ColorGridMini
              label="Primary (Body)"
              selected={primaryColor}
              onSelect={setPrimaryColor}
              isGrad={primaryIsGrad}
              onToggleGrad={() => setPrimaryIsGrad(!primaryIsGrad)}
              selected2={primaryColor2}
              onSelect2={setPrimaryColor2}
            />
            <ColorGridMini
              label="Secondary (Sleeves)"
              selected={secondaryColor}
              onSelect={setSecondaryColor}
              isGrad={secondaryIsGrad}
              onToggleGrad={() => setSecondaryIsGrad(!secondaryIsGrad)}
              selected2={secondaryColor2}
              onSelect2={setSecondaryColor2}
            />
            <ColorGridMini
              label="Accent (Collar & Trim)"
              selected={thirdColor}
              onSelect={setThirdColor}
              isGrad={thirdIsGrad}
              onToggleGrad={() => setThirdIsGrad(!thirdIsGrad)}
              selected2={thirdColor2}
              onSelect2={setThirdColor2}
            />
          </div>
        </div>
      </aside>

      {/* Main Single-Page 3D Catalog Gallery */}
      <main className="flex-1 h-full max-h-full overflow-y-auto overscroll-contain bg-white p-5 sm:p-8" data-lenis-prevent>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-8 pb-16">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-black pb-6 gap-5">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#525252]">
                Direct Sialkot Factory &bull; No Minimum Order (1+ Pc)
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-black uppercase tracking-tight leading-none">
                {sportMeta?.h1 || '3D Sports Uniform Builder & Jersey Creator'}
              </h1>
              <p className="text-xs sm:text-sm text-[#525252] max-w-2xl">
                {sportMeta?.intro ||
                  'Use our interactive sports uniform customizer and online uniform designer to customize a jersey in real-time 360° 3D. Pick any model below to launch the editor directly.'}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Link
                  to="/builder"
                  className={`px-3 py-1 border rounded-[4px] text-[10px] font-bold uppercase tracking-wider transition-colors ${
                    !sportMeta ? 'bg-black text-white border-black' : 'bg-[#FAFAFA] text-black border-[#E5E5E5] hover:border-black'
                  }`}
                >
                  All 3D Builders
                </Link>
                {SPORT_BUILDER_GUIDES.map((g) => (
                  <Link
                    key={g.key}
                    to={g.to}
                    className={`px-3 py-1 border rounded-[4px] text-[10px] font-bold uppercase tracking-wider transition-colors ${
                      sportMeta?.slug === g.key
                        ? 'bg-black text-white border-black'
                        : 'bg-[#FAFAFA] text-black border-[#E5E5E5] hover:border-black'
                    }`}
                  >
                    {g.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-72">
                <HiSearch className="absolute left-3 top-3 text-[#525252]" size={15} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search model or sport..."
                  className="w-full h-10 bg-[#FAFAFA] border border-[#E5E5E5] focus:border-black focus:bg-white rounded-[6px] pl-9 pr-8 text-xs text-black outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-3 text-[#525252] hover:text-black cursor-pointer"
                  >
                    <HiOutlineX size={15} />
                  </button>
                )}
              </div>
              <span className="px-3 py-2 bg-[#FAFAFA] border border-black text-black text-[11px] font-bold uppercase tracking-wider rounded-[6px] whitespace-nowrap">
                {filteredDesigns.length} Models
              </span>
            </div>
          </div>

          {/* Inline Sport Filter Chips (Everything stays on this single page) */}
          <div className="flex flex-wrap items-center gap-2">
            {sportOptions.map((opt) => {
              const active = selectedSport === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSelectedSport(opt.key)}
                  className={`px-3.5 py-1.5 rounded-[6px] text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-black border-black text-white'
                      : 'bg-[#FAFAFA] border-[#E5E5E5] text-[#525252] hover:border-black hover:text-black'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className={`text-[10px] ${active ? 'text-white/75' : 'text-[#737373]'}`}>({opt.count})</span>
                </button>
              );
            })}
          </div>

          {comparing.length > 0 && (
            <div className="flex items-center justify-between bg-[#FAFAFA] border border-black px-4 py-2.5 rounded-[6px]">
              <span className="text-xs font-bold uppercase tracking-wider text-black">
                Comparing {comparing.length} / 2 models
              </span>
              <button type="button" onClick={() => setComparing([])} className="text-black hover:opacity-70 cursor-pointer">
                <HiOutlineX size={16} />
              </button>
            </div>
          )}

          {/* ALL Models Shown Together in Clean Grid (No Pagination / No Category Page Detour) */}
          {filteredDesigns.length === 0 ? (
            <div className="py-16 border border-dashed border-[#D4D4D4] rounded-[6px] text-center space-y-3 bg-[#FAFAFA]">
              <p className="text-sm font-bold uppercase text-black">No matching 3D templates found</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSport('ALL');
                }}
                className="px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-[6px] cursor-pointer"
              >
                Show All Models
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredDesigns.map((design) => (
                <DesignCard
                  key={design.id}
                  design={design}
                  onSelectDesign={onSelectDesign}
                  comparing={comparing}
                  toggleCompare={toggleCompare}
                  primaryColor={primaryColor}
                  primaryIsGrad={primaryIsGrad}
                  primaryColor2={primaryColor2}
                  secondaryColor={secondaryColor}
                  secondaryIsGrad={secondaryIsGrad}
                  secondaryColor2={secondaryColor2}
                  thirdColor={thirdColor}
                  thirdIsGrad={thirdIsGrad}
                  thirdColor2={thirdColor2}
                  globalPattern={globalPattern}
                  materialFinish={materialFinish}
                />
              ))}
            </div>
          )}

          {/* Indexable "How to Design Your Team Jersey Online" Guide & Fabric Selector Previews */}
          <section className="mt-4 pt-8 border-t border-[#E5E5E5] space-y-6" aria-label="How to Design Your Team Jersey Online">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-black uppercase tracking-tight">
                How to Design Your Team Jersey Online with ZARKO 3D Builder
              </h2>
              <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                Whether you are an athletic director outfitting high school programs, a travel tournament coach, or an independent club launching custom sportswear, designing your own jersey online eliminates slow back-and-forth mockups. Inside the ZARKO uniform designer, you start with production-calibrated 3D templates—the exact collar seams, raglan armhole cuts, and side mesh gussets used on our Sialkot cutting tables. Apply Pantone-matched solid colours or vertical/radial gradients to body panels, sleeves, and collar trim simultaneously, and test patterns like hex-weave or digital camo in real-time 360&deg; orbit.
              </p>
              <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                Once your base colourway looks right, submit your 3D preview alongside team crests, sponsor logos, and player rosters. There is no minimum order requirement—order 1 sample piece at the 1–20 tier rate (produced in 10 days and credited in full against your bulk order) or go straight to full roster quantities across six volume tiers (`1–20` up to `501–1000` pieces). Within 24–48 hours, our graphic production desk sends a pre-press print file with unlimited revisions and zero design or setup fees. Every quoted USD price is all-inclusive: 4K molecular dye-sublimation or tackle twill decoration, woven private labelling, polybag packaging, bulk production (15–25 days after proof approval), free express shipping (4–7 days via DHL, FedEx, or UPS across 50+ countries), and import duty.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FABRIC_PREVIEW_OPTIONS.map((fab) => (
                <div key={fab.name} className="p-4 border border-black bg-[#FAFAFA] rounded-[6px] space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#525252]">{fab.finish}</div>
                  <h3 className="font-display text-base font-bold uppercase text-black">{fab.name}</h3>
                  <p className="text-xs text-[#525252]">{fab.use}</p>
                </div>
              ))}
            </div>

            {sportMeta?.categoryTo && (
              <div className="p-5 bg-black text-white rounded-[6px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-display text-xl font-bold uppercase">{sportMeta.ctaHeading || `Ready to Order ${sportMeta.label} Uniforms?`}</div>
                  <p className="text-xs text-[#D4D4D4]">Inspect 6-tier all-inclusive USD pricing, GSM fabric weight specs, and NFHS compliance tables.</p>
                </div>
                <Link to={sportMeta.categoryTo} className="px-5 py-2.5 bg-white text-black font-sans text-xs font-bold uppercase tracking-widest rounded-[6px] shrink-0">
                  View {sportMeta.label} Catalog &rarr;
                </Link>
              </div>
            )}
          </section>

          {/* Editorial Process & Specs Section */}
          <section className="mt-6 pt-8 border-t border-black space-y-6" aria-label="How 3D Customizer Works">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#525252]">Factory Workflow</span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-black uppercase tracking-tight">
                How Zarko 3D Uniform Customization Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: '01', title: 'Select Any Model', desc: 'Click any jersey or singlet above to launch the full 360° 3D studio directly.' },
                { step: '02', title: 'Customize Panels & Logos', desc: 'Apply Pantone solid or gradient fills, vector crests, names, and numbers.' },
                { step: '03', title: 'Enter Roster Quantities', desc: 'Mix Youth YXS to Adult 4XL sizes with no minimum—order from 1 piece up to 1000+ pcs.' },
                { step: '04', title: '24–48h Proof & Free Express', desc: 'Receive a free digital mockup within 24–48 hours, 15–25d bulk production, and 4–7d duty-paid delivery.' },
              ].map((s) => (
                <div key={s.step} className="p-5 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[6px] space-y-2">
                  <span className="font-display text-2xl font-extrabold text-black">{s.step}</span>
                  <h3 className="font-display text-base font-bold text-black uppercase">{s.title}</h3>
                  <p className="text-xs text-[#525252] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section className="pt-4 space-y-4" aria-label="3D Builder FAQs">
            <h2 className="font-display text-2xl font-extrabold text-black uppercase tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="space-y-2.5">
              <FAQItem
                question="What is the minimum order quantity for 3D customized uniforms?"
                answer="There is no minimum order quantity—order one piece if that is all you need, and reorders also carry zero minimum. Schools and clubs can mix any Youth and Adult sizes freely."
              />
              <FAQItem
                question="Can I customize a jersey online without a graphic designer?"
                answer="Yes. Our interactive 3D uniform builder and jersey creator lets coaches apply colours, patterns, player names, and logos live in the browser — then our Sialkot art team delivers a free digital mockup within 24–48 hours with unlimited revisions and no design fees."
              />
              <FAQItem
                question="Do colors and logos from the 3D customizer match final production?"
                answer="Yes. Your submitted 3D snapshots, Pantone hex profiles, decals, and roster are calibrated directly into our 4K full-dye sublimation workflow in Sialkot."
              />
              <FAQItem
                question="How long does production and free express delivery take?"
                answer="Samples finish in 10 days (credited in full against bulk), bulk production runs 15–25 days after mockup approval, and free duty-paid express shipping takes 4–7 days via DHL, FedEx, or UPS across 50+ countries."
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
