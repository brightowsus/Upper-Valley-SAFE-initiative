import { getUpcomingEvents, toDate } from "../eventsworkshops/data/EventPageData";

// How many events to show on the homepage
const MAX_EVENTS = 3;

function UpcomingEvents() {
    // Soonest first. Events drop off on their own once their date passes.
    const events = getUpcomingEvents().slice(0, MAX_EVENTS);

    return (
        <section className="bg-[#F2F3F5]">
            <div className="w-full px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
                <div className="flex items-end justify-between gap-6">
                    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Upcoming Parenting Workshops and Events
                    </h2>

                    <a href="/events" className="shrink-0 text-sm font-bold text-[#09234A] underline
                    underline-offset-4 transition hover:text-[#EE4024]">
                        See All Events
                    </a>
                </div>

                {events.length === 0 ? (
                    <p className="mt-10 rounded-xl border-2 border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
                        No upcoming events right now. Check back soon.
                    </p>
                ) : (
                    <ul className="mt-10 space-y-4">
                        {events.map((event) => {
                            const d = toDate(event.date);
                            const month = d.toLocaleString("en-US", { month: "short" });
                            const day = d.getDate();

                            return (
                                <li key={event.slug} className="flex flex-col gap-5 rounded-xl border-2 border-gray-200
                                bg-white p-5 transition hover:border-[#09234A] sm:flex-row sm:items-center sm:gap-6">

                                    {/* Date Box */}
                                    <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg
                                    border-2 border-[#09234A] text-[#09234A]" aria-hidden="true">
                                        <span className="text-xs font-bold uppercase tracking-wide">
                                            {month}
                                        </span>
                                        <span className="text-3xl font-extrabold leading-none">
                                            {day}
                                        </span>
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1">
                                        <p className="text-xs font-semibold text-gray-500">
                                            {event.label} · {event.city} · {event.audience}
                                        </p>
                                        <h3 className="mt-1 text-xl font-bold text-gray-900">
                                            <span className="sr-only">
                                                {month} {day}:{" "}
                                            </span>
                                            {event.title}
                                        </h3>
                                        <p className="mt-1 text-[15px] leading-6 text-gray-600">
                                            {event.details}
                                        </p>
                                    </div>

                                    <a href={event.cta.href} className="shrink-0 rounded-lg bg-[#09234A] px-6 py-3 text-center
                                    font-semibold text-white shadow-sm transition hover:bg-[#0d3169] focus-visible:outline
                                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09234A]">
                                        {event.cta.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </section>
    );
}

export default UpcomingEvents;