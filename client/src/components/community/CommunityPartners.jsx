import madisonLogo from "../../assets/images/partners/madisonLogo.webp";
import icacLogo from "../../assets/images/partners/icac-task-force.webp";
import sheriffLogo from "../../assets/images/partners/sheriff-county.webp";

const partners = [
  {
    name: "Madison School District",
    logo: madisonLogo,
  },
  {
    name: "ICAC Task Force",
    logo: icacLogo,
  },
  {
    name: "Law enforcement partner",
    logo: sheriffLogo,
  },
  {
    name: "Law enforcement partner",
    logo: null,
  },
  {
    name: "Healthcare partner",
    logo: null,
  },
  {
    name: "Mental health partner",
    logo: null,
  },
  {
    name: "Faith community partner",
    logo: null,
  },
  {
    name: "Business sponsor",
    logo: null,
  },
];

const CommunityPartners = () => {
  return (
    <section className="w-full bg-white px-5 py-16 text-gray-900 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1074px]">

        {/* Heading and introduction */}
        <div className="mb-6 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[540px]">
            <h2 className="mb-3 text-2xl font-bold leading-tight text-[#111827] sm:text-[26px]">
              Community partners
            </h2>

            <p className="text-[14px] leading-[1.65] text-[#203d63]">
              We partner with schools, law enforcement, therapists and
              practitioners, case managers, healthcare and mental health
              professionals, faith communities and local community leaders,
              all dedicated to child and family well-being. We don't replace
              existing services. We support and strengthen them by filling
              gaps and reinforcing shared goals across our community.
            </p>
          </div>

          <a
            href="mailto:info@uppervalleysafe.org?subject=Community%20Partnership"
            className="inline-flex shrink-0 items-center justify-center rounded-[4px] border border-[#111827] px-5 py-2.5 text-[12px] font-semibold text-[#111827] transition hover:bg-[#17345f] hover:text-white"
          >
            Become a partner
          </a>
        </div>

        {/* Partner Logo Images */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex h-[120px] items-center justify-center overflow-hidden rounded-md border border-[#e0e4e8] bg-white p-5 transition duration-300 hover:border-[#17345f] hover:shadow-sm"
            >
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-center text-xs font-medium text-gray-400">
                    {partner.name}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CommunityPartners;
