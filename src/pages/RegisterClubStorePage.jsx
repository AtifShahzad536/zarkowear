import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import { submitContactInquiry } from '../services/api';

const SPORTS_LINES = [
  'Football',
  'Soccer',
  'Basketball',
  'Baseball',
  'Wrestling',
  'Rugby',
  'Volleyball',
  'Cricket',
  'Lacrosse',
  'Softball',
  'Ice Hockey',
  'Gym & Streetwear',
];

const VOLUME_TIERS = [
  '10–20 pcs (MOQ 10 sets / Sample or Small Roster)',
  '21–50 pcs (Team Roster)',
  '51–100 pcs (Multi-Team Club)',
  '101–200 pcs (School / Program)',
  '201–500 pcs (League / Regional Store)',
  '501–1000+ pcs (Wholesale Store Account)',
];

const DISCOUNT_TABLE = [
  { volume: '10 – 20 Pcs', rate: 'Starter Tier', notes: 'MOQ 10 sets or pieces; free mockup within 12 hours & duty-paid express shipping' },
  { volume: '21 – 50 Pcs', rate: 'Team Bracket', notes: 'Full Youth YXS–4XL mix, names, numbers, logos & tailored team quote' },
  { volume: '51 – 200 Pcs', rate: 'Club / Program Tiers', notes: 'Custom partner pricing finalized on call + private labelling' },
  { volume: '201 – 1000+ Pcs', rate: 'Wholesale Dealer Tiers', notes: 'Dedicated account rate agreed directly + duty-paid express & 50/50 payment' },
];

