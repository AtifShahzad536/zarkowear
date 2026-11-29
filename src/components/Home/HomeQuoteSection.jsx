import React, { useState } from 'react';
import { FaUpload, FaFileAlt, FaCheckCircle, FaWhatsapp, FaShieldAlt, FaClock, FaTruck, FaPaperPlane } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

export default function HomeQuoteSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    team: '',
    sport: 'Soccer',
    quantity: '25',
    details: '',
  });
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const sportsList = [
    'Soccer',
    'Basketball',
    'Football',
    'Baseball',
    'Softball',
    'Volleyball',
    'Wrestling',
    'Rugby',
    'Ice Hockey',
    'Flag Football',
    'Esports',
    'Lacrosse',
    'Cricket',
    'Gym & Activewear',
    'Streetwear',
    'Other Sport'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setFileName(selected.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    setError('');
    setSubmitting(true);

    const apiBase = (import.meta.env.VITE_API_BASE || '').trim();
    const endpoint = apiBase ? `${apiBase}/api/inquiry/custom` : '/api/inquiry/custom';

    const fd = new FormData();
    fd.append('name', formData.name);
    fd.append('email', formData.email);
    fd.append('phone', formData.phone);
    fd.append('team', formData.team);
    fd.append('sport', formData.sport);
    fd.append('quantity', formData.quantity);
    fd.append('details', `[Homepage Direct Inquiry] Sport: ${formData.sport} | Qty: ${formData.quantity} | Team: ${formData.team}\n${formData.details}`);
    if (file) {
      fd.append('file', file);
    }

    try {
      const res = await fetch(endpoint, { method: 'POST', body: fd });
      const contentType = res.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');
      const payload = isJson ? await res.json() : await res.text();

      if (!res.ok) {
        throw new Error((isJson ? payload?.error : payload) || 'Submission failed');
      }

      setStatus(payload?.message || 'Thank you! Your quote request has been received. Our team will send your 3D mockup within 12 hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        team: '',
        sport: 'Soccer',
        quantity: '25',
        details: '',
      });
      setFile(null);
      setFileName('');
    } catch (err) {
      setError(err.message || 'Failed to submit quote request. Please reach us directly via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="homepage-quote-form" className="relative bg-[#0A0C16] text-white py-20 sm:py-28 overflow-hidden border-t border-indigo-950 scroll-mt-10">
      {/* Background ambient lighting matching header & teamwear sections */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[350px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[350px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[94%] xl:max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (5 Cols) - Brand Value Proposition, Trust & Direct Contacts */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-extrabold uppercase tracking-[0.2em]">
              Direct Sialkot Factory Desk
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight leading-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Request a Free <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-indigo-400">
                Custom Teamwear
              </span> Quote
            </h2>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-medium">
              Share your team roster requirements, color scheme, or sketches. Our Sialkot production team will draft your high-resolution 3D digital mockup and itemized landed pricing within 12 hours.
            </p>

            {/* 4 Trust Feature Cards */}
            <div className="grid grid-cols-2 gap-3.5 pt-2">
              <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                <span className="text-[10px] uppercase font-black tracking-wider text-indigo-300 flex items-center gap-1.5">
                  <FaClock className="text-xs" /> 12-Hour Proof
                </span>
                <p className="text-[11px] text-slate-300 font-medium">Free 3D digital mockup before cutting</p>
              </div>

              <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                <span className="text-[10px] uppercase font-black tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <FaCheckCircle className="text-xs" /> Low 15-Set MOQ
                </span>
                <p className="text-[11px] text-slate-300 font-medium">Small clubs & youth leagues welcome</p>
              </div>

              <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                <span className="text-[10px] uppercase font-black tracking-wider text-blue-400 flex items-center gap-1.5">
                  <FaTruck className="text-xs" /> DDP USA Express
                </span>
                <p className="text-[11px] text-slate-300 font-medium">All import duties & tariffs pre-paid</p>
              </div>

              <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                <span className="text-[10px] uppercase font-black tracking-wider text-amber-400 flex items-center gap-1.5">
                  <FaShieldAlt className="text-xs" /> 8–12 Days Prod.
                </span>
                <p className="text-[11px] text-slate-300 font-medium">Standard turnaround directly to your door</p>
              </div>
            </div>

            {/* Quick Contact & WhatsApp Pill */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/923039200750"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-emerald-900/30"
              >
                <FaWhatsapp className="text-sm" /> Chat on WhatsApp
              </a>
              <span className="text-xs text-slate-400">
                Or email: <a href="mailto:zarkosportswear@gmail.com" className="text-indigo-400 hover:underline">zarkosportswear@gmail.com</a>
              </span>
            </div>
          </div>

          {/* Right Column (7 Cols) - Sleek Dark Quote Form matching Header/Navbar */}
          <div className="lg:col-span-7 bg-[#11162B] border border-white/10 p-6 sm:p-8 lg:p-10 rounded-2xl shadow-2xl relative">
            <div className="mb-6 pb-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-white">
                  Fast Wholesale Inquiry
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  No commitment required • Direct factory response
                </p>
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-indigo-400 bg-indigo-950/80 border border-indigo-500/30 px-3 py-1 rounded-full">
                Step 1 of 1
              </span>
            </div>

            {status && (
              <div className="mb-6 p-4 rounded-lg bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs font-semibold flex items-start gap-2.5">
                <FaCheckCircle className="text-base text-emerald-400 mt-0.5 shrink-0" />
                <span>{status}</span>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 rounded-lg bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Coach Marcus Miller"
                    className="w-full bg-[#0A0D1A] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="marcus@dallassoccer.org"
                    className="w-full bg-[#0A0D1A] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-[#0A0D1A] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">
                    Team / Club / School Name
                  </label>
                  <input
                    type="text"
                    name="team"
                    value={formData.team}
                    onChange={handleInputChange}
                    placeholder="e.g. Dallas Strikers FC"
                    className="w-full bg-[#0A0D1A] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">
                    Sport Category *
                  </label>
                  <select
                    name="sport"
                    value={formData.sport}
                    onChange={handleInputChange}
                    className="w-full bg-[#0A0D1A] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition cursor-pointer"
                  >
                    {sportsList.map((s) => (
                      <option key={s} value={s} className="bg-[#0A0D1A] text-white">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">
                    Estimated Quantity
                  </label>
                  <select
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="w-full bg-[#0A0D1A] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition cursor-pointer"
                  >
                    <option value="15-24 sets" className="bg-[#0A0D1A] text-white">15–24 Sets (Low MOQ)</option>
                    <option value="25-50 sets" className="bg-[#0A0D1A] text-white">25–50 Sets (Standard Squad)</option>
                    <option value="51-100 sets" className="bg-[#0A0D1A] text-white">51–100 Sets (Multi-Team)</option>
                    <option value="101+ sets" className="bg-[#0A0D1A] text-white">101+ Sets (Club Bulk / Best Tier)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">
                  Project Notes, Colors, or Sizing Requirements
                </label>
                <textarea
                  name="details"
                  rows={3}
                  value={formData.details}
                  onChange={handleInputChange}
                  placeholder="Tell us about your team colors, required jersey numbers, fabric preference (e.g., 160 GSM Dri-FIT), or target delivery deadline..."
                  className="w-full bg-[#0A0D1A] border border-white/10 rounded-lg p-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition resize-none"
                />
              </div>

              {/* Upload Crest / Sketch */}
              <div className="border border-dashed border-white/15 rounded-lg p-4 bg-[#0A0D1A]/50 hover:border-indigo-500/50 transition">
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                      <FaUpload className="text-xs" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold text-slate-200">
                        {fileName ? fileName : 'Upload Logo, Sketch, or Roster Sheet'}
                      </span>
                      <span className="block text-[9px] text-slate-500">
                        PNG, JPG, PDF, AI, EPS or ZIP up to 25MB
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded bg-white/10 text-slate-200 hover:bg-white/15 transition">
                    Browse
                  </span>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".png,.jpg,.jpeg,.pdf,.ai,.eps,.zip"
                  />
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-extrabold text-xs uppercase tracking-wider transition shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                {submitting ? (
                  <span>Transmitting Request...</span>
                ) : (
                  <>
                    <FaPaperPlane className="text-xs" />
                    <span>Send Inquiry &amp; Get Free 3D Mockup in 12 Hours</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
