import { FaBullseye, FaHandshake, FaRobot } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Our Vision',
    description:
      'To achieve a sound, global position by providing advanced packaging machines with world-class technology.',
    icon: <FaBullseye className='text-3xl text-blue-500 ' />,
  },
  {
    title: 'Our Mission',
    description:
      'Our Mission is to develop lasting relationships with clients & Value in an environment of trust and respect With the power of a highly skilled team.',
    icon: <FaHandshake className='text-3xl text-blue-500 ' />,
  },
  {
    title: 'Our Value',
    description:
      'Our customers are our top priority. We are dedicated to understanding and anticipating their needs, ensuring that we provide exceptional value and service at every touchpoint.',
    icon: <FaRobot className='text-3xl text-blue-500 ' />,
  },
];

// {
//   title: "Robot Resource",
//   description:
//     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
//   icon: "fa-solid fa-robot",
// },
// {
//   title: "Robotic Training",
//   description:
//     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
//   icon: "fa-solid fa-robot",
// },

const ServiceCard = ({ title, description, icon }) => (
  <div className='p-6 bg-white rounded-lg shadow-md'>
    <div className='mb-4'>
      <div className='flex items-center justify-center w-16 h-16 mb-4 bg-gray-200 rounded-full '>
        {icon}
      </div>
      <h3 className='mb-2 text-xl font-semibold'>{title}</h3>
      <p className='text-gray-600'>{description}</p>
    </div>
    <Link to='#' className='text-blue-500 hover:underline'>
      Read More <span className='ml-1'>→</span>
    </Link>
  </div>
);

export default function Services() {
  return (
    <section className='p-4 md:px-16 md:py-16 bg-gray-50'>
      <div className='container px-4 mx-auto'>
        <div className='mb-12 text-center'>
          <h2 className='text-3xl font-bold'>The Best System Services</h2>
          <p className='max-w-md mx-auto text-gray-600'>
            We provide the best quality products to our customers including a
            High-Speed Servo Cup Filler Machine, Pneumatic Collar Type Packing
            Machine With Multihead Load Cell, and more
          </p>
          <button className='px-6 py-2 mt-4 text-white bg-blue-500 rounded hover:bg-blue-600'>
            All Services
          </button>
        </div>
        <div className='grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'>
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
