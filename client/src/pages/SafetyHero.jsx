import { Helmet } from "react-helmet-async";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SafetyHeroesHero from "../components/safetyhero/SafetyHeroesHero";
import Partnership from "../components/safetyhero/Partnership";
import WhatStudentsLearn from "../components/safetyhero/WhatStudentsLearn";
import PrepareNotFrighten from "../components/safetyhero/PrepareNotFrighten";
//import Parents from "../components/safetyhero/Parents";
import SafetyHeroesCTA from "../components/safetyhero/SafetyHeroesCTA";

<Helmet>
  <title>Safety Heroes: Child Safety Program for Ages 7–11 | Upper Valley SAFE Initiative</title>
  <meta
    name="description"
    content="Safety Heroes is a child safety program for ages 7–11 from the Upper Valley SAFE Initiative. Age-appropriate lessons help prevent exploitation and promote children's safety and well-being."
  />
</Helmet>



function SafetyHeroes() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        <SafetyHeroesHero />
        <Partnership />
        <WhatStudentsLearn />
        <PrepareNotFrighten />
        {/* <Parents /> */}
        <SafetyHeroesCTA />
      </main>

      <Footer />
    </>
  );
}

export default SafetyHeroes;