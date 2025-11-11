import { Link } from "react-router-dom";
import { blogPosts } from "../../../constants";
import { formatTitle } from "../../../utils/helpers";

export default function RecentPosts() {
  return (
    <div className="mb-6 bg-white p-4 shadow-md">
      <h2 className="mb-4 text-lg font-bold text-orange-600">Recent Posts</h2>
      {blogPosts.map((post, index) => (
        <div key={index} className="mb-4">
          <Link
            to={`/blog/${post.id}/${formatTitle(post.title)}`}
            className="text-md font-semibold text-black hover:text-orange-500"
          >
            {post.title}
          </Link>
          <p className="text-sm font-semibold text-gray-600">{post.date}</p>
        </div>
      ))}
    </div>
  );
}
