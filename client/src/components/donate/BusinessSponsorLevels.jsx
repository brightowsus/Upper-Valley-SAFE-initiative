
const sponsorLevels = [
  {
    level: "[Level name]",
    amount: "$[amount]",
    recognition: "[Recognition]",
  },
  {
    level: "[Level name]",
    amount: "$[amount]",
    recognition: "[Recognition]",
  },
  {
    level: "[Level name]",
    amount: "$[amount]",
    recognition: "[Recognition]",
  },
];

const BusinessSponsorLevels = () => {
  return (
    <section className="w-full bg-[#f3f4f6] px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-[1086px]">

        {/* Section Heading */}
        <h2 className="mb-9 text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
          Business sponsor levels [Proposed]
        </h2>

        {/* Sponsor Table */}
        <div className="overflow-hidden rounded-xl border border-[#d5d8dc] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#dfe2e5]">
                  <th className="px-4 py-4 text-sm font-semibold text-[#555d65]">
                    Level
                  </th>
                  <th className="px-4 py-4 text-sm font-semibold text-[#555d65]">
                    Annual gift
                  </th>
                  <th className="px-4 py-4 text-sm font-semibold text-[#555d65]">
                    Recognition
                  </th>
                </tr>
              </thead>

              <tbody>
                {sponsorLevels.map((sponsor, index) => (
                  <tr
                    key={index}
                    className="border-b border-[#dfe2e5] last:border-b-0 transition-colors hover:bg-gray-50"
                  >
                    <td className="px-4 py-[17px] text-[15px] font-semibold text-[#171717]">
                      {sponsor.level}
                    </td>

                    <td className="px-4 py-[17px] text-[15px] text-[#333]">
                      {sponsor.amount}
                    </td>

                    <td className="px-4 py-[17px] text-[15px] text-[#333]">
                      {sponsor.recognition}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sponsorship CTA */}
        <div className="mt-7">
          <a
            href="mailto:info@uppervalleysafe.org?subject=Business%20Sponsorship%20Inquiry"
            className="inline-flex items-center justify-center rounded-md bg-[#17345f] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#41679c] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#41679c] focus:ring-offset-2"
          >
            Talk to us about sponsoring
          </a>
        </div>

      </div>
    </section>
  );
};

export default BusinessSponsorLevels;
