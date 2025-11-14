import FeatureItem from "./feature-item";

const Features = () => {
  return (
    <section id="features" className="bg-gray-100 pb-24">
      {/* main features container */}
      <div className="container mx-auto p-6">
        {/* alignment container */}
        <div className="relative flex flex-col mt-24 space-y-6 md:space-x-6 md:space-y-0 md:items-center md:flex-row md:mt-0">
          {/* horizontal line */}
          <div className="absolute hidden top-40 left-16 w-10/12 bg-cyan-500 h-3 md:block" />

          {/* vertical line */}
          <div className="absolute top-4 left-1/2 w-2 -ml-1 h-screen bg-cyan-500 md:hidden" />

          {/* <FeatureItem
            imageSource="/images/icon-brand-recognition.svg"
            title="Brand recognition"
            content="Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content."
          />
          <FeatureItem
            marginTop="10"
            imageSource="/images/icon-detailed-records.svg"
            title="Detailed Records"
            content="Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions."
          />
          <FeatureItem
            marginTop="20"
            imageSource="/images/icon-fully-customizable.svg"
            title="Fully customizable"
            content="Improve brand awareness and content discoverability through customizable links, supercharging audience engagement."
          /> */}

          {/* This works correctly */}

          <div
            className={`relative flex flex-col items-center rounded-lg bg-white z-40 md:mt-0 md:w-1/3 md:items-baseline`}
          >
            {/* image container */}
            <div className="flex items-center justify-center absolute left-1/2 -ml-10 -top-10 w-20 h-20 bg-gray-800 rounded-full md:ml-0 md:left-7">
              <img
                src="/images/icon-brand-recognition.svg"
                alt="feature logo"
              />
            </div>

            <h3 className="text-xl font-bold text-center px-6 mt-20 md:text-left">
              Brand recognition
            </h3>

            <p className="text-md text-center text-gray-500 max-w-md p-6 md:text-left">
              Boost your brand recognition with each click. Generic links don't
              mean a thing. Branded links help instil confidence in your
              content.
            </p>
          </div>

          <div
            className={`relative flex flex-col items-center rounded-lg mt-24 bg-white z-40 md:mt-16 md:w-1/3 md:items-baseline`}
          >
            {/* image container */}
            <div className="flex items-center justify-center absolute left-1/2 -ml-10 -top-10 w-20 h-20 bg-gray-800 rounded-full md:ml-0 md:left-7">
              <img
                src="/images/icon-fully-customizable.svg"
                alt="feature logo"
              />
            </div>

            <h3 className="text-xl font-bold text-center px-6 mt-20 md:text-left">
              Detailed Records
            </h3>

            <p className="text-md text-center text-gray-500 max-w-md p-6 md:text-left">
              Gain insights into who is clicking your links. Knowing when and
              where people engage with your content helps inform better
              decisions.
            </p>
          </div>

          <div
            className={`relative flex flex-col items-center mt-24 rounded-lg bg-white z-40 md:mt-32 md:w-1/3 md:items-baseline`}
          >
            {/* image container */}
            <div className="flex items-center justify-center absolute left-1/2 -ml-10 -top-10 w-20 h-20 bg-gray-800 rounded-full md:ml-0 md:left-7">
              <img
                src="/images/icon-fully-customizable.svg"
                alt="feature logo"
              />
            </div>

            <h3 className="text-xl font-bold text-center px-6 mt-20 md:text-left">
              Fully customizable
            </h3>

            <p className="text-md text-center text-gray-500 max-w-md p-6 md:text-left">
              Improve brand awareness and content discoverability through
              customizable links, supercharging audience engagement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
