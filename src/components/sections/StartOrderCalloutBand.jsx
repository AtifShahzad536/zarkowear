import React from 'react';
import { Link } from 'react-router-dom';

export default function StartOrderCalloutBand({ onStartOrder }) {
  return (
    <section
      aria-labelledby="start-order-callout-heading"
      className="bg-black text-white border-b border-black py-20 sm:py-28"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
        <h2
          id="start-order-callout-heading"
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-white"
        >
          START YOUR CUSTOM UNIFORM ORDER. FREE DESIGN. NOTHING MADE UNTIL YOU APPROVE.
        </h2>

        <p className="text-sm sm:text-base text-[#D4D4D4] max-w-2xl mx-auto leading-relaxed">
          No generic stock templates and MOQ 10 sets or pieces. Send your rough sketch or team logo, inspect a Free mockup within 12 hours with unlimited revisions, and pay zero design or setup fees.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          {onStartOrder ? (
            <button
              type="button"
              onClick={onStartOrder}
              className="h-12 px-8 bg-white text-black border border-white hover:bg-black hover:text-white font-sans text-xs font-bold uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer inline-flex items-center gap-2"
            >
              <span>Start Custom Order</span>
              <span aria-hidden="true">&rsaquo;</span>
            </button>
          ) : (
            <Link
              to="/custom"
              className="h-12 px-8 bg-white text-black border border-white hover:bg-black hover:text-white font-sans text-xs font-bold uppercase tracking-widest transition-colors rounded-[6px] inline-flex items-center gap-2"
            >
              <span>Start Custom Order</span>
              <span aria-hidden="true">&rsaquo;</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
