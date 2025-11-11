import { Link } from "react-router-dom";
import Image from "../shared/Image";
import SectionDescription from "../shared/SectionDescription";
import SectionHeading from "../shared/SectionHeading";
import SectionHedingsWrapper from "../shared/SectionHedingsWrapper";
import SectionSubHeading from "../shared/SectionSubHeading";
import SectionWrapper from "../shared/SectionWrapper";

export default function WhoWeAre() {
  return (
    <section>
      <div className={"bg-gray-900"}>
        <SectionWrapper>
          <div className={"grid grid-cols-1 md:grid-cols-2"}>
            <div className={"grid items-center p-4 md:p-6 lg:p-12"}>
              <SectionHedingsWrapper>
                <SectionSubHeading>Who We Are</SectionSubHeading>
                <SectionHeading>
                  <span className={"text-white"}>
                    The One Stop Solution for Your Industries
                  </span>
                </SectionHeading>
                <SectionDescription>
                  <span className={"text-white"}>
                    Utilizing the best-in-class metal alloys and
                    state-of-the-art infrastructural facilities, our company
                    delivers Auger Filler Machine, Namkeen Packing Machine,
                    Snacks Packing Machine, Gulab Jamun Ball Making Machine,
                    Liquid Packing Machine and many more.
                  </span>
                </SectionDescription>
              </SectionHedingsWrapper>

              <div className={"grid gap-y-4"}>
                <ProgressBar title={"Saving You Time"} percentage={84} />
                <ProgressBar title={"Trusted Company"} percentage={90} />
              </div>

              <ul className="mb-8 list-none space-y-2">
                <li className="flex items-center text-white">
                  <span className="mr-2 font-bold text-blue-500">✔</span>{" "}
                  Constant Improvement
                </li>
                <li className="flex items-center text-white">
                  <span className="mr-2 font-bold text-blue-500">✔</span>{" "}
                  Commitment to Customers
                </li>
                <li className="flex items-center text-white">
                  <span className="mr-2 font-bold text-blue-500">✔</span> Best
                  Quality You Can Get
                </li>
              </ul>

              <div className="">
                <Link
                  to="/products"
                  className="okshadow bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
                >
                  View Products
                </Link>
              </div>
            </div>

            <div className="aspect-square h-full w-full">
              <Image
                src="https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/female-engineers-working-in-industry-factory-.jpg"
                alt="BackgroundImage"
                width={600}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}

function ProgressBar({ title, percentage }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-white">
        <span>{title}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-2.5 w-full bg-gray-700">
        <div
          className="h-2.5 bg-blue-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
