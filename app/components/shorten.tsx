const Shorten = () => {
  return (
    <section id="shorten" className="relative bg-gray-100 mt-30">
      {/* main container for section */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* form container */}
        <form className="flex flex-col space-y-2 bg-gray-800 rounded-lg p-10 -mt-20 md:flex-row md:space-y-0 md:space-x-4">
          <input
            type="text"
            className="flex flex-1 outline-none px-2 py-3 rounded-lg bg-white placeholder-amber-400"
            placeholder="Shorten a link here"
          />
          <button className="bg-cyan-500 px-10 py-3 rounded-lg text-white hover:bg-cyan-500/70">
            Shorten it!
          </button>
        </form>

        {/* shorten links */}
      </div>
    </section>
  );
};

export default Shorten;
