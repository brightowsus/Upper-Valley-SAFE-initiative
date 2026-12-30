import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NotFound from "./NotFound.jsx";
import {
  pastEvents,
  getPastEventBySlug,
  getYouTubeId,
} from "../components/eventsworkshops/data/PastEventData";

// Route: /past-events/:slug
function PastEventPage() {
  const { slug } = useParams();
  const item = getPastEventBySlug(slug);

  return (
    <div className="flex min-h-screen flex-col">
      <Helmet>
        <title>
          {item
            ? `${item.title} | Upper Valley SAFE Initiative`
            : "Event not found | Upper Valley SAFE Initiative"}
        </title>
        {item && <meta name="description" content={item.text} />}
      </Helmet>

      <Navbar />

      <main className="flex-1">
        {item ? <PastEventContent item={item} /> : <NotFound />}
      </main>

      <Footer />
    </div>
  );
}

function PastEventContent({ item }) {
  const videoId = getYouTubeId(item.video);
  const paragraphs = item.description ?? [item.text];
  const others = pastEvents.filter((e) => e.slug !== item.slug);

  return (
    <>
      <section className="bg-white">
        <div className="w-full px-6 pb-16 pt-6 sm:px-10 lg:px-16 lg:pb-20">
          <div className="mx-auto max-w-4xl">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="text-xs text-gray-500">
              <a
                href="/events"
                className="text-[#09234A] underline underline-offset-2 hover:text-[#EE4024]"
              >
                Events &amp; workshops
              </a>{" "}
              / <span aria-current="page">Past events</span>
            </nav>

            <p className="mt-8 text-sm font-semibold text-gray-600">{item.meta}</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              {item.title}
            </h1>

            {/* YouTube video (only shows when a link has been added) */}
            {videoId && (
              <div className="mt-8 overflow-hidden rounded-2xl bg-black shadow-lg">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                  title={item.title}
                  className="aspect-video w-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            )}

            <div className="mt-8 space-y-4 text-lg leading-8 text-gray-600">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <Link
              to="/events"
              className="mt-10 inline-block rounded-lg border-2 border-[#09234A] px-6 py-3 font-semibold text-[#09234A] transition hover:bg-[#09234A]/5"
            >
              Back to events
            </Link>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-[#F2F3F5]">
          <div className="w-full px-6 py-14 sm:px-10 lg:px-16">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
                More past events
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {others.map((e) => (
                  <Link
                    key={e.slug}
                    to={`/past-events/${e.slug}`}
                    className="rounded-xl border-2 border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-[#09234A] hover:shadow-lg"
                  >
                    <p className="text-xs font-semibold text-gray-500">{e.meta}</p>
                    <h3 className="mt-1 font-bold leading-snug text-gray-900">
                      {e.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default PastEventPage;
