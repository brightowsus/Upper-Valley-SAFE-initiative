// Photos for the cards. Put the image in src/assets/images, import it here,
// then use it as `image` below. (Path is three folders up from this file.)
import recapPhoto from "../../../assets/images/group-photo-april-workshop.webp";
import scottpope from "../../../assets/images/keynote-scott-pope.webp";

// ─────────────────────────────────────────────────────────────────────────────
// PAST EVENTS DATA
//
// One object here = one card in "Past events" AND its own page at
// /past-events/<slug> (with the YouTube video, title and paragraph).
//
// Template:
// {
//   slug: "my-recap",                 // URL: /past-events/my-recap
//   title: "Title shown on the card and page",
//   meta: "April 25, 2026 · Madison Jr. High, Rexburg",
//   text: "Short blurb shown on the card.",
//   description: ["Paragraph for the page.", "Optional second paragraph."],
//                                     // optional: the card text is used if left out
//   image: myPhoto,                   // imported photo for the card, or null for an icon
//   imageAlt: "Describe the photo",   // optional; leave out if the photo is just decoration
//   type: "video",                    // "video" or "recap" (icon used when there's no image)
//   video: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
//                                     // paste the normal YouTube link; leave "" if none yet
// },
// ─────────────────────────────────────────────────────────────────────────────

export const pastEvents = [
  {
    slug: "recap-keep-your-kids-safe",
    title: "Recap: Keep Your Kids Safe in a Digital World",
    meta: "April 25, 2026 · Madison Jr. High, Rexburg",
    text:
      "Breakout Session A of the Upper Valley SAFE Initiative Workshop in April 2026" +
      " was Lieutenant Dustin Hirschi, who spoke about the risks and issues our children" +
      " are currently dealing with in school regarding digital safety, exploitation, risky" +
      "or inappropriate device/phone use, sexting, and sextortion.",
    image: recapPhoto,
    imageAlt: "Families at the April 25, 2026 workshop at Madison Jr. High",
    type: "recap",
    video: "https://www.youtube.com/watch?v=dwv1TqGZ4mM", // First workshop vid
  },
  {
    slug: "keynote-scott-pope-anxious-generation",
    title: "Watch the keynote: Scott Pope on The Anxious Generation",
    meta: "Video · April 25, 2026",
    text:
      "Upper Valley SAFE Initiative held an awareness and education Workshop" +
      "in April 2026 at Madison Jr. High in Rexburg, ID. Scott Pope, Board Member" +
      "of UVSI and Dept. Chair of the BYU-Idaho Business Management Department, gave" +
      "the Keynote Address about the findings from The Anxious Generation by Jonathan" +
      "Haidt and the impact smart phones and devices are having on our mental health, " +
      "well-being, and interpersonal relationships in our ultra connected world.",
    image: scottpope,
    type: "video",
    video: "https://www.youtube.com/watch?v=WuioM038m04", 
  },
];

export const getPastEventBySlug = (slug) =>
  pastEvents.find((e) => e.slug === slug);

// Accepts a full YouTube link (watch, youtu.be, embed, shorts) or a bare ID
export function getYouTubeId(input = "") {
  const match = String(input).match(
    /(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/
  );
  if (match) return match[1];
  return /^[\w-]{11}$/.test(input) ? input : "";
}
