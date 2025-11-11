import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { teamMembers } from '../../../constants';
import Image from '../shared/Image';

export default function TeamSection() {
  return (
    <div className='py-12 mt-10'>
      <div className=''>
        <div className='mb-12 text-center'>
          <h2 className='text-lg font-semibold text-orange-500'>Our Team</h2>
          <h1 className='mt-2 mb-4 text-4xl font-bold'>
            The Professional Team
          </h1>
          <p className='text-gray-600'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div className='flex flex-wrap justify-center mt-16 lg:p-16'>
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className='flex justify-center w-full px-4 mb-8 md:w-1/2 lg:w-1/3'>
              <div className='relative w-64 overflow-hidden bg-white shadow-lg group'>
                <Image
                  src={member.image}
                  alt={member.name}
                  width={300}
                  height={500}
                  className='object-cover w-full h-full'
                />
                <div className='absolute w-56 p-2 text-center transform -translate-x-1/2 bg-white right-10 left-1/2 bottom-1'>
                  <h3 className='mb-2 text-xl font-bold'>{member.name}</h3>
                  <p className='text-gray-500'>{member.role}</p>
                </div>
                <div className='absolute inset-0 flex items-center justify-center transition transform translate-y-full bg-black bg-opacity-50 group-hover:translate-y-0'>
                  <div className='space-x-4 text-center text-white'>
                    <Link
                      to={member.socialMedia.facebook}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='px-2 py-1 text-lg text-white bg-orange-500'>
                      <FaFacebookF />
                    </Link>
                    <Link
                      to={member.socialMedia.twitter}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='px-2 py-1 text-lg text-white bg-orange-500'>
                      <FaTwitter />
                    </Link>
                    <Link
                      to={member.socialMedia.instagram}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='px-2 py-1 text-lg text-white bg-orange-500'>
                      <FaInstagram />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
