// This is the quote after the hero of the safety heroes course
function BeginningQuote() {
  return (
    <section className="overflow-hidden bg-[#F2F3F5]">
      <div className="w-full px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
        <figure className="relative mx-auto max-w-8xl text-center">

          <blockquote className="relative text-2xl font-semibold leading-snug tracking-tight 
          text-[#09234A] text-balance sm:text-3xl lg:text-4xl">
            "What we do at UVSI protects kids physically and mentally, creating
            stronger, more resilient people, and I want to be part of that. No
            amount of time could be worth more."
          </blockquote>

          <figcaption className="relative mt-8 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#09234A] text-sm font-bold text-white"
            >
              AA
            </span>
            <span className="font-bold text-[#09234A]">Avery Anderson-Uys</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default BeginningQuote;