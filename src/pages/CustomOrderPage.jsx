import React, { useEffect, useState } from 'react';
import SeoHead from '../components/ui/SeoHead';

export default function CustomOrderPage({ isEmbedded = false }) {
  const [fileName, setFileName] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEmbedded) {
      window.scrollTo(0, 0);
    }
  }, [isEmbedded]);

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('');
    setError('');
    setSubmitting(true);
    const formEl = e.currentTarget;
    const apiBase = (import.meta.env.VITE_API_BASE || '').trim();
    const endpoint = apiBase ? `${apiBase}/api/inquiry/custom` : '/api/inquiry/custom';
    const fd = new FormData(formEl);
    try {
      const res = await fetch(endpoint, { method: 'POST', body: fd });
      const contentType = res.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');
      let payload = null;
      try {
        payload = isJson ? await res.json() : await res.text();
      } catch {
        payload = null;
      }

      if (!res.ok) {
        const message = isJson ? payload?.error : payload || 'Submit failed';
        throw new Error(message || 'Submit failed');
      }

      setStatus((isJson && payload?.message) || 'Your request has been logged. Free digital mockup will arrive within 24–48 hours (valid 30 days).');
      formEl.reset();
      setFileName('');
    } catch (err) {
      setError(err.message || 'Unable to submit online. Please message +92 303 9200750 on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  }

  const formCard = (
    <div className="border border-black bg-[#FAFAFA] p-6 sm:p-8 rounded-[6px]">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="custom-name" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              Full Name *
            </label>
            <input
              id="custom-name"
              name="name"
              type="text"
              required
              placeholder="Coach / Buyer Name"
              className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
            />
          </div>
          <div>
            <label htmlFor="custom-email" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              Email *
            </label>
            <input
              id="custom-email"
              name="email"
              type="email"
              required
              placeholder="name@school.org"
              className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="custom-sport" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              Sport *
            </label>
            <select
              id="custom-sport"
              name="sport"
              defaultValue="Football"
              className="w-full h-11 px-3 bg-white border border-black text-sm text-black focus:outline-none rounded-[6px]"
            >
              {[
                'Football',
                'Soccer',
                'Basketball',
                'Baseball',
                'Wrestling',
                'Rugby',
                'Cricket',
                'Volleyball',
                'Softball',
                'Ice Hockey',
                'Lacrosse',
                'Gym & Fitness',
              ].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="custom-qty" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              Quantity (No Minimum — 1+) *
            </label>
            <input
              id="custom-qty"
              name="quantity"
              type="number"
              min={1}
              defaultValue={25}
              required
              className="w-full h-11 px-3 bg-white border border-black font-sans text-sm text-black focus:outline-none rounded-[6px]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="custom-details" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
            Specifications &amp; Roster Notes
          </label>
          <textarea
            id="custom-details"
            name="details"
            rows={4}
            placeholder="Share team colours, sublimation vs tackle twill, neck loop style, or delivery target..."
            className="w-full p-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
          />
        </div>

        <div>
          <span className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
            Upload Logo or Tech Pack (Optional)
          </span>
          <label className="flex items-center justify-between gap-3 p-3 bg-white border border-black cursor-pointer hover:bg-[#F5F5F5] transition-colors rounded-[6px]">
            <span className="font-sans text-xs text-[#525252] truncate">
              {fileName || 'Select AI, PDF, PNG, JPG or ZIP file...'}
            </span>
            <span className="px-3 py-1 bg-black text-white font-sans text-[10px] uppercase tracking-wider shrink-0">
              Browse
            </span>
            <input
              type="file"
              name="file"
              accept=".png,.jpg,.jpeg,.pdf,.ai,.eps,.zip"
              className="hidden"
              onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
            />
          </label>
        </div>

        {status && (
          <div className="p-3 border border-black bg-black text-white font-sans text-xs rounded-[6px]">
            {status}
          </div>
        )}
        {error && (
          <div className="p-3 border border-black bg-white text-black font-sans text-xs rounded-[6px]">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full h-12 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer disabled:opacity-50"
        >
          {submitting ? 'Submitting Order...' : 'Send request'}
        </button>
      </form>
    </div>
  );

  if (isEmbedded) {
    return <div className="w-full">{formCard}</div>;
  }

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="Order Custom Team Uniforms & Mockups | ZARKO"
        description="Order custom sportswear from 1 piece (no minimum). Free 24–48h digital mockup with unlimited revisions & free express duty-paid shipping in 4–7 days."
        canonical="https://www.zarkosportswear.com/custom"
      />

      <section className="border-b border-black bg-[#FAFAFA] py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight text-black">
            Start Your Custom Team Uniform Order
          </h1>
          <p className="text-sm sm:text-base text-[#525252] mt-3 max-w-2xl">
            No minimum order—order one piece if needed. Send your sport, colours, and crest for a free digital mockup within 24–48 hours (unlimited revisions) and free express duty-paid shipping.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl font-bold uppercase text-black">
              Manufacturing &amp; Payment Terms
            </h2>
            <div className="border-t border-black divide-y divide-[#E5E5E5] font-sans text-xs">
              <div className="py-3.5 flex justify-between">
                <span className="text-[#525252] uppercase">Minimum Order</span>
                <span className="font-bold text-black">No minimum (order 1+ piece)</span>
              </div>
              <div className="py-3.5 flex justify-between">
                <span className="text-[#525252] uppercase">Mockup &amp; Revisions</span>
                <span className="font-bold text-black">Free in 24–48h (unlimited)</span>
              </div>
              <div className="py-3.5 flex justify-between">
                <span className="text-[#525252] uppercase">Sample / Bulk Lead</span>
                <span className="font-bold text-black">10 days sample • 15–25 days bulk</span>
              </div>
              <div className="py-3.5 flex justify-between">
                <span className="text-[#525252] uppercase">Express Shipping</span>
                <span className="font-bold text-black">Free • 4–7 days duty paid (50+ countries)</span>
              </div>
              <div className="py-3.5 flex justify-between">
                <span className="text-[#525252] uppercase">Payment Terms</span>
                <span className="font-bold text-black">50% deposit / 50% dispatch (&lt;$500 upfront)</span>
              </div>
              <div className="py-3.5 flex justify-between">
                <span className="text-[#525252] uppercase">Direct WhatsApp</span>
                <a href="https://wa.me/923039200750" target="_blank" rel="noopener noreferrer" className="font-bold text-black underline">
                  +92 303 9200750
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">{formCard}</div>
        </div>
      </section>
    </main>
  );
}
