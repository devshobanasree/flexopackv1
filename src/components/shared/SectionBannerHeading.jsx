export default function SectionBannerHeading({ bannerHeading }) {
  return (
    <h1
      className={
        'text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-200'
      }>
      {bannerHeading}
    </h1>
  );
}
