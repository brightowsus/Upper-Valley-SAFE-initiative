import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import EventsAndWorkshops from "./pages/EventsAndWorkshops";
import NotFound from "./pages/NotFound";
import EventPage from "./pages/EventPage";
import RSVP from "./pages/RSVPPage";
import OurTeam from "./pages/OurTeam";
import Community from "./pages/Community";
import Contact from "./pages/Contact";
import Donate from "./pages/Donate";
import DonateSuccess from "./pages/DonateSuccess";
import DonateCancel from "./pages/DonateCancel";
import PastEventPage from "./pages/PastEventPages";
import TicketedPage from "./pages/TicketedPage";
import SafetyHeroes from "./pages/SafetyHero";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<EventsAndWorkshops />}></Route>
        <Route path="/events/:slug" element={<EventPage />}></Route>
        <Route path="/events/:slug/rsvp" element={<RSVP />}></Route>
        <Route path="/events/:slug/ticketed" element={<TicketedPage />}></Route>
        <Route path="/our-team" element={<OurTeam />} />
        <Route path="/community" element={<Community />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/donate/success" element={<DonateSuccess />} />
        <Route path="/donate/cancel" element={<DonateCancel />} />
        <Route path="/past-events/:slug" element={<PastEventPage />} />
        <Route path="/safety-heroes" element={<SafetyHeroes />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;