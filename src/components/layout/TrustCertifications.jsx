import React from 'react';

const ScciLogo = () => (
  <svg viewBox="0 0 160 140" className="w-full h-10 object-contain select-none" aria-hidden="true">
    <circle cx="80" cy="70" r="56" fill="none" stroke="#000000" strokeWidth="2.5" strokeDasharray="4 2" />
    <circle cx="80" cy="70" r="48" fill="none" stroke="#000000" strokeWidth="1.5" />
    <text x="80" y="68" textAnchor="middle" fontSize="14" fontWeight="800" fill="#000000" letterSpacing="1">
      SCCI
    </text>
    <text x="80" y="84" textAnchor="middle" fontSize="7" fontWeight="700" fill="#525252" letterSpacing="1">
      SIALKOT
    </text>
  </svg>
);

const FbrLogo = () => (
  <svg viewBox="0 0 160 100" className="w-full h-10 object-contain select-none" aria-hidden="true">
    <path d="M20 72 Q80 20 140 72" fill="none" stroke="#000000" strokeWidth="3" />
    <text x="80" y="68" textAnchor="middle" fontSize="26" fontWeight="800" fill="#000000" letterSpacing="2">
      FBR
    </text>
    <text x="80" y="86" textAnchor="middle" fontSize="8" fontWeight="700" fill="#525252" letterSpacing="2">
      EXPORT TAX REG
    </text>
  </svg>
);

const IsoLogo = () => (
  <svg viewBox="0 0 130 130" className="w-full h-10 object-contain select-none" aria-hidden="true">
    <circle cx="65" cy="65" r="56" fill="none" stroke="#000000" strokeWidth="2.5" />
    <circle cx="65" cy="65" r="48" fill="none" stroke="#000000" strokeWidth="1" strokeDasharray="3 2" />
    <text x="65" y="58" textAnchor="middle" fontSize="24" fontWeight="800" fill="#000000">
      ISO
    </text>
    <text x="65" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill="#000000">
      9001:2015
    </text>
  </svg>
);

const CeLogo = () => (
  <svg viewBox="0 0 150 110" className="w-full h-10 object-contain select-none" aria-hidden="true">
    <path d="M62 22 A38 38 0 1 0 62 88" fill="none" stroke="#000000" strokeWidth="10" />
    <path d="M132 22 A38 38 0 1 0 132 88 M94 55 L126 55" fill="none" stroke="#000000" strokeWidth="10" />
  </svg>
);

const NoChildLabourLogo = () => (
  <svg viewBox="0 0 150 110" className="w-full h-10 object-contain select-none" aria-hidden="true">
    <rect x="8" y="10" width="134" height="90" fill="none" stroke="#000000" strokeWidth="3" />
    <text x="75" y="52" textAnchor="middle" fontSize="14" fontWeight="800" fill="#000000" letterSpacing="1">
      NO CHILD
    </text>
    <text x="75" y="74" textAnchor="middle" fontSize="14" fontWeight="800" fill="#000000" letterSpacing="1">
      LABOUR
    </text>
  </svg>
);

const CERTIFICATIONS = [
  { name: 'Sialkot Chamber of Commerce', sub: 'Registered OEM Member', component: ScciLogo },
  { name: 'FBR Pakistan', sub: 'Verified Exporter', component: FbrLogo },
  { name: 'ISO 9001:2015', sub: 'Quality Management', component: IsoLogo },
  { name: 'CE Compliant', sub: 'Export Standards', component: CeLogo },
  { name: 'No Child Labour', sub: 'Ethical Manufacturing', component: NoChildLabourLogo },
];

export default function TrustCertifications() {
  return (
    <div className="bg-[#F5F5F5] border-t border-b border-[#E5E5E5] py-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#E5E5E5]">
          <span className="font-sans text-[11px] uppercase tracking-widest text-black font-semibold">
            Verified Sialkot Export Credentials
          </span>
          <span className="font-sans text-[11px] uppercase tracking-wider text-[#525252]">
            DDP USA Air Express • Customs Clearance Pre-Paid
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CERTIFICATIONS.map((item) => {
            const IconComp = item.component;
            return (
              <div
                key={item.name}
                className="bg-white border border-[#E5E5E5] p-4 flex flex-col items-center text-center gap-2 rounded-[6px]"
              >
                <IconComp />
                <div>
                  <div className="font-sans text-[11px] font-semibold uppercase text-black">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-[#525252]">
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
