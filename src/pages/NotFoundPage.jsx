import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import { resolvePublicRedirect } from '../services/cmsApi';

export default function NotFoundPage() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    resolvePublicRedirect(location.pathname)
      .then((res) => {
        if (!active || !res?.data?.match?.toPath) return;
        const target = res.data.match.toPath;
        if (/^https?:\/\//i.test(target)) {
          window.location.replace(target);
        } else {
          navigate(target, { replace: true });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [location.pathname, navigate]);
  return (
    <main className="min-h-[70vh] bg-white text-black flex items-center justify-center border-b border-black px-4 py-20">
      <SeoHead
        title="Page Not Found | ZARKO Sportswear"
        description="The requested page could not be found on Zarko Sportswear. Browse our custom sport uniform collections or request a team quote."
        canonical="https://www.zarkosportswear.com/404"
        robots="noindex, nofollow"
      />
      <section className="max-w-xl w-full border border-black rounded-[6px] bg-[#FAFAFA] p-8 sm:p-12 text-center space-y-6">
        <span className="font-sans text-xs uppercase tracking-widest border border-black bg-black text-white px-3 py-1 rounded-[6px] inline-block">
          Error 404
        </span>
        <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase text-black">
          Page Not Found
        </h1>
        <p className="text-sm text-[#525252]">
          The URL you requested is unavailable or moved. Return to our sport catalog or request a mockup quote directly.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/"
            className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
          >
            Back Home
          </Link>
          <Link
            to="/custom"
            className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
          >
            Start Order
          </Link>
        </div>
        <div className="pt-4 border-t border-[#E5E5E5] flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-sans text-[#525252]">
          <Link to="/custom-soccer-uniforms" className="hover:text-black underline">Soccer</Link>
          <Link to="/custom-football-uniforms" className="hover:text-black underline">Football</Link>
          <Link to="/custom-basketball-uniforms" className="hover:text-black underline">Basketball</Link>
          <Link to="/custom-wrestling-singlets" className="hover:text-black underline">Wrestling</Link>
          <Link to="/custom-rugby-uniforms" className="hover:text-black underline">Rugby</Link>
          <Link to="/builder" className="hover:text-black underline">3D Builder</Link>
        </div>
      </section>
    </main>
  );
}
