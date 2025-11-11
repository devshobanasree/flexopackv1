export default function SectionHeading({ children }) {
  return (
    <h2
      className={
        "text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl"
      }
    >
      {children}
    </h2>
  );
}
