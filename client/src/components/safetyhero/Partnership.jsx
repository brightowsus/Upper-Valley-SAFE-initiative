

// Talks about the partners, but also has a quote of the right of the paragraph.
function Partnership() {
  return (
    <section className="bg-white">
      <div className="w-full px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              Built With The People Who Work to Keep Kids Safe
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

          {/* Quote */}
          <figure className="rounded-2xl border-l-8 border-[#EE4024] bg-[#F2F3F5] p-8 sm:p-10">
            <blockquote className="text-xl font-medium italic leading-relaxed text-gray-900 sm:text-2xl">
              “By coming together as educated, connected communities, we can
              equip children with the knowledge and practical tools they need to
              protect themselves, make safe choices, and navigate an
              increasingly complex digital world, and build healthy human
              relationships.”
            </blockquote>
            <figcaption className="mt-6 font-bold text-[#09234A]">
              ~ Kristin Coleman
            </figcaption>
          </figure>
        </div>
        <p className="mt-12 border-l-4 border-[#EE4024] pl-6 text-2xl font-extrabold tracking-tight text-[#09234A] sm:text-3xl">
          The Goal Is Always Prevention.
        </p>
      </div>
    </section>
  );
}

export default Partnership;