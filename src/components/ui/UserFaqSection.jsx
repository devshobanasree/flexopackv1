import ClientsCounter from '../shared/ClientsCounter';
import FaqAccordion from '../shared/FaqAccordion';
import Image from '../shared/Image';
import SectionDescription from '../shared/SectionDescription';
import SectionHeading from '../shared/SectionHeading';
import SectionHedingsWrapper from '../shared/SectionHedingsWrapper';
import SectionSubHeading from '../shared/SectionSubHeading';
import SectionWrapper from '../shared/SectionWrapper';

export default function UserFaqSection() {
  return (
    <SectionWrapper>
      <div className='grid grid-cols-1 items-center md:grid-cols-2 gap-x-8'>
        <div className='grid gap-y-4'>
          <SectionHedingsWrapper>
            <SectionSubHeading>User FAQ</SectionSubHeading>
            <SectionHeading>
              Answering all Your Need with Robot and Machine
            </SectionHeading>
            <SectionDescription>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </SectionDescription>
          </SectionHedingsWrapper>

          {/* Accordion */}
          <FaqAccordion />

          <div className={''}>
            <button className='block px-6 py-3 mt-6 font-semibold text-white bg-orange-500'>
              Learn More
            </button>
          </div>
        </div>

        <div className='relative'>
          <div className='aspect-square'>
            <Image
              src='/faq-cover.jpg'
              alt='faq-cover'
              width={1110}
              height={1388}
              className='object-cover w-full h-full'
            />
          </div>
          <div className={'absolute right-4 bottom-0'}>
            <ClientsCounter />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
