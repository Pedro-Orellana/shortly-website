const NavBar = () => {
  return (
    // navbar
    <nav className="relative container mx-auto p-6">
      {/* container for logo and menu */}

      {/* main container for content */}
      <div className="flex items-center justify-between">
        {/* container for logo and menu */}
        <div className="flex items-center space-x-20">
          {/* logo */}
          <img src="/images/logo.svg" alt="logo image" />

          {/* menu */}
          <div className="hidden space-x-8 items-center mt-2 font-bold lg:flex">
            {/* menu item */}
            <div className="group h-8 cursor-pointer">
              <a href="#">Features</a>
              <div className="mx-2 group-hover:border-b" />
            </div>

            {/* menu item */}
            <div className="group h-8 cursor-pointer">
              <a href="#">Pricing</a>
              <div className="mx-2 group-hover:border-b" />
            </div>

            {/* menu item */}
            <div className="group h-8 cursor-pointer">
              <a href="#">Resources</a>
              <div className="mx-2 group-hover:border-b" />
            </div>
          </div>
        </div>

        {/* container for login and signup */}
        <div className="hidden items-center space-x-8 lg:flex">
          <div className="group h-8 cursor-pointer mt-2 font-bold">
            <a href="#">Login</a>
            <div className="mx-2 group-hover:border-b" />
          </div>

          <button className="rounded-full bg-cyan-500 px-8 py-2 text-white">
            Sign up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
