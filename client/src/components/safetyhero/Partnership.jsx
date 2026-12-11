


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
          <ul className="space-y-4">
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              "What we do at UVSI protects kids physically and mentally, creating stronger, more resilient people, and I want to be part of that. No amount of time could be worth more."
            </h2>
          </ul>
        </div>

        <p className="mt-12 border-l-4 border-[#EE4024] pl-6 text-2xl font-extrabold tracking-tight text-[#09234A] sm:text-3xl">
          The Goal Is Always Prevention.
        </p>
      </div>
    </section>
  );
}

export default Partnership;