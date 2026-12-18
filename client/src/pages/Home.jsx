import Navbar from "../components/Navbar";
import Hero from "../components/homepage/Hero";
import Footer from "../components/Footer";
import WhatWeTeach from "../components/homepage/WhatWeTeach";
import SaferFuture from "../components/homepage/SaferFuture";
import FeaturedProgram from "../components/homepage/Featuredprogram";
import UpcomingEvents from "../components/homepage/Upcomingevents";
import Testimonials from "../components/homepage/Quotes";
import Partners from "../components/homepage/Partners";
import CrisisHelp from "../components/homepage/Crisishelp";
import { Helmet } from "react-helmet-async";


function Home() {
  return (
    <>

      <Helmet>
        <title>
          Upper Valley SAFE Initiative | Child Abuse Prevention
        </title>

        <meta
          name="description"
          content="Helping protect children, strengthen families, and build safer communities throughout the Upper Valley."
        />

        <meta
          property="og:title"
          content="Homepage | Upper Valley SAFE Initiative"
        />

        <meta
          property="og:description"
          content="Learning more about how to help children use technology safely and building a safe community throughout the Upper Valley"
        />
      </Helmet>
      <Navbar />

      <main className="pt-20">
        <Hero />
        <Testimonials />
        <WhatWeTeach />
        <FeaturedProgram />
        <SaferFuture />
        <UpcomingEvents />
        <Partners />
        <CrisisHelp />

      </main>

      <Footer />
    </>
  );
}

export default Home;