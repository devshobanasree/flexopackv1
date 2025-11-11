import Image from "../shared/Image";
import ReadMoreButton from "../shared/ReadMoreButton";

export default function AboutBlogCard() {
  return (
    <div className={"grid grid-cols-2 gap-4 rounded-md bg-white shadow-lg"}>
      <div className={"col-span-full aspect-video h-full w-full md:col-span-1"}>
        <Image
          src={
            "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/robot-s-hand-holding-an-artificial-intelligence-computer-processor-unit.jpg"
          }
          alt={"blog-card"}
          width={400}
          height={200}
          className={
            "h-full w-full rounded-none rounded-t-md object-cover md:rounded-s-md md:rounded-t-none"
          }
        />
      </div>

      <div className={"col-span-full grid items-center p-2 md:col-span-1"}>
        <h3 className={"text-xl font-bold md:text-2xl lg:text-3xl"}>
          AI Integrated
        </h3>
        <p
          className={"line-clamp-4 text-xs font-normal xs:text-sm lg:text-base"}
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, quod
          voluptates. Quasi, laborum. Quos, doloremque. Quae, quas. Quos, quod.
          Quisquam, quod. Quo, quod voluptates. Quasi, laborum. Quos,
          doloremque.
        </p>
        <ReadMoreButton href={"/blogs"} />
      </div>
    </div>
  );
}
