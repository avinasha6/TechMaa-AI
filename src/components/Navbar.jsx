import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";
import { navItems } from "../constants/index.jsx";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Features"); 

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const handleLinkClick = (label) => {
    setActiveLink(label);
    if (mobileDrawerOpen) {
      setMobileDrawerOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="container px-4 mx-auto relative lg:text-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center flex-shrink-0">
            <img className="h-10 w-10 mr-2" src={logo} alt="TechMaa-AI Logo" />
            <span className="text-xl tracking-tight text-white font-semibold">TechMaa-AI</span>
          </div>

          <ul className="hidden lg:flex ml-14 space-x-12">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className={`relative text-neutral-300 hover:text-white transition-all duration-300 transform hover:scale-110 
                    ${activeLink === item.label ? 'font-bold text-orange-500' : ''}`}
                  onClick={() => handleLinkClick(item.label)}
                >
                  {item.label}
                  {activeLink === item.label && (
                    <span className="absolute bottom-[-5px] left-0 w-full h-[2px] bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex justify-center space-x-6 items-center">
            <a
              href="#"
              className="py-2 px-4 border border-orange-500 rounded-md text-orange-500 transition-all duration-300 hover:bg-neutral-800 hover:text-white transform hover:scale-105"
            >
              Sign In
            </a>
            <a
              href="#"
              className="bg-gradient-to-r from-orange-500 to-red-500 py-2 px-4 rounded-md text-white shadow-lg transition-all duration-300 hover:shadow-orange-500/50 transform hover:scale-105"
            >
              Create an account
            </a>
          </div>

          <div className="lg:hidden">
            <button onClick={toggleNavbar} aria-label={mobileDrawerOpen ? "Close menu" : "Open menu"}>
              {mobileDrawerOpen ? <X className="text-white h-8 w-8" /> : <Menu className="text-white h-8 w-8" />}
            </button>
          </div>
        </div>
        
        {mobileDrawerOpen && (
          <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden shadow-lg border-b border-neutral-700">
            <ul className="text-center">
              {navItems.map((item, index) => (
                <li key={index} className="py-4">
                  <a
                    href={item.href}
                    className={`text-2xl font-medium ${activeLink === item.label ? 'text-orange-500 font-bold' : 'text-neutral-300'} hover:text-white transition-colors duration-300`}
                    onClick={() => handleLinkClick(item.label)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col space-y-4 mt-8 w-full px-4">
              <a
                href="#"
                className="py-3 px-4 border border-orange-500 rounded-md text-orange-500 hover:bg-neutral-800 transition-colors duration-300 text-center"
              >
                Sign In
              </a>
              <a
                href="#"
                className="py-3 px-4 rounded-md bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:shadow-orange-500/50 transition-shadow duration-300 text-center"
              >
                Create an account
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
