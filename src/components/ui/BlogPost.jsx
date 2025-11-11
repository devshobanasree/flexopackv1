import { Link } from "react-router-dom";
import { calcDate, formatTitle } from "../../../utils/helpers";
import Image from "../shared/Image";

const BlogPost = ({ post }) => {
  // console.log(post.id);

  return (
    <div className="grid overflow-hidden rounded-lg bg-white shadow-lg">
      <div className={"aspect-video"}>
        <Image
          src={post.coverImage}
          alt={post.title}
          width={800}
          height={500}
          className="h-full w-full overflow-hidden object-cover"
        />
      </div>
      <div className="p-4">
        <h2 className="mb-2 text-xl font-semibold hover:text-orange-600">
          {post.title}
        </h2>
        <p className="mb-4 text-sm text-gray-600">{calcDate(post.createdAt)}</p>
        <p className="mb-4 line-clamp-4 text-gray-700">{post.description}</p>

        <Link
          to={`/blog/${post.id}/${formatTitle(post.title)}`}
          className="text-orange-500 hover:text-orange-700"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
};

export default BlogPost;
