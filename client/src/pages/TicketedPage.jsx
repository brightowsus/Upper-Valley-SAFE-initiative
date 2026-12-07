import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { Helmet } from "react-helmet-async";
import NotFound from "./NotFound.jsx";
import { useParams } from "react-router-dom";
import {
  getEventBySlug,
  formatDateLong,
  toDate,
} from "../components/Eventsworshops/data/EventPageData";
import Ticket from "../components/Eventsworshops/Ticket.jsx";

// Google Apps Script web app for ticketed events (Tickets.gs), set in client/.env
const TICKETED_URL = import.meta.env.VITE_TICKETED_URL;

function TicketedPage() {
  const { slug } = useParams();
  const event = getEventBySlug(slug);

  return (
    <div className="flex min-h-screen flex-col">
      <Helmet>
        <title>{event ? `Ticketed Event for ${event.title}` : "Event not found"}</title>
        {event && <meta name="description" content={`Ticketed event for ${event.title}.`} />}
      </Helmet>

      <Navbar />

      <main className="flex-1">
        {event ? <TicketedForm event={event} /> : <NotFound />}
      </main>

      <Footer />
    </div>
  );
}

const labelClass = "block text-sm font-semibold text-gray-900";
const inputClass =
  "mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition focus:border-[#09234A] focus:outline-none focus:ring-2 focus:ring-[#09234A]/20";

// Turns the PDF the script sends back (base64 text) into a file download
function downloadPdf(base64, filename) {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function TicketedForm({ event }) {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [firstName, setFirstName] = useState("");
  const [result, setResult] = useState(null); // { tickets, emailed, pdf, email }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Hidden field that only bots fill in
    if (data.get("website")) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(TICKETED_URL, {
        method: "POST",
        body: new URLSearchParams({
          eventTitle: event.title,
          eventDate: event.date,
          eventDateLong: toDate(event.date).toLocaleString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          }),
          eventTime: event.timeFull,
          eventVenue: `${event.venue}, ${event.city}`,
          eventTagline: event.audience || "",
          firstName: data.get("firstName"),
          lastName: data.get("lastName"),
          email: data.get("email"),
          phone: data.get("phone") || "",
          groupSize: data.get("groupSize"),
        }),
      });
      const reply = await res.json();
      if (!reply.ok) throw new Error(reply.error);

      setFirstName(String(data.get("firstName")).trim());
      setResult({
        tickets: reply.tickets || [],
        emailed: Boolean(reply.emailed),
        pdf: reply.pdf || null,
        email: String(data.get("email")).trim(),
      });
      form.reset();
      setStatus("success");
    } catch (err) {
      console.error("Ticket request failed:", err);
      setStatus("error");
    }
  }

  const ticketCount = result?.tickets.length ?? 0;

  return (
    <section className="bg-[#F2F3F6]">
      <div className="w-full px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-2xl">
          {/* Breadcrumb*/}
          <nav aria-label="Breadcrumb" className="text-xs text-gray-500">
            <a href="/" className="text-[#09234A] underline underline-offset-2 hover:text-[#EE4024]">
              Home
            </a>{" "}
            /{" "}
            <a
              href="/events"
              className="text-[#09234A] underline underline-offset-2 hover:text-[#EE4024]"
            >
              Events &amp; workshops
            </a>{" "}
            /{" "}
            <a
              href={`/events/${event.slug}`}
              className="text-[#09234A] underline underline-offset-2 hover:text-[#EE4024]"
            >
              {event.shortTitle}
            </a>{" "}
            / <span aria-current="page">Tickets</span>
          </nav>

          {/* Heading and what they're buying tickets for */}
          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
            Ticketed Event for {event.title}
          </h1>
          <p className="mt-3 text-gray-600">
            {formatDateLong(event.date)} · {event.timeFull}
            <br />
            {event.venue}, {event.fullAddress}
          </p>

          {status === "success" ? (
            <div role="status" className="mt-8 space-y-6">
              <div className="rounded-2xl border-2 border-gray-200 bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-extrabold text-gray-900">
                  Thanks{firstName ? `, ${firstName}` : ""}
                </h2>

                {result ? (
                  <p className="mt-3 text-gray-600">
                    {result.emailed ? (
                      <>
                        We emailed your {ticketCount === 1 ? "ticket" : "tickets"} to{" "}
                        <strong className="text-gray-900">{result.email}</strong>. If it
                        doesn’t show up, check your spam folder. You can also download{" "}
                        {ticketCount === 1 ? "it" : "them"} here.
                      </>
                    ) : (
                      <>
                        We couldn’t email your {ticketCount === 1 ? "ticket" : "tickets"}, so
                        download {ticketCount === 1 ? "it" : "them"} here and keep{" "}
                        {ticketCount === 1 ? "it" : "them"} safe.
                      </>
                    )}
                  </p>
                ) : (
                  <p className="mt-3 text-gray-600">We’ve got your entry for {event.title}.</p>
                )}

                <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                  {result?.pdf && (
                    <button
                      type="button"
                      onClick={() =>
                        downloadPdf(
                          result.pdf,
                          `ticket-${event.slug}.pdf`
                        )
                      }
                      className="rounded-lg bg-[#09234A] px-6 py-3 font-semibold text-white transition hover:bg-[#0d3169]"
                    >
                      Download {ticketCount === 1 ? "ticket" : "tickets"} (PDF)
                    </button>
                  )}
                  <a
                    href="/events"
                    className="rounded-lg border-2 border-[#09234A] px-6 py-3 text-center font-semibold text-[#09234A] transition hover:bg-[#09234A]/5"
                  >
                    Back to events
                  </a>
                </div>
              </div>

              {result?.tickets.map((ticket) => (
                <Ticket
                  key={ticket.code}
                  event={event}
                  ticket={ticket}
                  notchClass="bg-[#F2F3F6]"
                />
              ))}
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5 rounded-2xl border-2 border-gray-200 bg-white p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  First name
                  <input
                    type="text"
                    name="firstName"
                    autoComplete="given-name"
                    required
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  Last name
                  <input
                    type="text"
                    name="lastName"
                    autoComplete="family-name"
                    required
                    className={inputClass}
                  />
                </label>
              </div>

              <label className={labelClass}>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Phone
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Number of tickets
                <input
                  type="number"
                  name="groupSize"
                  min="1"
                  max="10"
                  defaultValue="1"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  className={inputClass}
                />
              </label>

              {/* Honeypot: off-screen, skipped by keyboards and screen readers */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label>
                  Leave this empty
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  Couldn’t create your ticket. Try again, or email us at{" "}
                  <a
                    href="mailto:uppervalleysafe@gmail.com"
                    className="font-semibold underline"
                  >
                    uppervalleysafe@gmail.com
                  </a>
                  .
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full cursor-pointer rounded-lg bg-[#09234A] px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-[#0d3169] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09234A] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
              >
                {status === "sending" ? "Creating your ticket…" : "Get my ticket"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default TicketedPage;