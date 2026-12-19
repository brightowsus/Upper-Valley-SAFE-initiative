import digitalSafetyworkshop from "../../assets/images/nov-workshop.webp"
import safetylogo from "../../assets/images/safetyhero-logo.webp"


// If you want to add more topics do the same format in the const topics
// ALSO IF YOU ADD MORE TOPICS CHANGE md:grid-cols-2 (it's in line 44) to how many you want in a column

const topics = [
    {
        title: "WorkShops and Presentation",
        text: "We provide free, engaging workshops and presentations designed to empower parents, caregivers, educators, youth, " +
            "faith-based leaders, and community organizations with the knowledge and practical tools to protect children. " +
            "Our presentations address online safety, healthy technology habits, grooming, exploitation prevention, and building safer " +
            "environments for children and families.",
        images: digitalSafetyworkshop
    },
    {
        title: "Safety Heroes Program",
        text: "Our Safety Heroes Program empowers elementary school-age children with the knowledge, confidence, and practical skills to " +
            "stay safe in both digital and physical worlds. Through fun, interactive, age-appropriate lessons, children learn to " +
            "recognize unsafe situations, establish healthy boundaries, trust their instincts, and seek help from trusted adults. This " +
            "free program helps children become heroes of their own safety.",
        images: safetylogo

    },
]

function WhatWeTeach() {
    return (
        <section className="bg-white">
            <div className="w-full px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div className="max-w-2xl">
                        <h2 className="text-34xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            What We Teach
                        </h2>

                        <p className="mt-3 text-gray-600">
                            Practical, evidence-informed lessons on the risks Upper Valley families face today.
                        </p>
                    </div>

                </div>

                {/* Section to change the grid-cols-2 to how many columns you want*/}
                <div className="mt-12 grid gap-8 md:grid-cols-2">
                    {topics.map(({ title, text, images }) => (
                        <article
                            key={title}
                            className="group flex flex-col overflow-hidden rounded-2xl bg-white
                            shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >
                            {/* Image */}
                            <div className="flex h-80 items-center justify-center overflow-hidden bg-gray-50 p-4">
                                <img
                                    src={images}
                                    alt={`Image for ${title}`}
                                    className="h-full w-full object-contain transition-transform
                                    duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex flex-1 flex-col p-8">

                                {/* Accent line */}
                                <div className="mb-4 h-1 w-16 rounded-full bg-[#D36135]"></div>

                                <h3 className="mb-4 text-2xl font-bold leading-snug text-[#09234A]">
                                    {title}
                                </h3>

                                <p className="text-base leading-8 text-gray-600">
                                    {text}
                                </p>

                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default WhatWeTeach