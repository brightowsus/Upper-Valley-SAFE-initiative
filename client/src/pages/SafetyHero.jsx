import { Helmet } from "react-helmet-async";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SafetyHeroesHero from "../components/safetyhero/SafetyHeroesHero";
import Partnership from "../components/safetyhero/Partnership";
import WhatStudentsLearn from "../components/safetyhero/WhatStudentsLearn";
import BeginningQuote from "../components/safetyhero/BeginningQuote";
import SafetyHeroesCTA from "../components/safetyhero/SafetyHeroesCTA";
import BottomQuote from "../components/safetyhero/BottomQuote";


function SafetyHeroes() {
  return (
    <>
      <Helmet>
        <title>
          Safety Heroes: Child Safety Program for Ages 7–11 | Upper Valley SAFE
          Initiative
        </title>
        <meta
          name="description"
          content="Safety Heroes is a child safety program for ages 7–11 from the Upper
          Valley SAFE Initiative. Age-appropriate lessons help prevent exploitation and
          promote children's safety and well-being."
        />
        <meta
          property="og:title"
          content="Safety Heroes Course | Upper Valley SAFE Initiative"
        />

        <meta
          property="og:description"
          content="This is a course where children 7-11 learn to use technology safely. It 
          helps prevents exploitation and helps their wellbeing."
        />
      </Helmet>
      <Navbar />

      <main className="pt-20">
        <SafetyHeroesHero />
        <BeginningQuote />
        <Partnership />
        <WhatStudentsLearn />
        <BottomQuote />
        <SafetyHeroesCTA />
      </main>

      <Footer />
    </>
  );
}

export default SafetyHeroes;
