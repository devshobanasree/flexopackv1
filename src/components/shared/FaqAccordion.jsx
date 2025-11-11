import { useState } from 'react';
import { faqs } from '../../../constants';

export default function FaqAccordion() {
  const [faqOpen, setFaqOpen] = useState(null);

  const toggleFAQ = (index) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  return (
    <div>
      {faqs.map((faq, index) => (
        <div key={index} className='mb-2'>
          <button
            onClick={() => toggleFAQ(index)}
            className='flex items-center justify-between w-full px-4 py-3 text-left bg-white border border-black focus:bg-black focus:text-white'>
            <span>{faq.question}</span>
            <span>{faqOpen === index ? '\u25B2' : '\u25BC'}</span>
          </button>
          {faqOpen === index && (
            <div className='p-4 mt-2'>
              <p className='text-gray-700'>{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
