
const givingOptions = [
  {
    title: "Volunteer your time",
    description:
      "We're volunteer-led. Time and expertise are gifts too.",
    link: "See ways to serve",
    href: "/volunteer",
  },
  {
    title: "Employer matching",
    description:
      "Many employers match employee gifts. Ask your HR team.",
  },
  {
    title: "Sponsor a workshop",
    description:
      "[Confirm whether workshop sponsorships are offered.]",
  },
  {
    title: "In-kind gifts",
    description:
      "[Confirm needs, such as printing or venue space.]",
  },
  {
    title: "Come to a fundraiser",
    description:
      "Our first “Meemaw” Movie and Craft Night is Tuesday, October 20 at FatCats Rexburg. Tickets are $20.",
    link: "See event details",
    href: "#fundraiser",
  },
  {
    title: "Mail a check",
    description:
      "Upper Valley SAFE Initiative, [mailing address], Rexburg, ID 83440",
  },
];

const OtherWaysToGive = () => {
  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-[1086px]">
        {/* Section Heading */}
        <h2 className="mb-10 text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
          Other ways to give
        </h2>

        {/* Giving Options */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {givingOptions.map((option, index) => (
            <div
              key={index}
              className="flex min-h-[173px] flex-col rounded-xl border border-[#d9dddd] bg-white p-6 transition-all duration-300 hover:border-[#17345f] hover:shadow-md"
            >
              <h3 className="mb-2 text-xl font-bold text-[#171717]">
                {option.title}
              </h3>

              <p className="text-[15px] leading-[1.65] text-[#454545]">
                {option.description}
              </p>

              {option.link && (
                <a
                  href={option.href}
                  className="mt-3 inline-block w-fit text-[15px] font-semibold text-[#171717] underline underline-offset-4 transition-colors hover:text-[#41679c]"
                >
                  {option.link}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherWaysToGive;
