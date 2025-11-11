export default function SectionWrapper({ children }) {
  return (
    <div className={"mx-auto max-w-[85rem] xs:px-4 sm:px-6 2xl:px-0"}>
      {children}
    </div>
  );
}
