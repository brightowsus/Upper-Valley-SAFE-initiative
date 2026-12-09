import digitalSafety from "../../assets/images/digital-safety.webp"
import exploitationPrevention from "../../assets/images/masked-man-computer.webp"


// If you want to add more topics do the same format in the const topics
// ALSO IF YOU ADD MORE TOPICS CHANGE xl:grid-cols-2 to how many you want in a column

const topics = [
    {
        title: "WorkShops and Presentation",
        text: "We provide free, engaging workshops and presentations designed to empower parents, caregivers, educators, youth, " +
            "faith-based leaders, and community organizations with the knowledge and practical tools to protect children. " +
            "Our presentations address online safety, healthy technology habits, grooming, exploitation prevention, and building safer " +
            "environments for children and families.",
        images: digitalSafety
    },
    {
        title: "Safety Heroes Program",
        text: "Our Safety Heroes Program empowers elementary school-age children with the knowledge, confidence, and practical skills to " +
            "stay safe in both digital and physical worlds. Through fun, interactive, age-appropriate lessons, children learn to " +
            "recognize unsafe situations, establish healthy boundaries, trust their instincts, and seek help from trusted adults. This " +
            "free program helps children become heroes of their own safety.",
        images: exploitationPrevention

    },
]

function WhatWeTeach() {
    return (
        <section className="bg-[#F2F3F5]">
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

                <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
                    {topics.map(({ title, text, images }) =>
                    (
                        <article key={title}
                            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1
                        hover:shadow-lg">

                            <h3 className="text-[35px] font-bold leading-snug text-gray-900 text-center p-6">
                                {title}
                            </h3>

                            {/* Can put other photos later when we have them.*/}
                            <img src={images} alt={`Image for ${title}`} className="aspect-[3/2] w-full object-cover" />

                            <div className="flex flex-1 flex-col p-3">
                                <p className="text-[18px] leading-8 text-gray-600 pt-2">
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