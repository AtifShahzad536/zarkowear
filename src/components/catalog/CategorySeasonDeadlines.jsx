import React from 'react';

const SEASON_SCHEDULE = [
  { season: 'Fall Season', sports: 'Soccer, Football, Volleyball', firstGame: 'Late Aug / Early Sep', orderDeadline: 'June 25 – July 10', deliveryDate: 'By August 10–15' },
  { season: 'Winter Season', sports: 'Basketball, Wrestling, Ice Hockey', firstGame: 'Late Nov / Early Dec', orderDeadline: 'October 1 – October 15', deliveryDate: 'By November 10–15' },
  { season: 'Spring Season', sports: 'Baseball, Softball, Lacrosse', firstGame: 'March / Early April', orderDeadline: 'January 15 – February 5', deliveryDate: 'By March 1–10' },
];

export default function CategorySeasonDeadlines({ cleanSport = 'Soccer' }) {
  return (
    <section className="w-full my-6 bg-black text-white p-6 sm:p-8 rounded-[6px]">
      <div className="mb-6 border-b border-[#525252] pb-5">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
          When To Order Custom {cleanSport} Uniforms
        </h2>
      </div>

      <div className="border border-[#525252] overflow-x-auto">
        <table className="w-full text-left text-xs font-sans border-collapse">
          <thead>
            <tr className="bg-white text-black uppercase tracking-wider">
              <th className="py-3 px-4">Season</th>
              <th className="py-3 px-4">Sports</th>
              <th className="py-3 px-4">First Match</th>
              <th className="py-3 px-4">Approve Mockup By</th>
              <th className="py-3 px-4">USA Arrival</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#404040]">
            {SEASON_SCHEDULE.map((row) => (
              <tr key={row.season}>
                <td className="py-3 px-4 font-bold text-white">{row.season}</td>
                <td className="py-3 px-4 text-[#D4D4D4]">{row.sports}</td>
                <td className="py-3 px-4 text-[#D4D4D4]">{row.firstGame}</td>
                <td className="py-3 px-4 font-semibold text-white">{row.orderDeadline}</td>
                <td className="py-3 px-4 font-bold text-white">{row.deliveryDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
