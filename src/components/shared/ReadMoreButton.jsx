import { Link } from "react-router-dom";

export default function ReadMoreButton({ href }) {
  return (
    <Link
      to={href ? href : "/blog/ai-integrated"}
      className={"text-xs font-medium text-orange-500 xs:text-sm lg:text-base"}
    >
      Read more &rarr;
    </Link>
  );
}
