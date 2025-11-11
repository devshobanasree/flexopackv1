function ContactSlide(props) {
  return (
    <section className='mt-4 section-background'>
      <div className='p-4 mb-6 text-white shadow-md section-content bg-[#00091D] opacity-[78%]'>
        <h2 className='mb-4 text-xl font-semibold text-orange-600'>
          Have Any Question?
        </h2>
        <p className='mb-4'>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore.
        </p>
        <p className='mb-2'>
          <span role='img' aria-label='phone'>
            📞
          </span>{' '}
          (021) 4582 - 3695
        </p>
        <p>
          <span role='img' aria-label='email'>
            ✉️
          </span>{' '}
          support@domain.com
        </p>
      </div>
    </section>
  );
}

export default ContactSlide;
