import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaXTwitter,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className={"bg-slate-100 py-4"}>
      <div
        className={
          "mx-auto flex max-w-[85rem] items-center justify-between gap-x-2 px-2"
        }
      >
        <div className={"flex items-center gap-x-2"}>
          <p className={"flex items-center gap-x-2 text-sm font-normal"}>
            <span>
              <FaPhone className={"size-4 text-blue-500 lg:size-6"} />
            </span>
            <span>Need Free Consultation</span>
          </p>

          <Link
            to={"/contact-us"}
            className={
              "text-sm font-medium text-stone-800 hover:text-blue-500 hover:underline"
            }
          >
            Contact Us Now
          </Link>
        </div>

        <div className={"flex items-center gap-x-2"}>
          <FaFacebookF className={"size-4 text-blue-500"} />
          <FaXTwitter className={"size-4 text-blue-500"} />
          <FaLinkedinIn className={"size-4 text-blue-500"} />
          <FaInstagram className={"size-4 text-blue-500"} />
        </div>
      </div>
    </header>
  );
}
