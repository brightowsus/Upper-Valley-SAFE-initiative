import { Link } from "react-router-dom";
import { FaCamera, FaVideo } from "react-icons/fa";
import { pastEvents } from "./data/PastEventData";

// Which icon each card gets, based on its `type` in PastEventData.js
const icons = { recap: FaCamera, video: FaVideo };


// THIS USES PastEventData!!!! NOT EventPageData.
// Grabs past events in the PageEventData.js and shows it at the bottom of the page 
// using title, photo, and description. Then when they select the past event card
// it will take them to the individual page, all of the individual pages are videos.
function PastEvents() {
  return (
    <section className="bg-white">
      <div className="w-full px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Past Events
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pastEvents.map(({ slug, title, meta, text, type, image, imageAlt }) => {
            const Icon = icons[type] ?? FaCamera;

            return (
              <Link
                key={slug}
                to={`/past-events/${slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border-2 border-gray-200 bg-white transition hover:-translate-y-1 hover:border-[#09234A] hover:shadow-lg"
              >
                {/* Photo from PastEventData.js, or the icon when there isn't one */}
                {image ? (
                  <div className="relative h-90 w-full overflow-hidden bg-gray-100">
                    {/* Blurred copy fills any empty space at the sides */}
                    <img
                      src={image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl"
                    />
                    {/* The real photo, shown in full */}
                    <img
                      src={image}
                      alt={imageAlt ?? ""}
                      className="relative h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-56 w-full items-center justify-center bg-gradient-to-br from-[#09234A]/[0.03]">
                    <Icon
                      className="text-5xl text-[#09234A] transition-colors duration-200 group-hover:text-[#EE4024]"
                      aria-hidden="true"
                    />
                  </div>
                )}

                <div className="p-6">
                  <p className="text-xs font-semibold text-gray-500">{meta}</p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-gray-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-6 text-gray-600">
                    {text}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PastEvents;
