import Image from "../shared/Image";
import ReadMoreButton from "../shared/ReadMoreButton";
import SectionWrapper from "../shared/SectionWrapper";

const ourServices = [
  {
    id: crypto.randomUUID(),
    title: "Robot Installation",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
    href: "#",
    icon: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/worker.png",
  },
  {
    id: crypto.randomUUID(),
    title: "Industry Robot",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
    href: "#",
    icon: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/Conveyor.png",
  },
  {
    id: crypto.randomUUID(),
    title: "IOT Integration",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
    href: "#",
    icon: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/Monitoring.png",
  },
  {
    id: crypto.randomUUID(),
    title: "Robot Resource",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
    href: "#",
    icon: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/Artboard-22.png",
  },
  {
    id: crypto.randomUUID(),
    title: "Robotic Training",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
    href: "#",
    icon: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/Artboard-25.png",
  },
];

export default function OurServices() {
  return (
    <section>
      <SectionWrapper>
        <div
          className={
            "grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3"
          }
        >
          <div
            className={
              "grid content-center gap-y-4 rounded-lg p-8 shadow-lg ring-1 ring-blue-600"
            }
          >
            <h3
              className={
                "text-sm font-semibold text-blue-500 md:text-base lg:text-lg"
              }
            >
              Our Services
            </h3>
            <h2
              className={
                "text-lg font-bold xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
              }
            >
              The Best System Services
            </h2>
            <p
              className={
                "text-base font-normal leading-tight tracking-tight md:text-xl md:font-medium"
              }
            >
              We provide the best quality products to our customers including a
              High-Speed Servo Cup Filler Machine, Pneumatic Collar Type Packing
              Machine With Multihead Load Cell, and more
            </p>

            <div>
              <ReadMoreButton href={"#"}>
                All Services <span>→</span>
              </ReadMoreButton>
            </div>
          </div>

          {ourServices.map((service) => (
            <div
              key={service.id}
              className={
                "grid items-center gap-y-4 rounded-lg p-8 shadow-lg ring-1 ring-blue-600"
              }
            >
              <div className={"size-6 sm:size-10 md:size-12 lg:size-16"}>
                <Image
                  src={service.icon}
                  alt={service.title}
                  height={50}
                  width={50}
                  className={"h-full w-full object-cover"}
                />
              </div>
              <h2
                className={
                  "text-lg font-bold xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
                }
              >
                {service.title}
              </h2>
              <p
                className={
                  "text-base font-normal leading-tight tracking-tight md:text-xl md:font-medium"
                }
              >
                {service.description}
              </p>
              <ReadMoreButton href={service.href}>
                Read More <span>→</span>
              </ReadMoreButton>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