export default function RegisterClubStorePage() {
  const [accountType, setAccountType] = useState('club');
  const [selectedSports, setSelectedSports] = useState(['Football', 'Soccer']);
  const [formData, setFormData] = useState({
    orgName: '',
    contactName: '',
    roleTitle: '',
    email: '',
    phone: '',
    location: '',
    annualVolume: VOLUME_TIERS[1],
    website: '',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleSport = (sport) => {
    setSelectedSports((prev) =>
      prev.includes(sport) ? prev.filter((item) => item !== sport) : [...prev, sport]
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.orgName.trim()) {
      setError('Please enter your Club, School, or Retail Store name.');
      return;
    }
    if (!formData.contactName.trim()) {
      setError('Please enter a primary contact name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter a valid business or organization email address.');
      return;
    }
    if (!formData.phone.trim()) {
      setError('Please enter your WhatsApp or direct phone number.');
      return;
    }
    if (!formData.location.trim()) {
      setError('Please enter your City and State / Country.');
      return;
    }

    const typeLabel = accountType === 'club' ? 'Sports Club / School / League' : 'Sporting Goods Store / Retail Dealer';
    const sportsSummary = selectedSports.length > 0 ? selectedSports.join(', ') : 'General Teamwear';

    const numericVol = parseInt(String(formData.annualVolume || ''), 10) || 10;
    setSubmitting(true);
    try {
      await submitContactInquiry({
        name: `${formData.contactName.trim()} (${formData.orgName.trim()})`,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.orgName.trim(),
        country: formData.location.trim(),
        sport: sportsSummary,
        quantity: numericVol,
        sourcePage: '/register-club-store',
        type: 'club_store_registration',
        metadata: {
          accountType: typeLabel,
          orgName: formData.orgName.trim(),
          contactName: formData.contactName.trim(),
          roleTitle: formData.roleTitle.trim() || 'Partner Buyer',
          location: formData.location.trim(),
          annualVolume: formData.annualVolume,
          sportsLines: selectedSports,
          website: formData.website.trim() || '',
          notes: formData.notes.trim() || '',
        },
        message: [
          '[Club & Store Discount Registration]',
          `Account Type: ${typeLabel}`,
          `Organization / Store: ${formData.orgName.trim()}`,
          `Contact Role: ${formData.roleTitle.trim() || 'Partner Buyer'}`,
          `Location: ${formData.location.trim()}`,
          `Estimated Annual Volume: ${formData.annualVolume}`,
          `Sports Lines: ${sportsSummary}`,
          `Website / Social: ${formData.website.trim() || 'N/A'}`,
          `Notes: ${formData.notes.trim() || 'Requesting special wholesale discount rate sheet.'}`,
        ].join('\n'),
      });

      setSubmittedRecord({
        accountType: typeLabel,
        orgName: formData.orgName.trim(),
        contactName: formData.contactName.trim(),
        email: formData.email.trim(),
        annualVolume: formData.annualVolume,
        sportsSummary,
      });

      setFormData({
        orgName: '',
        contactName: '',
        roleTitle: '',
        email: '',
        phone: '',
        location: '',
        annualVolume: VOLUME_TIERS[1],
        website: '',
        notes: '',
      });
    } catch (err) {
      setError(
        err.message ||
          'Server unreachable right now. Message WhatsApp +92 303 9200750 with your club or store name to activate your discount tier immediately.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="Club & Store Wholesale Accounts | ZARKO Sportswear"
        description="Register your school, sports club, or retail store with Zarko Sportswear for tailored partner pricing, MOQ 10 sets, and direct factory supply."
        canonical="https://www.zarkosportswear.com/register-club-store"
        keywords="club sportswear partner, retail uniform dealer account, teamwear wholesale registration, Sialkot sportswear partner program"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
            { '@type': 'ListItem', position: 2, name: 'Club & Store Registration', item: 'https://www.zarkosportswear.com/register-club-store' },
          ],
        }}
      />

      {/* Top Editorial Header */}
      <section className="bg-[#FAFAFA] border-b border-black py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black">
              Club &amp; Store Wholesale Partner Registration
            </h1>
            <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
              Register your high school program, travel club, league, or sporting goods store for a direct factory partner account. Discounted wholesale rates are tailored and finalized one-on-one after reviewing your annual kit volume and uniform specs.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-black rounded-[6px] overflow-hidden bg-white divide-y lg:divide-y-0 lg:divide-x divide-black">
            <div className="p-5 space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-black">Partner Rates</div>
              <div className="text-xs text-[#525252]">Tailored direct per club &amp; store agreement</div>
            </div>
            <div className="p-5 space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-black">MOQ 10 sets</div>
              <div className="text-xs text-[#525252]">Minimum order is 10 sets or pieces</div>
            </div>
            <div className="p-5 space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-black">12 hours</div>
              <div className="text-xs text-[#525252]">Free mockup with unlimited revisions &amp; $0 fees</div>
            </div>
            <div className="p-5 space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-black">Free Express</div>
              <div className="text-xs text-[#525252]">Duty-paid 4–7d delivery via DHL, FedEx or UPS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Partner Tiers Left + Registration Form Right */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Account Benefits & Discount Table */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
                PARTNER VOLUME TIERS
              </h2>
              <p className="text-sm text-[#525252] leading-relaxed">
                Once registered, our sales desk contacts you directly on email or WhatsApp to finalize your custom partner pricing structure based on team counts, fabric specs, and seasonal reorders.
              </p>

              <div className="border border-black rounded-[6px] overflow-hidden bg-white">
                <table className="w-full text-left text-xs font-sans border-collapse">
                  <thead>
                    <tr className="bg-black text-white uppercase tracking-wider text-[11px]">
                      <th className="py-3 px-4">Annual Volume</th>
                      <th className="py-3 px-4">Partner Program</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E5]">
                    {DISCOUNT_TABLE.map((row) => (
                      <tr key={row.volume} className="hover:bg-[#FAFAFA]">
                        <td className="py-3.5 px-4 font-bold text-black bg-[#F5F5F5] border-r border-[#E5E5E5] whitespace-nowrap">
                          {row.volume}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-black">{row.rate}</div>
                          <div className="text-[11px] text-[#525252] mt-0.5">{row.notes}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4 border-t border-black pt-6">
              <h3 className="font-display text-2xl font-bold uppercase text-black">
                Included With Registered Accounts
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#525252]">
                <li>&bull; Stored Pantone colour profiles so add-on singlets and jerseys match batch-to-batch.</li>
                <li>&bull; Free stitched sample fabric swatch book mailed on qualifying store accounts.</li>
                <li>&bull; Blind white-label carton shipping and custom neck labels available for sporting goods stores.</li>
                <li>&bull; School Purchase Order (PO) and split-payment invoicing supported for athletic directors.</li>
              </ul>

              <div className="pt-2 text-xs text-black space-y-1">
                <div>
                  Need urgent partner onboarding?{' '}
                  <a
                    href="https://wa.me/923039200750"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline underline-offset-4"
                  >
                    WhatsApp +92 303 9200750
                  </a>
                </div>
                <div>
                  Or email directly:{' '}
                  <a href="mailto:zarkosportswear@gmail.com" className="font-bold underline underline-offset-4">
                    zarkosportswear@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Registration Application Form */}
          <div className="lg:col-span-7 bg-[#FAFAFA] p-6 sm:p-8 rounded-[6px]">
            {submittedRecord ? (
              <div className="space-y-5 py-4">
                <div className="inline-block bg-black text-white px-3.5 py-1.5 rounded-[6px] text-xs uppercase tracking-widest font-semibold">
                  Partner Application Received
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-black">
                  Discount Account Brief Logged
                </h2>
                <p className="text-sm text-[#525252] leading-relaxed">
                  Thank you, <strong className="text-black">{submittedRecord.contactName}</strong>. Your{' '}
                  <strong className="text-black">{submittedRecord.accountType}</strong> application for{' '}
                  <strong className="text-black">{submittedRecord.orgName}</strong> ({submittedRecord.annualVolume}) has been routed to our B2B wholesale desk. Expect your rate sheet and partner discount code at{' '}
                  <span className="text-black font-semibold">{submittedRecord.email}</span> within 12 hours.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-widest rounded-[6px] transition-colors cursor-pointer"
                  >
                    Register Another Organization
                  </button>
                  <a
                    href={`https://wa.me/923039200750?text=${encodeURIComponent(
                      `Hi Zarko Sportswear, I just registered ${submittedRecord.orgName} (${submittedRecord.accountType}) for ${submittedRecord.annualVolume}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-6 bg-white text-black border border-black hover:bg-black hover:text-white text-xs font-semibold uppercase tracking-widest rounded-[6px] inline-flex items-center transition-colors"
                  >
                    Verify Instantly on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-2">
                  <span className="block font-sans text-[11px] uppercase tracking-wider font-semibold text-black">
                    1. Account Classification *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 border border-black rounded-[6px] overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => setAccountType('club')}
                      className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b sm:border-b-0 sm:border-r border-black transition-colors cursor-pointer !rounded-none ${
                        accountType === 'club'
                          ? 'bg-black text-white'
                          : 'bg-white text-black hover:bg-[#F5F5F5]'
                      }`}
                    >
                      Sports Club / School / League
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccountType('store')}
                      className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer !rounded-none ${
                        accountType === 'store'
                          ? 'bg-black text-white'
                          : 'bg-white text-black hover:bg-[#F5F5F5]'
                      }`}
                    >
                      Sporting Goods Store / Dealer
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-org" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      {accountType === 'club' ? 'Club / School Name *' : 'Retail Store / Brand Name *'}
                    </label>
                    <input
                      id="reg-org"
                      name="orgName"
                      type="text"
                      required
                      value={formData.orgName}
                      onChange={handleChange}
                      placeholder={accountType === 'club' ? 'e.g. Northside Athletics Club' : 'e.g. Metro Team Sporting Goods'}
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-contact" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Primary Contact Name *
                    </label>
                    <input
                      id="reg-contact"
                      name="contactName"
                      type="text"
                      required
                      value={formData.contactName}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-role" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Role / Position
                    </label>
                    <input
                      id="reg-role"
                      name="roleTitle"
                      type="text"
                      value={formData.roleTitle}
                      onChange={handleChange}
                      placeholder={accountType === 'club' ? 'Athletic Director / Head Coach' : 'Store Owner / Buyer'}
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-email" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Business / Official Email *
                    </label>
                    <input
                      id="reg-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="buyer@cluborstore.com"
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-phone" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="reg-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-location" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      City &amp; State / Country *
                    </label>
                    <input
                      id="reg-location"
                      name="location"
                      type="text"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Dallas, TX, USA"
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-volume" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Estimated Annual Volume *
                    </label>
                    <select
                      id="reg-volume"
                      name="annualVolume"
                      value={formData.annualVolume}
                      onChange={handleChange}
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black focus:outline-none rounded-[6px]"
                    >
                      {VOLUME_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="reg-website" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                      Club / Store Website or Instagram
                    </label>
                    <input
                      id="reg-website"
                      name="website"
                      type="text"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://yourcluborstore.com"
                      className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                    />
                  </div>
                </div>

                {/* Sports Line Multi-Selector */}
                <div className="space-y-2">
                  <span className="block font-sans text-[11px] uppercase tracking-wider text-black font-semibold">
                    Sports Lines Required
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SPORTS_LINES.map((sport) => {
                      const active = selectedSports.includes(sport);
                      return (
                        <button
                          key={sport}
                          type="button"
                          onClick={() => toggleSport(sport)}
                          className={`px-3 py-1.5 border text-xs font-medium rounded-[6px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-black border-[#E5E5E5] hover:border-black'
                          }`}
                        >
                          {sport}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-notes" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                    Additional Notes / Season Timeline
                  </label>
                  <textarea
                    id="reg-notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Share target uniform delivery month, private-label packaging requests, or current kit specs..."
                    className="w-full p-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
                  />
                </div>

                {error && (
                  <div role="alert" className="p-3 border border-black bg-white text-xs text-black rounded-[6px]">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-bold uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Submitting Application...' : 'Register for Special Club & Store Discount'}
                </button>

                <p className="text-[11px] text-[#525252] text-center">
                  Already have artwork ready? <Link to="/custom" className="text-black underline">Submit direct kit order</Link>.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
