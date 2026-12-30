// The last section of the page that tells them to bring it to their school

function SafetyHeroesCTA() {
  return (
    <section className="bg-[#F2F3F5]">
      <div className="w-full px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div
          className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#09234A] px-8 py-12 text-white sm:px-12 
        lg:flex-row lg:items-center"
        >
          <div className="max-w-3xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Bring Safety Heroes to Your School
            </h2>

            <p className="mt-3 text-lg leading-8 text-white/85">
              We are excited to bring Safety Heroes to your school and look
              forward to partnering with you to help our children feel safe,
              informed, confident, and prepared.
            </p>
          </div>

          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
            <a
              href="/contact"
              className="rounded-lg bg-[#EE4024] px-6 py-3.5 text-center font-semibold text-white transition hover:bg-[#d9361d] 
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Request Safety Heroes
            </a>
            <a
              href="/contact"
              className="rounded-lg border-2 border-white px-6 py-3.5 text-center font-semibold text-white transition hover:bg-white 
              hover:text-[#09234A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Ask a question
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SafetyHeroesCTA;
