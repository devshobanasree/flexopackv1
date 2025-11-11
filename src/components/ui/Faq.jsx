import { useState } from "react";

function Faq(props) {
  const [faqOpen, setFaqOpen] = useState(null);

  const faqs = [
    {
      question: "How I Can Make My Factory Using Robot?",
      answer:
        "You can integrate robots into your factory by consulting with automation experts and investing in suitable robotic systems tailored to your manufacturing needs.",
    },
    {
      question: "How Much the Robot Need a Power to Work?",
      answer:
        "The power requirements for a robot depend on its type, size, and functionality. Typically, industrial robots require a substantial amount of power, often measured in kilowatts.",
    },
    {
      question: "What Kind of Instruction I Need to use the Robot?",
      answer:
        "To use the robot, you will need detailed instructions on programming, safety guidelines, and operational procedures, usually provided by the manufacturer or supplier.",
    },
  ];

  const toggleFAQ = (index) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="container mx-auto p-4">
        <div className="flex flex-wrap">
          <div className="w-full p-4 md:w-1/2">
            <h2 className="text-lg font-semibold text-orange-500">User FAQ</h2>
            <h1 className="mb-4 mt-2 text-4xl font-bold">
              Answering all Your Need with Robot and Machine
            </h1>
            <p className="mb-6 text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
            <div>
              {faqs.map((faq, index) => (
                <div key={index} className="mb-2">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center justify-between border border-black bg-white px-4 py-3 text-left focus:bg-black focus:text-white"
                  >
                    <span>{faq.question}</span>
                    <span>{faqOpen === index ? "\u25B2" : "\u25BC"}</span>
                  </button>
                  {faqOpen === index && (
                    <div className="mt-2 p-4">
                      <p className="text-gray-700">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button className="mt-6 block bg-orange-500 px-6 py-3 font-semibold text-white">
              Learn More
            </button>
          </div>

          <div className="flex w-full items-center justify-center md:w-1/2">
            <div className="relative w-[80%] max-lg:w-full">
              <img
                src="https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/elementor/thumbs/fibre-laser-robotic-remote-cutting-system-1-e1654008554422-ppmpazkh64610gvczz7x1sle82gg4jtoiz54rxjjqw.jpg"
                alt="Robot"
                className="h-auto w-full object-cover"
              />
              <div className="absolute bottom-16 left-10 mb-4 ml-4 bg-white px-4 py-2">
                <span className="text-lg font-semibold text-gray-700">
                  1,485+
                </span>
                <p className="text-sm text-gray-500">Trusted Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Faq;
