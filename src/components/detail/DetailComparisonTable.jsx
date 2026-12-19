import React from 'react';

export default function DetailComparisonTable() {
  const rows = [
    { feature: 'Fabric Weight', standard: '160–180 GSM Mesh', vNeck: '200–220 GSM Interlock', reversible: 'Dual-Ply 160 GSM', tackleTwill: '260–320 GSM Pro-Interlock' },
    { feature: 'Competitive Level', standard: 'Youth & Rec Leagues', vNeck: 'Club & Travel Teams', reversible: 'AAU & Scrimmages', tackleTwill: 'High School Varsity & NCAA' },
    { feature: 'Decoration', standard: '4K Sublimation', vNeck: '4K Sublimation', reversible: 'Dual-Side Sublimation', tackleTwill: 'Stitched Tackle Twill' },
    { feature: 'Seams', standard: '4-Thread Overlock', vNeck: 'Bar-Tacked Stress Zones', reversible: 'Reversible Flatlock', tackleTwill: 'Triple-Needle Bar-Tacked' },
    { feature: 'Minimum Order', standard: 'MOQ 10 sets (1+)', vNeck: 'MOQ 10 sets (1+)', reversible: 'MOQ 10 sets (1+)', tackleTwill: 'MOQ 10 sets (1+)' },
  ];

  return (
    <section className="py-10 border-t border-[#E5E5E5] space-y-5">
      <div className="border-b border-black pb-4">
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-black">
          Standard vs. V-Neck vs. Reversible vs. Tackle Twill
        </h2>
      </div>

      <div className="border border-black overflow-x-auto rounded-[6px]">
        <table className="w-full text-left text-xs font-sans border-collapse">
          <thead>
            <tr className="bg-black text-white uppercase tracking-wider">
              <th className="py-3 px-4">Specification</th>
              <th className="py-3 px-4">Standard Kit</th>
              <th className="py-3 px-4">V-Neck Cut</th>
              <th className="py-3 px-4">Reversible</th>
              <th className="py-3 px-4">Varsity Twill</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {rows.map((row) => (
              <tr key={row.feature} className="hover:bg-[#F5F5F5]">
                <th scope="row" className="py-3 px-4 font-bold text-black bg-[#F5F5F5] border-r border-[#E5E5E5]">
                  {row.feature}
                </th>
                <td className="py-3 px-4 text-black">{row.standard}</td>
                <td className="py-3 px-4 text-[#525252]">{row.vNeck}</td>
                <td className="py-3 px-4 text-[#525252]">{row.reversible}</td>
                <td className="py-3 px-4 font-semibold text-black">{row.tackleTwill}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
