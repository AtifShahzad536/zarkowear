import React, { useState, useEffect } from 'react';
import { submitCustomInquiry } from '../../services/api';

const SPORTS_OPTIONS = [
  'Football',
  'Soccer',
  'Basketball',
  'Baseball',
  'Wrestling',
  'Rugby',
  'Cricket',
  'Volleyball',
  'Softball',
  'Ice hockey',
  'Lacrosse',
  'Gym wear',
];

export default function MockupQuoteForm({ preselectedSport = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sport: 'Football',
    details: '',
    quantity: 35,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (preselectedSport) {
      setFormData((prev) => ({ ...prev, sport: preselectedSport }));
    }
  }, [preselectedSport]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? value : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const qtyNum = Number(formData.quantity);
    if (!formData.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!Number.isFinite(qtyNum) || qtyNum < 1) {
      setError('Please enter at least 1 piece (no minimum order).');
      return;
    }

    setSubmitting(true);
    const fd = new FormData();
    fd.append('name', formData.name.trim());
    fd.append('email', formData.email.trim());
    fd.append('sport', formData.sport);
    fd.append('quantity', String(qtyNum));
    fd.append(
      'details',
      `[Mockup Quote Request]\nSport: ${formData.sport}\nQuantity: ${qtyNum} sets\nDetails: ${formData.details || 'Standard factory quote requested'}`
    );

    try {
      await submitCustomInquiry(fd);
      setSubmitted({
        name: formData.name.trim(),
        sport: formData.sport,
        quantity: qtyNum,
        email: formData.email.trim(),
      });
      setFormData({
        name: '',
        email: '',
        sport: 'Football',
        details: '',
        quantity: 35,
      });
    } catch (err) {
      setError(
        err.message ||
          'Unable to reach server right now. Message us on WhatsApp +92 303 9200750 for your free 24–48 hour mockup.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="get-your-mockup"
      aria-labelledby="get-your-mockup-heading"
      className="bg-white py-14 sm:py-20 scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Messaging & Factory Identity */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2
                id="get-your-mockup-heading"
                className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-black"
              >
                GET YOUR MOCKUP
              </h2>
              <p className="text-base text-black font-medium mt-3">
                Prefer to chat? Message us directly.
              </p>
            </div>

            <div className="border-t border-black divide-y divide-[#E5E5E5]">
              <div className="py-4">
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#525252] block mb-1">
                  Direct WhatsApp Line
                </span>
                <a
                  href="https://wa.me/923039200750"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-base font-semibold text-black hover:underline underline-offset-4"
                >
                  WhatsApp +92 303 9200750
                </a>
              </div>

              <div className="py-4">
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#525252] block mb-1">
                  Factory Sales Email
                </span>
                <a
                  href="mailto:zarkosportswear@gmail.com"
                  className="font-sans text-base font-semibold text-black hover:underline underline-offset-4"
                >
                  zarkosportswear@gmail.com
                </a>
              </div>

              <div className="py-4">
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#525252] block mb-1">
                  Manufacturing Hub
                </span>
                <p className="font-sans text-xs text-black uppercase tracking-wider">
                  ZARKO — Sportswear manufacturer, Sialkot, Pakistan
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Borderless Quote Request Form Surface */}
          <div className="lg:col-span-7 bg-[#FAFAFA] p-6 sm:p-8 rounded-[6px]">
            {submitted ? (
              <div className="space-y-4 py-4">
                <div className="font-sans text-xs uppercase tracking-widest border border-black bg-black text-white inline-block px-3 py-1 rounded-[6px]">
                  Request Confirmed
                </div>
                <h3 className="font-display text-3xl font-bold uppercase text-black">
                  Mockup Brief Received
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">
                  Thank you, <strong className="text-black">{submitted.name}</strong>. Your request for{' '}
                  <strong className="text-black">{submitted.quantity} piece(s)</strong> of{' '}
                  <strong className="text-black">{submitted.sport}</strong> uniforms has been logged. Our design desk will email{' '}
                  <span className="font-sans text-black">{submitted.email}</span> within 24–48 hours with unlimited free revisions.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="h-11 px-6 border border-black bg-black text-white hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                  <a
                    href={`https://wa.me/923039200750?text=${encodeURIComponent(
                      `Hi Zarko Sportswear, I just submitted a mockup request for ${submitted.quantity} sets of ${submitted.sport} uniforms (${submitted.email}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-6 border border-black bg-white text-black hover:bg-black hover:text-white font-sans text-xs uppercase tracking-widest inline-flex items-center transition-colors rounded-[6px]"
                  >
                    Fast-Track on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="mockup-name" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Name *
                    </label>
                    <input
                      id="mockup-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Coach / Manager Name"
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="mockup-email" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Email *
                    </label>
                    <input
                      id="mockup-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@school.org"
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="mockup-sport" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Sport *
                    </label>
                    <select
                      id="mockup-sport"
                      name="sport"
                      value={formData.sport}
                      onChange={handleChange}
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black focus:outline-none rounded-[6px]"
                    >
                      {SPORTS_OPTIONS.map((sp) => (
                        <option key={sp} value={sp}>
                          {sp}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="mockup-quantity" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Quantity (No Minimum — 1+ Piece) *
                    </label>
                    <input
                      id="mockup-quantity"
                      name="quantity"
                      type="number"
                      min={1}
                      required
                      value={formData.quantity}
                      onChange={handleChange}
                      className="w-full h-11 px-3 bg-white border border-black font-sans text-sm text-black focus:outline-none rounded-[6px]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="mockup-details" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                    Details
                  </label>
                  <textarea
                    id="mockup-details"
                    name="details"
                    rows={3}
                    value={formData.details}
                    onChange={handleChange}
                    placeholder="Team colours, logo placement, roster numbering, or delivery date..."
                    className="w-full p-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 border border-black bg-white font-sans text-xs text-black rounded-[6px]"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Sending request...' : 'Send request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
