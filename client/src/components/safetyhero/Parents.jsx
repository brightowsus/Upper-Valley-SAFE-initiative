import { FaClipboardList, FaEye, FaCheckCircle } from "react-icons/fa";
import { getUpcomingEvents, toDate } from "../Eventsworshops/data/EventPageData";

const transparency = [
  {
    title: "Review every lesson plan",
    text: "All lesson plans are available for parents to review.",
    Icon: FaClipboardList,
  },
  {
    title: "Observe where appropriate",
    text: "Where appropriate, parents may also observe the program being taught.",
    Icon: FaEye,
  },
];

const youGet = [
  "Learn about Safety Heroes directly",
  "Meet the Upper Valley SAFE Initiative facilitators who work with the students",
  "Get practical tips and resources for safer habits, technology practices, and environments at home",
  "Have all of your questions answered",
];

function ForParents() {
  // The next Parent Information Night from your events data, if there is one
  const nextNight = getUpcomingEvents().find((e) => e.category === "parent-night");
  const d = nextNight ? toDate(nextNight.date) : null;

  return (
    <section id="parents" className="scroll-mt-24 bg-white">
      <div className="w-full px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        {/* Transparency */}
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Parents are always informed
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">
          We value transparency and want parents to feel informed and
          comfortable with what their children are learning.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {transparency.map(({ title, text, Icon }) => (
            <div key={title} className="flex gap-4 rounded-xl border-2 border-gray-200 bg-white p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#09234A]/10 text-xl text-[#09234A]">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                <p className="mt-1.5 leading-7 text-gray-600">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <a
          href="#register"
          className="mt-6 inline-block rounded-lg border-2 border-[#09234A] px-6 py-3 font-semibold text-[#09234A] transition hover:bg-[#09234A]/5"
        >
          Request the lesson plans
        </a>

        {/* Parent Information Nights */}
        <div className="mt-16 grid gap-12 rounded-2xl bg-[#F2F3F5] p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Parent Information Nights
            </h3>
            <p className="mt-4 leading-8 text-gray-700">
              We also host Parent Information Nights, where parents can learn
              more about Safety Heroes, ask questions, and meet the Upper Valley
              SAFE Initiative facilitators who work with the students. In
              addition to learning about the program, parents will receive
              practical tips and resources to reinforce the tools their children
              learned and help them create safer habits, technology practices,
              and environments at home.
            </p>

            <ul className="mt-6 space-y-3">
              {youGet.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-800">
                  <FaCheckCircle className="mt-1 shrink-0 text-[#EE4024]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 border-l-4 border-[#EE4024] pl-4 font-semibold leading-7 text-gray-900">
              We strongly encourage parents to attend to learn about the program
              directly, gain helpful tools for their family, and have all of
              their questions answered.
            </p>
          </div>

          {/* Next night */}
          <div className="self-start rounded-xl border-2 border-gray-200 bg-white p-6">
            <p className="text-sm font-semibold text-gray-600">Next Parent Information Night</p>

            {nextNight ? (
              <div className="mt-4 flex gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg border-2 border-[#09234A] text-[#09234A]"
                >
                  <span className="text-xs font-bold uppercase">
                    {d.toLocaleString("en-US", { month: "short" })}
                  </span>
                  <span className="text-2xl font-extrabold leading-none">{d.getDate()}</span>
                </div>
                <div>
                  <h4 className="font-bold leading-snug text-gray-900">{nextNight.title}</h4>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    {nextNight.timeFull}
                    <br />
                    {nextNight.venue}, {nextNight.city}
                  </p>
                  <a
                    href={nextNight.cta.href}
                    className="mt-3 inline-block rounded-lg bg-[#09234A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d3169]"
                  >
                    {nextNight.cta.label}
                  </a>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-3 leading-7 text-gray-700">
                  Parent Information Nights are scheduled with each school. Ask
                  us when yours is.
                </p>
                <a
                  href="/events"
                  className="mt-4 inline-block font-bold text-[#09234A] underline underline-offset-4 hover:text-[#EE4024]"
                >
                  See all events
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ForParents;