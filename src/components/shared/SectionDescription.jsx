export default function SectionDescription({ children }) {
  return (
    <h4
      className={
        "text-sm font-normal leading-relaxed tracking-tight md:text-base lg:text-lg"
      }
    >
      {children}
    </h4>
  );
}
