import React, { useEffect, useState } from 'react';
import SeoHead from '../components/ui/SeoHead';
import { COMPANY_DETAILS } from '../data/company-constants.data';
import { submitContactInquiry } from '../services/api';

const SPORTS_LIST = [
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
  'Other Sportswear',
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sport: 'Football',
    quantity: '10',
    message: '',
  });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    setError('');
    setLoading(true);
    try {
      await submitContactInquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        sport: formData.sport,
        quantity: formData.quantity,
        message: formData.message,
        type: 'contact_page',
      });
      setStatus('Inquiry submitted. Our factory sales desk will reply with your free mockup within 12 hours.');
      setFormData({ name: '', email: '', phone: '', sport: 'Football', quantity: '10', message: '' });
    } catch (err) {
      setError(err.message || 'Submission failed. Please message WhatsApp +92 303 9200750.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="Contact Zarko Sportswear — Factory Quote Desk"
        description="Message Zarko Sportswear on WhatsApp or email for MOQ 10 uniform pricing, fabric specs, and free mockup within 12 hours with duty-paid USA delivery."
        canonical="https://www.zarkosportswear.com/contact"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          url: 'https://www.zarkosportswear.com/contact',
          name: 'Contact Zarko Sportswear — Factory Quote Desk',
        }}
      />

      <section className="border-b border-black bg-[#FAFAFA] py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight text-black">
            Contact Our Uniform Manufacturing Desk
          </h1>
          <p className="text-sm sm:text-base text-[#525252] mt-3 max-w-xl">
            MOQ 10 sets or pieces. Free digital mockups delivered within 12 hours with unlimited revisions. Quotes valid 30 days.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl font-bold uppercase text-black">
              Direct Channels
            </h2>
            <div className="border-t border-black divide-y divide-[#E5E5E5] font-sans text-xs">
              <div className="py-4">
                <span className="text-[#525252] uppercase block mb-1">WhatsApp Direct</span>
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-black underline"
                >
                  {COMPANY_DETAILS.whatsapp}
                </a>
              </div>
              <div className="py-4">
                <span className="text-[#525252] uppercase block mb-1">Email</span>
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-base font-bold text-black underline">
                  {COMPANY_DETAILS.email}
                </a>
              </div>
              <div className="py-4">
                <span className="text-[#525252] uppercase block mb-1">Factory Address</span>
                <span className="text-black">{COMPANY_DETAILS.address}</span>
              </div>
              <div className="py-4">
                <span className="text-[#525252] uppercase block mb-2">Quote Checklist — What to Send</span>
                <ul className="space-y-1.5 text-sm text-[#333333] list-disc pl-5">
                  <li>Sport &amp; garment type (jersey, shorts, singlet, full set)</li>
                  <li>Quantity (minimum 10 sets or pieces)</li>
                  <li>Sizes (Youth YXS–YXL, Women&apos;s, Adult XS–4XL)</li>
                  <li>Team colors &amp; Pantone codes if available</li>
                  <li>Logo / crest / artwork (AI, PDF, PNG, or rough sketch)</li>
                  <li>Target game-day or delivery deadline</li>
                  <li>USA city &amp; state for duty-paid door-to-door delivery</li>
                </ul>
                <p className="mt-3 text-xs text-[#525252]">
                  Next step: receive your free digital mockup within 12 hours before approving production.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FAFAFA] p-6 sm:p-8 rounded-[6px]">
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block font-sans text-[11px] uppercase mb-1.5">Name *</label>
                  <input id="contact-name" name="name" required value={formData.name} onChange={handleChange} placeholder="Your Name" className="w-full h-11 px-3 bg-white border border-black text-sm focus:outline-none rounded-[6px]" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-sans text-[11px] uppercase mb-1.5">Email *</label>
                  <input id="contact-email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="name@team.org" className="w-full h-11 px-3 bg-white border border-black text-sm focus:outline-none rounded-[6px]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block font-sans text-[11px] uppercase mb-1.5">WhatsApp / Phone *</label>
                  <input id="contact-phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+1 555 000 0000" className="w-full h-11 px-3 bg-white border border-black text-sm focus:outline-none rounded-[6px]" />
                </div>
                <div>
                  <label htmlFor="contact-sport" className="block font-sans text-[11px] uppercase mb-1.5">Sport</label>
                  <select id="contact-sport" name="sport" value={formData.sport} onChange={handleChange} className="w-full h-11 px-3 bg-white border border-black text-sm focus:outline-none rounded-[6px]">
                    {SPORTS_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-qty" className="block font-sans text-[11px] uppercase mb-1.5">Quantity (MOQ 10 sets)</label>
                  <input id="contact-qty" name="quantity" type="number" min={10} required value={formData.quantity} onChange={handleChange} className="w-full h-11 px-3 bg-white border border-black font-sans text-sm focus:outline-none rounded-[6px]" />
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block font-sans text-[11px] uppercase mb-1.5">Details</label>
                <textarea id="contact-msg" name="message" rows={4} value={formData.message} onChange={handleChange} placeholder="Share colours, roster needs, or fabric questions..." className="w-full p-3 bg-white border border-black text-sm focus:outline-none rounded-[6px]" />
              </div>

              {status && <div className="p-3 bg-black text-white font-sans text-xs rounded-[6px]">{status}</div>}
              {error && <div className="p-3 border border-black bg-white text-black font-sans text-xs rounded-[6px]">{error}</div>}

              <button type="submit" disabled={loading} className="w-full h-12 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer rounded-[6px]">
                {loading ? 'Sending...' : 'Send request'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
