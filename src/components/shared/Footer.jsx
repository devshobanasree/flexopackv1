import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Footer(props) {
  return (
    <footer className='px-12 py-12 text-white bg-gray-950'>
      <div className='container px-4 mx-auto'>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
          <div className='col-start-1 '>
            <h2 className='text-3xl font-bold text-blue-500 '>Flex-O-Pack</h2>
            <p className='mt-4 text-gray-400'>
              Delivering a range of sturdy and functionally efficient Packaging
              Machines for the food & beverage industry… Our offering products
              are Food Packing Machine.
            </p>
            <p className='mt-4 font-bold text-blue-500'>
              Hotline : (+91) 9643307564
            </p>
          </div>

          <div className='col-span-2 pb-2 '>
            <div className='mb-4 md:flex md:items-center md:justify-between lg:pr-20'>
              <div className='flex gap-4 m-2 md:items-center md:justify-center max-md:mb-1 '>
                <FaPhone className='m-1 text-3xl text-blue-500' />

                <div>
                  <h2 className='font-bold '>Phone</h2>
                  <p className=''>9643307564</p>
                </div>
              </div>
              <div className='flex gap-4 m-2 md:items-center md:justify-center max-md:mb-1 '>
                <FaEnvelope className='m-1 text-3xl text-blue-500' />

                <div>
                  <h2 className='font-bold '>Email</h2>
                  <p className=''>info@flexopack.in</p>
                </div>
              </div>
              <div className='flex gap-4 m-2 md:items-center md:justify-center max-md:mb-1 '>
                <FaMapMarkerAlt className='m-1 text-5xl text-blue-500' />

                <div>
                  <h2 className='font-bold '>Location</h2>
                  <p className=''>
                    Plot no -84 , jeevan nagar Wazirpur HUDA Road Greater
                    Faridabad Faridabad - 121002, Haryana, India
                  </p>
                </div>
              </div>
            </div>

            <div className='grid grid-cols-1 gap-8 pt-2 border-t border-gray-700 md:grid-cols-3'>
              <div>
                <h3 className='mb-4 text-xl font-semibold'>Quick Links</h3>
                <ul className='space-y-2'>
                  <li>
                    <Link
                      to='#'
                      className='text-gray-400 transition hover:text-blue-500'>
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      to='#'
                      className='text-gray-400 transition hover:text-blue-500'>
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      to='#'
                      className='text-gray-400 transition hover:text-blue-500'>
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      to='#'
                      className='text-gray-400 transition hover:text-blue-500'>
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className='mb-4 text-xl font-semibold'>Customer Service</h3>
                <ul className='space-y-2'>
                  <li>
                    <Link
                      to='#'
                      className='text-gray-400 transition hover:text-blue-500'>
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to='#'
                      className='text-gray-400 transition hover:text-blue-500'>
                      Terms & Conditions
                    </Link>
                  </li>
                  <li>
                    <Link
                      to='#'
                      className='text-gray-400 transition hover:text-blue-500'>
                      Support
                    </Link>
                  </li>
                  <li>
                    <Link
                      to='#'
                      className='text-gray-400 transition hover:text-blue-500'>
                      Disclaimer
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className='mb-4 text-xl font-semibold'>
                  Subscribe Newsletter
                </h3>
                <p className='mb-4 text-gray-400'>
                  Sed ut perspiciatis unde omnis iste natus feria delavirot.
                </p>
                <div className='flex'>
                  <input
                    type='email'
                    placeholder='Your Email'
                    className='w-full px-4 py-2 text-black rounded-l-lg focus:outline-none'
                  />
                  <button className='px-4 py-2 font-bold text-white transition bg-blue-500 rounded-r-lg hover:bg-blue-600'>
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='flex flex-col items-center justify-between pt-6 mt-12 border-t border-gray-700 md:flex-row'>
          <p className='text-gray-500'>
            Copyright © Flex-O-Pack {new Date().getFullYear()}. All rights
            reserved.
          </p>
          <div className='flex mt-4 space-x-4 md:mt-0'>
            <Link
              to='#'
              className='px-3 py-2 text-white transition bg-blue-500 '>
              <FaFacebook />
            </Link>
            <Link
              to='#'
              className='px-3 py-2 text-white transition bg-blue-500'>
              <FaTwitter />
            </Link>
            <Link
              to='#'
              className='px-3 py-2 text-white transition bg-blue-500'>
              <FaInstagram />
            </Link>
            <Link
              to='#'
              className='px-3 py-2 text-white transition bg-blue-500'>
              <FaYoutube />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
