import React from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/layout/SiteHeader';
import SeoHead from '../components/ui/SeoHead';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <SeoHead
        title="3D Studio Maintenance | ZARKO Sportswear"
        description="The Zarko Sportswear 3D custom uniform studio is temporarily offline for maintenance. Submit a direct mockup request instead."
        robots="noindex, nofollow"
      />
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full border border-black bg-[#FAFAFA] p-8 text-center space-y-5 rounded-[6px]">
          <span className="inline-block px-3 py-1 font-sans text-[10px] uppercase tracking-widest bg-black text-white">
            Maintenance
          </span>
          <h1 className="font-display text-4xl font-extrabold uppercase text-black">
            3D Custom Builder
          </h1>
          <p className="text-sm text-[#525252]">
            The 3D studio is temporarily offline for maintenance. Submit your mockup request directly below.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="https://wa.me/923039200750"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-11 bg-black text-white font-sans text-xs uppercase tracking-widest flex items-center justify-center"
            >
              WhatsApp Desk
            </a>
            <Link
              to="/custom"
              className="flex-1 h-11 border border-black bg-white text-black font-sans text-xs uppercase tracking-widest flex items-center justify-center rounded-[6px]"
            >
              Custom Order
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
