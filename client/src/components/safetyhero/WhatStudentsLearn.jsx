// Specific icons
import {
  FaUserShield,
  FaLightbulb,
  FaLeaf,
  FaLock,
  FaUserFriends,
  FaHandsHelping,
  FaPuzzlePiece,
  FaComments,
  FaUsers,
} from "react-icons/fa";

const methods = [
  { label: "Interactive activities", Icon: FaPuzzlePiece },
  { label: "Discussion", Icon: FaComments },
  { label: "Role play", Icon: FaUsers },
];


// All the skills that are taught in the safety hero course
const skills = [
  {
    title: "Safe, trusted adults",
    text: "Recognize safe and trusted adults and understand how trust is built.",
    Icon: FaUserShield,
  },
  {
    title: "Gut feelings",
    text: "Listen to their “gut feelings” and recognize when something doesn’t feel right.",
    Icon: FaLightbulb,
  },
  {
    title: "Calm-down skills",
    text: "Use emotional regulation strategies to calm themselves when they feel scared, overwhelmed, or panicked.",
    Icon: FaLeaf,
  },
  {
    title: "Private information online",
    text: "Protect personal information and make safer choices online.",
    Icon: FaLock,
  },
  {
    title: "Healthy relationships",
    text: "Understand healthy relationships, boundaries, and the importance of human connection.",
    Icon: FaUserFriends,
  },
  {
    title: "Asking for help",
    text: "Develop the language and confidence to respond to uncomfortable situations and ask for help.",
    Icon: FaHandsHelping,
  },
];

function WhatStudentsLearn() {
  return (
    <section className="bg-[#F2F3F5]">
      <div className="w-full px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          What Students Learn
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">
          Designed for children ages 7–11, Safety Heroes uses age-appropriate
          lessons based on children’s cognitive and developmental levels.
          Through interactive activities, discussion, and role play, students
          will learn how to:
        </p>

        {/*Puts icons, title, description in its own space */}
        <ul className="mt-6 flex flex-wrap gap-3">
          {methods.map(({ label, Icon }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800"
            >
              <Icon className="text-[#EE4024]" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {skills.map(({ title, text, Icon }, i) => (
            <li
              key={title}
              className="rounded-xl border-2 border-gray-200 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#09234A]/10 text-xl text-[#09234A]">
                  <Icon aria-hidden="true" />
                </span>
                <span className="text-4xl font-extrabold text-[#09234A]/15" aria-hidden="true">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">{title}</h3>
              <p className="mt-2 leading-7 text-gray-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default WhatStudentsLearn;
