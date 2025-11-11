import { Link } from 'react-router-dom';
import SectionWrapper from '../shared/SectionWrapper';

const articles = [
  {
    title: 'Quality Assurance',
    category: 'Technology',
    imageUrl: '/quality.jpg',
    description:
      'Delivering top-notch quality in all our products has been the prior aim At Musk Industries since inception.',
    link: '#',
  },
  {
    title: 'Products We Offer',
    category: 'News',
    imageUrl: '/product-offer.jpg',
    description:
      'We are manufacturing, exporting and supplying a vast array of Food & Beverage Packaging Machinery',
    link: '#',
  },
  {
    title: 'Team & Infrastructure',
    category: 'Industry',
    imageUrl: '/team-infra.jpg',
    description:
      'We have a team of proficient engineers, designers, technicians, and other skilled laborers who possess',
    link: '#',
  },
];

export default function WhyChooseUs() {
  return (
    <section className=' bg-white'>
      <SectionWrapper>
        <div className=''>
          <div className='flex flex-col items-center justify-center text-center'>
            <h2 className='text-3xl font-bold text-blue-900'>
              Why we choose us
            </h2>
            <p className='mt-6 text-lg leading-6 text-gray-500 md:w-[50%]'>
              We always go above and beyond what people expect. We provide the
              highest level of quality and dependability.
            </p>
          </div>
          <div className='grid gap-10 mt-10 lg:grid-cols-3 lg:gap-x-8'>
            {articles.map((article, index) => (
              <div
                key={index}
                className='flex flex-col overflow-hidden rounded-md bg-white hover:shadow shadow-lg transition-shadow ease-in-out delay-150 duration-500 cursor-pointer'>
                <div className='relative '>
                  <img
                    className='object-cover w-full'
                    src={article.imageUrl}
                    alt=''
                  />
                  {/* <p className="absolute p-2 text-sm font-medium text-white bg-orange-500 bottom-[4%] left-[2%]">
                  {article.category}
                </p> */}
                </div>
                <div className='flex flex-col gap-y-6 justify-between flex-1 p-6'>
                  <div className='flex-1'>
                    <Link to={article.link} className='block mt-2'>
                      <p className='text-xl font-semibold text-gray-900'>
                        {article.title}
                      </p>
                      <p className='mt-3 text-base text-gray-500'>
                        {article.description}
                      </p>
                    </Link>
                  </div>
                  <div className=''>
                    <Link
                      to={article.link}
                      className='text-base font-medium text-blue-500 hover:text-blue-500'>
                      Read More &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
