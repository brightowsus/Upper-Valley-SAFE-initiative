import { FaUserShield } from "react-icons/fa";

// To use a photo: import it and set it here, e.g.
// import heroPhoto from "../../assets/images/safety-heroes-lesson.webp";
// const HERO_IMAGE = heroPhoto;
const HERO_IMAGE = null;

function SafetyHeroesHero() {
  return (
    <section className="bg-[#09234A] text-white">
      <div className="w-full px-6 pb-16 pt-6 sm:px-10 lg:px-16 lg:pb-24">
        <nav aria-label="Breadcrumb" className="text-xs text-white/70">
          <a href="/" className="text-white underline underline-offset-2 hover:text-[#EE4024]">
            Home
          </a>{" "}
          / <span aria-current="page">Safety Heroes</span>
        </nav>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white">
              Child safety program · Ages 7–11
            </p>

            <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Safety Heroes
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl sm:leading-9">
              Safety Heroes is an innovative child safety program developed by
              the Upper Valley SAFE Initiative. The Safety Heroes Program teaches
              valuable, age-appropriate skills designed to help prevent
              exploitation and promote children’s safety and well-being.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#register"
                className="rounded-lg bg-[#EE4024] px-6 py-3.5 text-center font-semibold text-white shadow-sm transition hover:bg-[#d9361d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Bring Safety Heroes to your school
              </a>
              <a
                href="#parents"
                className="rounded-lg border-2 border-white px-6 py-3.5 text-center font-semibold text-white transition hover:bg-white hover:text-[#09234A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Information for parents
              </a>
            </div>
          </div>

          {HERO_IMAGE ? (
            <div className="rounded-[2rem] bg-white/10 p-3 sm:p-4">
              <img
                src={HERO_IMAGE}
                alt="Students taking part in a Safety Heroes lesson"
                className="aspect-[5/4] w-full rounded-3xl object-cover object-top"
              />
            </div>
          ) : (
            <div
              role="img"
              aria-label="Safety Heroes"
              className="flex aspect-[5/4] w-full flex-col items-center justify-center gap-4 rounded-[2rem] bg-white/10 ring-1 ring-white/20 lg:max-h-[480px]"
            >
              <FaUserShield className="text-8xl text-[#E2A33B]" aria-hidden="true" />
              <span className="text-lg font-bold tracking-wide">Safety Heroes</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default SafetyHeroesHero;