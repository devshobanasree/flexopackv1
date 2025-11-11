export default function TestimonialCard({ testimonial }) {
  return (
    <div className="relative mx-12 grid aspect-video h-full w-full flex-col items-center justify-items-center rounded-md bg-stone-100 p-4 shadow-md lg:mx-0">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        fill="currentColor"
        className="absolute left-2 top-2 h-12 w-12 text-gray-300"
      >
        <path d="M232,246.857V16H16V416H54.4ZM48,48H200V233.143L48,377.905Z"></path>
        <path d="M280,416h38.4L496,246.857V16H280ZM312,48H464V233.143L312,377.905Z"></path>
      </svg>
      <p className="px-6 py-1 text-sm italic lg:text-base">
        {testimonial.message}
      </p>

      {/* <div className="relative text-center">
      </div> */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        fill="currentColor"
        className="absolute bottom-0 right-2 h-12 w-12 text-gray-300"
      >
        <path d="M280,185.143V416H496V16H457.6ZM464,384H312V198.857L464,54.1Z"></path>
        <path d="M232,16H193.6L16,185.143V416H232ZM200,384H48V198.857L200,54.1Z"></path>
      </svg>
      <div>
        <span className="my-2 block h-1 w-16 rounded-lg bg-blue-600"></span>
        <p className={"text-xs"}>{testimonial.userName}</p>
      </div>
    </div>
  );
}
