import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function ContactSocialLinks() {
  return (
    <div className="">
      <h5 className="text-lg font-semibold">Follow Our Social Media</h5>
      <div className="flex space-x-4">
        <Link to={"#"} className="bg-black p-2 hover:bg-blue-600">
          <FaFacebookF className="size-4 cursor-pointer text-3xl text-white lg:size-5" />
        </Link>
        <Link to={"#"} className="bg-black p-2 hover:bg-blue-400">
          <FaTwitter className="size-4 cursor-pointer text-3xl text-white lg:size-5" />
        </Link>
        <Link to={"#"} className="bg-black p-2 hover:bg-pink-600">
          <FaInstagram className="size-4 cursor-pointer text-3xl text-white lg:size-5" />
        </Link>
        <Link to={"#"} className="bg-black p-2 hover:bg-blue-700">
          <FaLinkedinIn className="size-4 cursor-pointer text-3xl text-white lg:size-5" />
        </Link>
        <Link to={"#"} className="bg-black p-2 hover:bg-red-600">
          <FaYoutube className="size-4 cursor-pointer text-3xl text-white lg:size-5" />
        </Link>
      </div>
    </div>
  );
}
