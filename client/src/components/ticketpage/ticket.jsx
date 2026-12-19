import { toDate } from "../eventsworkshops/data/EventPageData.js";


// The bars are for decoration not real barcodes
// Same is used in the google excel sheet code
function barcodeWidths(code, count = 62) {
    let h = 0;
    for (let i = 0; i < code.length; i++) {
        h = (Math.imul(h, 31) + code.charCodeAt(i)) >>> 0;
    }
    const widths = [];
    for (let i = 0; i < count; i++) {
        h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
        widths.push(1 + ((h >>> 24) % 4));
    }
    return widths;
}

// One ticket
function Ticket({ event, ticket, type = "General admission", notchClass = "bg-white" }) {
    const date = toDate(event.date).toLocaleString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    const widths = barcodeWidths(ticket.code);

    const fields = [
        {
            label: "Date", value: date
        },
        {
            label: "Time", value: event.timeFull
        },
        {
            label: "Venue", value: `${event.venue}, ${event.city}`
        },
    ];

    return (
        <article aria-label={`Ticket ${ticket.no} for ${event.title}`} className="relative flex
        flex-col overflow-hidden rounded-2xl bg-[#14284B] sm:flex-row">
            {/* This is the main part*/}
            <div className="flex flex-1 flex-col justify-between gap-8 p-6 text-[#F4EFE3] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
                            <circle cx="20" cy="20" r="19" stroke="#E2A33B" strokeWidth="2">

                            </circle>
                            <path d="M6 29 L16 14 L22 22 L26 17 L34 29 Z" fill="#E2A33B">

                            </path>
                        </svg>

                        <p className="text-xs font-bold leading-snug tracking-[0.16em]">
                            UPPER VALLEY SAFE

                            <br />
                            INITIATIVE
                        </p>

                    </div>
                    <p className="shrink-0 text-xs font-semibold tacking-[0.2em] text-[#E2A33B]">
                        ADMIT ONE
                    </p>

                </div>

                <div>
                    <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                        {event.title}

                    </h3>
                    {event.audience && (
                        <p className="mt-2 text-[15px] text-[#F4EFE3]/80">
                            {event.audience}
                        </p>
                    )}
                </div>

                <dl className="grid gap-4 sm:grid-cols-3">
                    {fields.map(({ label, value }) => (
                        <div key={label}>
                            <dt className="text-[11px] tracking-[0.18em] text-[#F4EFE3]/70">
                                {label.toUpperCase()}
                            </dt>
                            <dd className="mt-1 text-base font-semibold">
                                {value}
                            </dd>

                        </div>
                    ))}

                </dl>

            </div>

            {/* The Tear-off area for looks */}
            <div className="relative flex flex-col justify-between gap-6 border-t-2 border-dashed border-[#14284B]/40 bg-[#F4EFE3]
            p-6 text-[#14284B] sm:w-56 sm:border-1-2 sm:border-t-0">

                {/* puched out corners*/}
                <span className={`absolute -left-3.5 -top-3.5 h-7 w-7 rounded-full sm:hidden ${notchClass}`} aria-hidden="true" />
                <span className={`absolute -right-3.5 -top-3.5 h-7 w-7 rounded-full sm:hidden ${notchClass}`} aria-hidden="true" />
                <span className={`absolute -left-3.5 -top-3.5 hidden h-7 w-7 rounded-full sm:block ${notchClass}`} aria-hidden="true" />
                <span className={`absolute -bottom-3.5 -left-3.5 hidden h-7 w-7 rounded-full sm:block ${notchClass}`} aria-hidden="true" />

                <div>
                    <p className="text-[11px] tracking-[0.18em] text-[#4A5A78]">
                        TICKET NO.
                    </p>
                    <p className="mt-1 text-3xl font-bold">
                        {ticket.no}
                    </p>
                </div>

                <div>
                    <p className="text-[11px] tracking-[0.18em] text-[#4A5A78]">
                        TYPE
                    </p>
                    <p className="mt-1 font-semibold">
                        {type}
                    </p>
                </div>

                <div>
                    <div className="flex h-14 items-stretch justify-center" aria-hidden="true">
                        {widths.map((w, i) => (
                            <span key={i} style={{
                                width: `${w}px`, backgroundColor: i % 2 === 0 ? "#14284B" : "transparent",
                            }} />
                        ))}
                    </div>

                    <p className="mt-1.5 text-center text-[11px] tracking-[0.14em] text-[#4A5A78]">
                        {ticket.code}
                    </p>

                </div>

            </div>
        </article>
    );
}


export default Ticket;