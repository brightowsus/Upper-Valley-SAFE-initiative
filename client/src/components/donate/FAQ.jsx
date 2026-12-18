
const faqs = [
  {
    question: "Is my donation tax-deductible?",
    answer: (
      <>
        [Confirm tax-deductible status.] Our EIN is 42-1825220.
      </>
    ),
  },
  {
    question: "What does my gift support?",
    answer:
      "Free digital safety education: community workshops, after-school programs like Safety Heroes, learning materials for students and families, and youth engagement.",
  },
  {
    question: "Can I change or cancel a monthly gift?",
    answer:
      "[Confirm how donors manage recurring gifts with your payment processor.]",
  },
  {
    question: "Is my payment information secure?",
    answer:
      "Payments are processed by [payment processor]. [Confirm processor details.]",
  },
  {
    question: "Can I give my time instead?",
    answer: (
      <>
        Yes. We're volunteer-led, and we'd love your help.{" "}
        <a
          href="/volunteer"
          className="font-semibold text-[#17345f] underline underline-offset-4 hover:text-[#41679c]"
        >
          See ways to serve.
        </a>
      </>
    ),
  },
];

const FAQ = () => {
  return (
    <section className="w-full bg-[#f3f4f6] px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1086px] grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

        {/* Left Content */}
        <div>
          <h2 className="max-w-[380px] text-3xl font-bold leading-tight tracking-tight text-[#171717] sm:text-4xl">
            Frequently asked questions
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#555]">
            About giving to Upper Valley SAFE.
          </p>
        </div>

        {/* Right FAQ Accordion */}
        <div className="w-full">
          <div className="divide-y divide-[#d9dcdf]">
            {faqs.map((faq, index) => (
              <details
                key={index}
                name="donation-faq"
                open={index === 0}
                className="group py-5 first:pt-5"
              >
                <summary className="cursor-pointer text-[15px] font-bold leading-relaxed text-[#222] marker:text-[#222] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#41679c]">
                  {faq.question}
                </summary>

                <div className="pt-3 text-[15px] leading-relaxed text-[#50545a]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
