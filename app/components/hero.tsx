const Hero = () => {
  return (
    <section id="hero" className="container mx-auto p-6">
      {/* main container for content */}
      <div className="flex flex-col-reverse items-center justify-between lg:flex-row">
        {/* container for text */}
        <div className="flex flex-col items-center mt-10 lg:items-start lg:mt-0 lg:w-1/2">
          <h2 className="font-bold text-5xl text-center lg:text-left lg:text-6xl lg:max-w-md">
            More than just shorter links
          </h2>
          <p className="text-2xl text-gray-500 text-center max-w-md mt-10 lg:text-left lg:text-3xl">
            Build your brand's recognition and get detailed insights on how your
            links are performing
          </p>
          <div className="mx-auto lg:mx-0">
            <button className="bg-cyan-500 text-white text-2xl font-bold px-10 py-5 mt-8 rounded-full cursor-pointer hover:bg-cyan-500/70">
              Get started
            </button>
          </div>
        </div>

        {/* image */}
        <div className="md:w-96 lg:w-1/2">
          <img src="/images/illustration-working.svg" alt="working image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
