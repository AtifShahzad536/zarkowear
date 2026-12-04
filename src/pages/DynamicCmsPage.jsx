import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import ResponsiveMedia from '../components/ui/ResponsiveMedia';
import { fetchPageBySlug } from '../services/cmsApi';
import NotFoundPage from './NotFoundPage';

/**
 * Renders any admin-created dynamic page at `/p/:slug`.
 */
export default function DynamicCmsPage() {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [sections, setSections] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;
    setStatus('loading');
    const preview = window.location.search.includes('preview=true');
    fetchPageBySlug(slug, preview)
      .then((res) => {
        if (!active) return;
        setPage(res?.data?.page || null);
        setSections(res?.data?.sections || []);
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('not_found');
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (status === 'loading') {
    return <main className="min-h-screen bg-white py-20 px-6 text-center text-sm text-[#525252]">Loading page...</main>;
  }
  if (status === 'not_found' || !page) {
    return <NotFoundPage />;
  }

  return (
    <main className="bg-white min-h-screen text-black">
      <SeoHead
        title={page.seo?.metaTitle || `${page.title} | ZARKO Sportswear`}
        description={page.seo?.metaDescription || ''}
      />
      {sections.length === 0 ? (
        <section className="max-w-[1000px] mx-auto py-16 px-4 sm:px-8">
          <h1 className="text-4xl font-bold uppercase">{page.title}</h1>
        </section>
      ) : (
        sections.map((sec) => (
          <section key={sec._id} className="max-w-[1200px] mx-auto py-14 px-4 sm:px-8 border-b border-[#E5E5E5] last:border-b-0 space-y-5">
            {sec.badge && <p className="text-xs uppercase tracking-widest text-[#525252]">{sec.badge}</p>}
            {sec.title && <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight">{sec.title}</h2>}
            {sec.subtitle && <p className="text-base text-[#525252] max-w-3xl">{sec.subtitle}</p>}
            {sec.body && <div className="prose max-w-none text-sm text-[#262626]" dangerouslySetInnerHTML={{ __html: sec.body }} />}
            {sec.mediaUrls?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {sec.mediaUrls.map((url, idx) => (
                  <ResponsiveMedia key={idx} src={url} alt={sec.title || page.title} className="w-full rounded-[6px] object-cover max-h-96" />
                ))}
              </div>
            )}
            {sec.ctaLabel && (
              <div className="pt-2">
                <Link to={sec.ctaUrl || '/contact'} className="inline-flex px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-widest rounded-[6px]">
                  {sec.ctaLabel}
                </Link>
              </div>
            )}
          </section>
        ))
      )}
    </main>
  );
}
