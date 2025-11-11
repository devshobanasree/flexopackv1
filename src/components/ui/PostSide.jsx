import { FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { blogPosts } from "../../../constants";
import ContactSlide from "./ContactSlide";
import RecentPosts from "./RecentPosts";

export default function PostSide() {
  const categories = blogPosts.map((post) => post.category);

  return (
    <div className="flex flex-col items-center">
      <div className="">
        <RecentPosts />
        <section className="mt-4 shadow-md">
          <div className="bg-white p-4 shadow-md">
            <h2 className="mb-4 text-xl font-bold text-orange-600">
              Categories
            </h2>
            <ul>
              {categories.map((category, index) => (
                <li key={index} className="mb-2 flex items-center">
                  <span className="mr-2 font-bold text-orange-600">
                    <FaChevronRight className="m-1" />
                  </span>
                  <Link
                    to="#"
                    className="font-bold text-gray-700 hover:text-gray-900"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactSlide />
      </div>
    </div>
  );
}
