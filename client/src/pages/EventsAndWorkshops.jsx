import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EventHero from "../components/Eventsworshops/EventHero";
import UpComingEvents from "../components/Eventsworshops/UpComing";
import ParentNight from "../components/Eventsworshops/ParentNight";
import Calendar from "../components/Eventsworshops/Calendar";
import AwarenessMonth from "../components/Eventsworshops/AwarenessMonth";
import RequestPres from "../components/Eventsworshops/RequestPres";
import PastEvents from "../components/Eventsworshops/PastEvents";
import { Helmet } from "react-helmet-async";

function EventsAndWorkshops() {
  return (
    <>

      <Helmet>
        <title>
          Events and Workshops | Upper Valley SAFE Initiative
        </title>

        <meta
          name="description"
          content="The events and workshops of what the Upper Valley SAFE Initiative does."
        />

        <meta
          property="og:title"
          content="Events and Workshops | Upper Valley SAFE Initiative"
        />

        <meta
          property="og:description"
          content="Learning about new and old workshops and events that are happening
          with the Upper Valley SAFE Initiative. Get Tickets and RSVP for events."
        />
      </Helmet>
      <Navbar />

      <main className="pt-20">
        <EventHero />
        <UpComingEvents />
        <ParentNight />
        <Calendar />
        <AwarenessMonth />
        <RequestPres />
        <PastEvents />


      </main>

      <Footer />
    </>
  );
}

export default EventsAndWorkshops;