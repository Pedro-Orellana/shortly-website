const Footer = () => {
  return (
    <footer className="bg-black p-16">
      {/* main footer container */}
      <div className="flex flex-col container mx-auto items-center justify-between md:flex-row md:items-start">
        {/* footer logo */}
        <img src="/images/logo.svg" alt="shortly logo" />

        {/* container for menus */}
        <div className="flex flex-col space-y-6 md:flex-row md:space-y-0 md:space-x-6">
          {/* container for menu 1*/}
          <div className="flex flex-col items-center">
            {/* menu title */}
            <div className="text-white font-bold">Features</div>

            <div className="flex flex-col items-center">
              <a href="#" className="text-gray-300">
                Link shortening
              </a>
              <a href="#" className="text-gray-300">
                Branded links
              </a>
              <a href="#" className="text-gray-300">
                analytics
              </a>
            </div>
          </div>

          {/* container for menu 2*/}
          <div className="flex flex-col items-center">
            {/* menu title */}
            <div className="text-white font-bold">Features</div>

            <div className="flex flex-col items-center">
              <a href="#" className="text-gray-300">
                Link shortening
              </a>
              <a href="#" className="text-gray-300">
                Branded links
              </a>
              <a href="#" className="text-gray-300">
                analytics
              </a>
            </div>
          </div>

          {/* container for menu 3*/}
          <div className="flex flex-col items-center">
            {/* menu title */}
            <div className="text-white font-bold">Features</div>

            <div className="flex flex-col items-center">
              <a href="#" className="text-gray-300">
                Link shortening
              </a>
              <a href="#" className="text-gray-300">
                Branded links
              </a>
              <a href="#" className="text-gray-300">
                analytics
              </a>
            </div>
          </div>
        </div>

        {/* container for social */}
        <div className="flex space-x-6">
          <a href="#">
            <img src="/images/icon-facebook.svg" alt="facebook logo" />
          </a>
          <a href="#">
            <img src="/images/icon-twitter.svg" alt="twitter logo" />
          </a>
          <a href="#">
            <img src="/images/icon-pinterest.svg" alt="pinterest logo" />
          </a>
          <a href="#">
            <img src="/images/icon-instagram.svg" alt="instagram logo" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
