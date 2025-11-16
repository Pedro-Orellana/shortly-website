import { useState } from "react";

const Shorten = () => {
  const [link, setLink] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!link) {
      setErrorMessage("Please enter something in the box first");
    } else {
      setErrorMessage("");
      alert("Success!");
    }
  };

  return (
    <section id="shorten" className="relative bg-gray-100 mt-30">
      {/* main container for section */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* form container */}
        <form
          className="relative flex flex-col space-y-2 bg-gray-800 rounded-lg p-10 -mt-20 md:flex-row md:space-y-0 md:space-x-4"
          onSubmit={(e) => handleSubmit(e)}
        >
          <input
            type="text"
            className={
              errorMessage ? "base-input border-red-500 border-2" : "base-input"
            }
            placeholder="Shorten a link here"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
          <button className="bg-cyan-500 px-10 py-3 rounded-lg text-white hover:bg-cyan-500/70">
            Shorten it!
          </button>

          {/* error message */}
          <div className="absolute left-10 bottom-4 text-red-400 text-sm italic">
            {errorMessage}
          </div>
        </form>

        {/* shorten links */}

        {/* shorten link 1 */}
        <div className="flex flex-col space-y-2 items-center bg-white p-6 rounded-lg justify-between md:flex-row md:space-y-0">
          <p className="font-bold text-lg">https://frontendmentor.io</p>
          <div className="flex flex-col items-center space-y-2 md:flex-row md:space-y-0 md:space-x-4">
            <p className="font-bold text-lg text-cyan-500">
              https://rel.ink/k4IKyk
            </p>
            <button className="bg-cyan-500 px-8 py-2 rounded text-white font-bold cursor-pointer hover:bg-cyan-500/70">
              Copy
            </button>
          </div>
        </div>

        {/* shorten link 2 */}
        <div className="flex flex-col space-y-2 items-center bg-white p-6 rounded-lg justify-between md:flex-row md:space-y-0">
          <p className="font-bold text-lg">
            https://twitter.com/frontendmentor
          </p>
          <div className="flex flex-col items-center space-y-2 md:flex-row md:space-y-0 md:space-x-4">
            <p className="font-bold text-lg text-cyan-500">
              https://rel.ink/gxOXp9
            </p>
            <button className="bg-gray-800 px-8 py-2 rounded text-white font-bold cursor-pointer hover:bg-gray-800/70">
              Copy
            </button>
          </div>
        </div>

        {/* shorten link 1 */}
        <div className="flex flex-col space-y-2 items-center bg-white p-6 rounded-lg justify-between md:flex-row md:space-y-0">
          <p className="font-bold text-lg">
            https://linkedin.com/frontend-mentor
          </p>
          <div className="flex flex-col items-center space-y-2 md:flex-row md:space-y-0 md:space-x-4">
            <p className="font-bold text-lg text-cyan-500">
              https://rel.ink/gob3X9
            </p>
            <button className="bg-cyan-500 px-8 py-2 rounded text-white font-bold cursor-pointer hover:bg-cyan-500/70">
              Copy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shorten;
