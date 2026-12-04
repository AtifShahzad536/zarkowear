import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MONOCHROME_PALETTES = [
  { id: 'noir', label: '01 / Pure Black & Chalk', body: '#111111', sleeve: '#FFFFFF', collar: '#000000' },
  { id: 'chalk', label: '02 / Chalk White & Ink', body: '#FFFFFF', sleeve: '#111111', collar: '#000000' },
  { id: 'slate', label: '03 / Graphite Split', body: '#404040', sleeve: '#E5E5E5', collar: '#000000' },
  { id: 'steel', label: '04 / Fog & Charcoal', body: '#D4D4D4', sleeve: '#262626', collar: '#000000' },
];

export default function KitBuilderCalloutBand() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPalette, setSelectedPalette] = useState(MONOCHROME_PALETTES[0]);
  const [viewAngle, setViewAngle] = useState('front');
  const [wireframeOnly, setWireframeOnly] = useState(false);

  return (
    <>
      <section
        aria-labelledby="builder-callout-heading"
        className="bg-black text-white border-b border-black py-14 sm:py-16"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2
              id="builder-callout-heading"
              className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white"
            >
              SEE IT IN 3D FIRST
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4D4] font-normal">
              Set your colours and design in the kit builder.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="h-12 px-7 bg-white text-black border border-white hover:bg-black hover:text-white font-sans text-xs font-semibold uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer"
            >
              Open 3D builder
            </button>
          </div>
        </div>
      </section>

      {/* Monochrome Wireframe / 3D Kit Builder Preview Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="monochrome-builder-modal-title"
          className="fixed inset-0 z-[100] bg-black/75 flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl bg-white border border-black text-black rounded-[6px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="border-b border-black px-6 py-4 flex items-center justify-between bg-[#F5F5F5]">
              <div>
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#525252] block">
                  Zarko CAD / Wireframe Preview
                </span>
                <h3
                  id="monochrome-builder-modal-title"
                  className="font-display text-2xl font-bold uppercase tracking-tight text-black"
                >
                  Interactive Kit Configurator Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close 3D builder preview"
                className="w-9 h-9 border border-black bg-white text-black hover:bg-black hover:text-white font-sans text-xs uppercase cursor-pointer"
              >
                X
              </button>
            </div>

            {/* Body */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Wireframe SVG Stage */}
              <div className="md:col-span-7 border-b md:border-b-0 md:border-r border-[#E5E5E5] bg-[#FAFAFA] p-6 flex flex-col items-center justify-between min-h-[320px]">
                <div className="w-full flex items-center justify-between font-sans text-[11px] uppercase">
                  <span>View: {viewAngle}</span>
                  <button
                    type="button"
                    onClick={() => setWireframeOnly((v) => !v)}
                    className="border border-black px-2.5 py-1 bg-white hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    {wireframeOnly ? 'Shaded Preview' : 'CAD Wireframe'}
                  </button>
                </div>

                {/* Sharp Monochrome Technical Garment SVG */}
                <svg viewBox="0 0 260 280" className="w-56 h-60 my-4" aria-label="Jersey blueprint wireframe">
                  <path
                    d="M80 28 L180 28 L236 68 L210 116 L184 98 L184 252 L76 252 L76 98 L50 116 L24 68 Z"
                    fill={wireframeOnly ? 'none' : selectedPalette.body}
                    stroke="#000000"
                    strokeWidth="2.5"
                    strokeDasharray={wireframeOnly ? '5 3' : undefined}
                  />
                  {/* Sleeves contrast panels */}
                  <path
                    d="M76 98 L50 116 L24 68 L70 36 Z"
                    fill={wireframeOnly ? 'none' : selectedPalette.sleeve}
                    stroke="#000000"
                    strokeWidth="2"
                  />
                  <path
                    d="M184 98 L210 116 L236 68 L190 36 Z"
                    fill={wireframeOnly ? 'none' : selectedPalette.sleeve}
                    stroke="#000000"
                    strokeWidth="2"
                  />
                  {/* Reinforced Neck Loop */}
                  <path
                    d="M96 28 Q130 56 164 28"
                    fill={wireframeOnly ? 'none' : selectedPalette.collar}
                    stroke="#000000"
                    strokeWidth="2.5"
                  />
                  {/* Bar-tack Center Guide */}
                  <line x1="130" y1="54" x2="130" y2="252" stroke="#737373" strokeWidth="1" strokeDasharray="3 3" />
                  <text
                    x="130"
                    y="150"
                    textAnchor="middle"
                    fontFamily="Inter, system-ui, sans-serif"
                    fontSize="26"
                    fontWeight="700"
                    fill={wireframeOnly || selectedPalette.body === '#FFFFFF' || selectedPalette.body === '#D4D4D4' ? '#000000' : '#FFFFFF'}
                  >
                    {viewAngle === 'front' ? '15' : 'ZARKO'}
                  </text>
                </svg>

                <div className="flex items-center gap-2 font-sans text-xs">
                  <button
                    type="button"
                    onClick={() => setViewAngle('front')}
                    className={`px-3 py-1 border border-black cursor-pointer ${
                      viewAngle === 'front' ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    Front Seam
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewAngle('back')}
                    className={`px-3 py-1 border border-black cursor-pointer ${
                      viewAngle === 'back' ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    Back Roster
                  </button>
                </div>
              </div>

              {/* Right Palette Controls */}
              <div className="md:col-span-5 p-6 flex flex-col justify-between space-y-6 bg-white">
                <div className="space-y-4">
                  <span className="font-sans text-[11px] uppercase tracking-widest text-[#525252] block">
                    Test Panel Zones
                  </span>
                  <div className="space-y-2">
                    {MONOCHROME_PALETTES.map((pal) => (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => setSelectedPalette(pal)}
                        className={`w-full p-3 border text-left font-sans text-xs flex items-center justify-between transition-colors cursor-pointer ${
                          selectedPalette.id === pal.id
                            ? 'border-black bg-black text-white'
                            : 'border-[#E5E5E5] bg-[#FAFAFA] text-black hover:border-black'
                        }`}
                      >
                        <span>{pal.label}</span>
                        <span className="text-[10px]">
                          {selectedPalette.id === pal.id ? 'ACTIVE' : 'SELECT'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E5E5] space-y-2.5">
                  <Link
                    to="/builder"
                    onClick={() => setModalOpen(false)}
                    className="w-full h-11 bg-black text-white border border-black hover:bg-[#525252] font-sans text-xs font-semibold uppercase tracking-widest flex items-center justify-center rounded-[6px] transition-colors"
                  >
                    Launch Full 3D Studio &rarr;
                  </Link>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="w-full h-10 bg-white text-black border border-[#E5E5E5] hover:border-black font-sans text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
