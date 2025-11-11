import { FaPlay } from "react-icons/fa6";
import { Link } from "react-router-dom";

import Typewriter from "typewriter-effect";

export default function HeroSectionContent() {
  // const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const words = [
    "Products",
    "Package",
    "Machines",
    "Industry",
    "Solutions",
    "Services",
    "Quality",
    "Innovation",
    "Technology",
    "Automation",
    "Manufacturing",
    "Production",
    "Assembly",
  ];

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
  //   }, 2500);

  //   return () => clearInterval(interval);
  // }, [words.length]);
  return (
    <div className="rounded-md bg-white p-4 shadow-lg md:p-8">
      <h1 className="text-3xl font-bold text-gray-900 transition duration-300 ease-in-out sm:text-4xl md:text-5xl lg:text-6xl">
        <span className={"block"}>The Modern Industry of </span>
        <span className="text-blue-500">
          {/* {words[currentWordIndex]} */}
          <Typewriter
            options={{
              strings: words,
              autoStart: true,
              loop: true,
              cursor: "",
              pauseFor: 1500,
              deleteSpeed: 50,
            }}
          />
        </span>
      </h1>
      <p className="mt-4 text-base font-medium text-gray-500 lg:text-lg">
        Delivering a range of sturdy and functionally efficient Packaging
        Machines for the food & beverage industry
      </p>
      <div className="mt-6 flex space-x-4">
        <Link
          to={"/contact-us"}
          className="rounded bg-blue-500 px-6 py-2 text-white transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
        >
          Contact Us
        </Link>
        <button className="flex items-center text-gray-900 transition duration-300 ease-in-out hover:text-blue-500 focus:outline-none">
          <FaPlay className="m-1" /> Watch Video
        </button>
      </div>
    </div>
  );
}
