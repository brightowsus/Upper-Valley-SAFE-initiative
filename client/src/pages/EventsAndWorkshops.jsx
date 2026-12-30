import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EventHero from "../components/eventsworkshops/EventHero";
import UpComingEvents from "../components/eventsworkshops/UpComing";
import ParentNight from "../components/eventsworkshops/ParentNight";
import Calendar from "../components/eventsworkshops/Calendar";
import AwarenessMonth from "../components/eventsworkshops/AwarenessMonth";
import RequestPres from "../components/eventsworkshops/RequestPres";
import PastEvents from "../components/eventsworkshops/PastEvents";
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