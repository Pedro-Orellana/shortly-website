const Footer = () => {
  return (
    <footer className="bg-black p-16">
      {/* main footer container */}
      <div className="flex flex-col container mx-auto items-center justify-between md:flex-row md:items-start">
        {/* footer logo */}
        <img src="/images/logo.svg" alt="shortly logo" />

        {/* container for menus */}
        <div className="flex flex-col space-y-6 md:flex-row md:space-y-0 md:space-x-24">
          {/* container for menu 1*/}
          <div className="flex flex-col items-start space-y-4">
            {/* menu title */}
            <div className="text-white font-bold">Features</div>

            <div className="flex flex-col items-start w-5 space-y-4">
              <a
                href="#"
                className="text-gray-300 text-left hover:text-cyan-500"
              >
                Link shortening
              </a>
              <a
                href="#"
                className="text-gray-300 text-left hover:text-cyan-500"
              >
                Branded links
              </a>
              <a
                href="#"
                className="text-gray-300 text-left hover:text-cyan-500"
              >
                analytics
              </a>
            </div>
          </div>

          {/* container for menu 2*/}
          <div className="flex flex-col items-start space-y-4">
            {/* menu title */}
            <div className="text-white font-bold">Resources</div>

            <div className="flex flex-col items-start space-y-4">
              <a href="#" className="text-gray-300 hover:text-cyan-500">
                Blog
              </a>
              <a href="#" className="text-gray-300 hover:text-cyan-500">
                Developers
              </a>
              <a href="#" className="text-gray-300 hover:text-cyan-500">
                Support
              </a>
            </div>
          </div>

          {/* container for menu 3*/}
          <div className="flex flex-col items-start space-y-4">
            {/* menu title */}
            <div className="text-white font-bold">Features</div>

            <div className="flex flex-col items-start space-y-4">
              <a href="#" className="text-gray-300 hover:text-cyan-500">
                Link shortening
              </a>
              <a href="#" className="text-gray-300 hover:text-cyan-500">
                Branded links
              </a>
              <a href="#" className="text-gray-300 hover:text-cyan-500">
                analytics
              </a>
            </div>
          </div>
        </div>

        {/* container for social */}
        <div className="flex space-x-6">
          <a href="#">
            <img
              src="/images/icon-facebook.svg"
              alt="facebook logo"
              className="ficon"
            />
          </a>
          <a href="#">
            <img
              src="/images/icon-twitter.svg"
              alt="twitter logo"
              className="ficon"
            />
          </a>
          <a href="#">
            <img
              src="/images/icon-pinterest.svg"
              alt="pinterest logo"
              className="ficon"
            />
          </a>
          <a href="#">
            <img
              src="/images/icon-instagram.svg"
              alt="instagram logo"
              className="ficon"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
