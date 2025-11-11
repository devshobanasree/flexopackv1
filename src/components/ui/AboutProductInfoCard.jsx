import Image from "../shared/Image";
import ReadMoreButton from "../shared/ReadMoreButton";

export default function AboutProductInfoCard({ imageUrl, title, description }) {
  return (
    <div
      className={
        "relative col-span-full aspect-square h-full w-full overflow-hidden rounded-lg bg-white shadow-xl sm:col-span-1"
      }
    >
      <Image
        src={imageUrl}
        alt={`product-info-card-${title}`}
        width={500}
        height={500}
        className={"h-full w-full object-cover"}
      />
      <div className={"absolute bottom-0 w-full bg-white p-4"}>
        <h3 className={"text-sm font-semibold md:text-xl lg:text-2xl"}>
          {title}
        </h3>
        <p className={"line-clamp-2 text-sm font-normal lg:text-base"}>
          {description}
        </p>
        <ReadMoreButton href={"#"} />
      </div>
    </div>
  );
}
