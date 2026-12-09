import { FaBalanceScale, FaShieldAlt, FaUsers } from "react-icons/fa";

const partners = [
  { title: "Law enforcement", Icon: FaBalanceScale },
  { title: "Internet Crimes Against Children (ICAC) Task Force", Icon: FaShieldAlt },
  { title: "Professionals from multiple disciplines", Icon: FaUsers },
];

function Partnership() {
  return (
    <section className="bg-white">
      <div className="w-full px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              Built with the people who work to keep kids safe
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
              The Upper Valley SAFE Initiative works in partnership with law
              enforcement, the Internet Crimes Against Children Task Force
              (ICAC), and professionals from multiple disciplines to assess
              current safety risks. This up-to-date information helps inform the
              program’s lessons and ensures that the skills being taught are
              relevant to the world our children are navigating today.
            </p>
          </div>

          <ul className="space-y-4">
            {partners.map(({ title, Icon }) => (
              <li
                key={title}
                className="flex items-center gap-4 rounded-xl border-2 border-gray-200 bg-white p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#09234A]/10 text-xl text-[#09234A]">
                  <Icon aria-hidden="true" />
                </span>
                <span className="font-bold leading-snug text-gray-900">{title}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-12 border-l-4 border-[#EE4024] pl-6 text-2xl font-extrabold tracking-tight text-[#09234A] sm:text-3xl">
          The goal is always prevention.
        </p>
      </div>
    </section>
  );
}

export default Partnership;