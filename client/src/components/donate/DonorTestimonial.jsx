
const DonorTestimonial = () => {
  return (
    <section className="w-full bg-white px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto flex max-w-[850px] flex-col items-center justify-center text-center">

        {/* Donor Quote */}
        <blockquote className="max-w-[760px]">
          <p className="text-2xl font-bold leading-[1.5] tracking-tight text-[#171717] sm:text-3xl">
            “ [Quote from a local donor or sponsor about why they give.] ”
          </p>
        </blockquote>

        {/* Donor Attribution */}
        <p className="mt-5 text-[15px] font-normal text-[#454545]">
          [Name], [Business or town]
        </p>

      </div>
    </section>
  );
};

export default DonorTestimonial;
