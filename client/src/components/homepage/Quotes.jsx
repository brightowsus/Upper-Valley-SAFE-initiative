import { useState, useEffect } from 'react';
import './QuoteSlider.css';


// These are all the quotes in the quote slider
const quotes = [
  {
    quote: "Perpetrators are relentless in finding ways to reach and exploit our children, and we must be just as relentless in protecting them.",
    name: "Kristin Coleman",
  },
  {
    quote: "I just think that parents need to get more informed about the weapon they are handing their kids. They need to understand the danger that is involved.",
    name: "Lieutenant Dustin Hirschi",
  },
  {
    quote: "If parents or kids could literally see the dangerous individuals that are communicating with them at the other end, we’d all be more diligent at obstructing tech from kids and ourselves!!",
    name: "Steffanie Jensen",
  },
  {
    quote: "Every day, our children are navigating things that many of us never had to face growing up. Being able to help our kids recognize" + 
    " potential dangers, make informed choices, and feel empowered to protect themselves is incredibly meaningful to me.",
    name: "Meghan Overson",
  },
  {
    quote: "The data overwhelming shows that cell phones and apps have been absolute joy and experience blockers while disproportionately hurting young people." + 
    " We can all revisit our relationships with tech to create space for real world, healthy, connections with people.",
    name: "Scott Pope",
  },
  {
    quote: "We take action when our children are in harms way at school and society.  Discussions about online safety should start" + 
    " early and be frequent in our homes. Children want and need the tools to defend themselves.",
    name: "Lynda Hawkes",
  },
  
];

// Duplicate quotes to create a seamless loop
const displayQuotes = [...quotes, ...quotes];

export default function QuoteSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 5000); // Change quote every 5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slider-window">
      <h2 className="text-34xl font-extrabold tracking-tight text-gray-900 sm:text-4xl pb-6 pl-7">
        Quotes
      </h2>
      <div
        className="slider-track"
        style={{
          transform: `translateX(-${currentIndex * 50}%)`,
        }}
      >
        {displayQuotes.map((quote, index) => (
          <div className="slide" key={index}>
            <div className="quote-box">
              <blockquote>
                "{quote.quote}"
              </blockquote>
              <cite>— {quote.name}</cite>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}