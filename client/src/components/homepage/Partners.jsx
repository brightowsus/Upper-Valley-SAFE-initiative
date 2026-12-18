// To add partners, add them to the partners array below. and don't forget to import the image
// Example: { name: "School District", image: "/images/school-district-logo.png" }

import icacimg from "../../assets/images/ICAC.webp";
import rexburgpdimg from "../../assets/images/rexburg-police.webp";
import madisonsherriffimg from "../../assets/images/madison-sheriff.webp";

// All the partners with UVSI
const partners = [
  {
    name: "ICAC Task Force",
    image: icacimg,
  },
  {
    name: "Rexburg Police Department",
    image: rexburgpdimg,
  },
  {
    name: "Madison County Sheriff's Office",
    image: madisonsherriffimg,
  },
];

function Partners() {
  return (
    <section className="border-y border-gray-200 bg-white">
      <div className="w-full px-6 py-12 text-center sm:px-10 lg:px-16">

        <h2 className="text-xl font-bold text-gray-900">
          Working Alongside Schools, Law Enforcement, and Community Partners
        </h2>

        <ul className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => (
            <li
              key={partner.name}
              className="flex flex-col items-center justify-between rounded-lg border 
              border-gray-200 bg-white p-5 shadow-sm"
            >

              <h3 className="text-sm font-semibold text-gray-700">
                {partner.name}
              </h3>

              <img
                src={partner.image}
                alt={`${partner.name} logo`}
                className="mt-4 h-24 w-full object-contain"
              />
            </li>
          ))}
        </ul>

        <a
          href="/contact"
          className="mt-6 inline-block text-lg font-bold text-[#09234A] underline underline-offset-4 transition hover:text-[#EE4024]"
        >
          Become a community partner
        </a>

      </div>
    </section>
  );
}

export default Partners;