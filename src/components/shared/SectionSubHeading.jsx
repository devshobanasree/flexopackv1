export default function SectionSubHeading({ children }) {
  return (
    <h3
      className={'text-sm sm:text-base lg:text-lg text-orange-500 font-medium'}>
      {children}
    </h3>
  );
}
