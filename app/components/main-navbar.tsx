import { useState } from "react";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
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

          <button className="rounded-full bg-cyan-500 px-8 py-2 text-white hover:bg-cyan-500/70 cursor-pointer">
            Sign up
          </button>
        </div>

        {/* hamburger menu */}
        <button
          id="hamburger-button"
          className={
            menuOpen
              ? "z-40 block hamburger focus:outline-none lg:hidden open"
              : "z-40 block hamburger focus:outline-none lg:hidden"
          }
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="hamburger-top" />
          <span className="hamburger-middle" />
          <span className="hamburger-bottom" />
        </button>
      </div>

      {/* menu for small screen */}
      <div className={`${menuOpen ? "small-menu" : "hidden"}`}>
        <div className="flex flex-col items-center space-y-4">
          <a href="#" className="text-white text-lg font-bold">
            Features
          </a>
          <a href="#" className="text-white text-lg font-bold">
            Pricing
          </a>
          <a href="#" className="text-white text-lg font-bold">
            Resources
          </a>

          {/* horizontal line */}
          <div className="border-b border-white w-full" />

          <a href="#" className="text-white text-lg font-bold">
            Log in
          </a>
          <button className="bg-cyan-500 rounded-full w-full py-3 text-lg font-bold cursor-pointer hover:bg-cyan-500/70">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
