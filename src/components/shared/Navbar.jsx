import { useState } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../../../constants";
import { classNames } from "../../../utils/helpers";
import { useObserver } from "../../contexts/ObserverContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubMenuIndex, setOpenSubMenuIndex] = useState(null);

  const { ref, inView } = useObserver();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleSubMenu = (index) => {
    setOpenSubMenuIndex(openSubMenuIndex === index ? null : index);
  };

  const handleMouseEnter = (index) => {
    if (window.innerWidth >= 1024) {
      setOpenSubMenuIndex(index);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      setOpenSubMenuIndex(null);
    }
  };

  return (
    <nav
      className={classNames(
        "z-50 w-full bg-white shadow-lg transition-all duration-300",
        !inView ? "sticky top-0 z-50 transition" : "",
      )}
      ref={ref}
    >
      <div className="mx-auto max-w-[85rem] px-2 py-4 lg:flex lg:items-center lg:justify-between">
        <div className="flex items-center justify-between">
          <NavLogo />
          <HamburgerButton isOpen={isOpen} toggleMenu={toggleMenu} />
        </div>

        <div
          className={`${
            isOpen ? "block" : "hidden"
          } px-6 pb-2 pt-2 max-lg:mt-2 max-lg:bg-white lg:flex lg:items-center`}
        >
          <div className="lg:flex lg:items-center lg:space-x-6">
            {navLinks.map((menuItem, index) => (
              <div
                key={index}
                className="group relative"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
              >
                {menuItem.subMenu ? (
                  <>
                    <button
                      onClick={() => toggleSubMenu(index)}
                      className="flex h-full transform items-center rounded-md px-3 py-2 text-gray-700 transition-colors duration-300 hover:text-blue-500 focus:outline-none lg:mt-0"
                    >
                      {menuItem.title}
                      <svg
                        className="ml-1 h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d={`${
                            openSubMenuIndex === index
                              ? "M5 15l7-7 7 7"
                              : "M19 9l-7 7-7-7"
                          }`}
                        />
                      </svg>
                    </button>
                    <ul
                      className={`${
                        openSubMenuIndex === index ? "block" : "hidden"
                      } left-0 top-10 z-10 w-40 rounded-md bg-opacity-75 text-white lg:absolute lg:ml-[12px] lg:overflow-hidden lg:bg-white lg:shadow-lg`}
                    >
                      {menuItem.subMenu.map((subItem, subIndex) => (
                        <li key={subIndex}>
                          <Link
                            to={subItem.href}
                            className="block transform px-3 py-2 text-sm text-gray-700 transition-colors duration-300 hover:bg-blue-500 hover:text-white"
                          >
                            {subItem.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    to={menuItem.href}
                    className="flex h-full transform items-center px-3 py-2 text-gray-700 transition-colors duration-300 hover:text-blue-500 lg:mt-0"
                  >
                    {menuItem.title}
                  </Link>
                )}
              </div>
            ))}
          </div>
          {/* <div className='flex items-center mt-4 lg:mt-0 lg:ml-4'>
            <button className='px-4 py-2 text-white transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-600'>
              Login
            </button>
          </div> */}
        </div>
      </div>
    </nav>
  );
}

function HamburgerButton({ toggleMenu, isOpen }) {
  return (
    <div className="lg:hidden">
      <button
        onClick={toggleMenu}
        className="text-gray-500 hover:text-gray-600 focus:outline-none dark:text-gray-200 dark:hover:text-gray-400"
        aria-label="toggle menu"
      >
        {!isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        )}
      </button>
    </div>
  );
}

function NavLogo() {
  return (
    <Link to="/">
      <img className="h-12 w-auto" src="/Navlogo.jpg" alt="Astrobot Logo" />
    </Link>
  );
}
