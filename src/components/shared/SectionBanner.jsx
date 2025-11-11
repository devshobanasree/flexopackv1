import BreadCrumbs from './BreadCrumbs';
import Image from './Image';
import SectionBannerHeading from './SectionBannerHeading';

export default function SectionBanner({ imageUrl, bannerHeading, children }) {
  return (
    <div className={'aspect-[20/9] md:aspect-[24/9] lg:aspect-[30/9] relative'}>
      <Image
        src={imageUrl}
        alt={`${bannerHeading}-Banner`}
        width={1920}
        height={500}
        className={'object-cover w-full h-full'}
      />
      {children}
      <div className={'absolute top-0 left-0 w-full h-full'}>
        <div
          className={
            'grid content-center justify-items-center gap-y-2 lg:gap-y-4 h-full'
          }>
          <BreadCrumbs />
          <SectionBannerHeading bannerHeading={bannerHeading} />
        </div>
      </div>
    </div>
  );
}
