const CTA = () => {
  return (
    <section id="cta" className="bg-gray-800">
      <div className="flex flex-col py-26">
        <h2 className="text-4xl text-center px-3 text-white font-bold">
          Boost your links today
        </h2>
        <button
          className="mx-auto rounded-full mt-6 bg-cyan-500 px-10 py-3 text-2xl text-white md:text-lg cursor-pointer
        hover:bg-cyan-500/70"
        >
          Get started
        </button>
      </div>
    </section>
  );
};

export default CTA;
