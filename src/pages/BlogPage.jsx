import { FaFolderOpen, FaUserCircle } from "react-icons/fa";
import { FaCalendar, FaFacebookF, FaHeart, FaWhatsapp } from "react-icons/fa6";
import { useLoaderData, useParams } from "react-router-dom";
import { blogPosts } from "../../constants";
import { calcDate } from "../../utils/helpers";
import Divider from "../components/shared/Divider";
import Image from "../components/shared/Image";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import SectionWrapper from "../components/shared/SectionWrapper";
import CommentForm from "../components/ui/CommentForm";
import PostSide from "../components/ui/PostSide";

export default function BlogPage() {
  const { id, title } = useParams();

  const data = useLoaderData();
  console.log("data", data);

  const blogPost = blogPosts.find((post) => post.id === id);

  return (
    <main>
      <section>
        <div className={"relative"}>
          <div className={"aspect-[20/9] md:aspect-[24/9] lg:aspect-[30/9]"}>
            <Image
              src={"/blog-banner.jpg"}
              alt={"blog-page-banner"}
              width={2000}
              height={1265}
              className={"h-full w-full object-cover"}
            />
          </div>

          <SectionBannerOverlay />
          <SectionWrapper>
            <div
              className={
                "absolute left-0 top-0 grid h-full w-full content-center justify-items-center gap-y-4 px-4 lg:px-0"
              }
            >
              <h1
                className={
                  "text-center text-2xl font-bold capitalize text-white sm:text-3xl md:text-4xl lg:text-5xl"
                }
              >
                {title}
              </h1>

              <div className={"flex items-center gap-x-4"}>
                <div className={"inline-flex items-center gap-x-2"}>
                  <span>
                    <FaUserCircle className="size-4 fill-blue-500" />
                  </span>
                  <span className={"text-white"}>{blogPost.user}</span>
                </div>
                <div className={"inline-flex items-center gap-x-2"}>
                  <span>
                    <FaCalendar className="size-4 fill-blue-500" />
                  </span>
                  <span className={"text-white"}>
                    {calcDate(blogPost.createdAt)}
                  </span>
                </div>
                <div className={"inline-flex items-center gap-x-2"}>
                  <span>
                    <FaFolderOpen className="size-4 fill-blue-500" />
                  </span>
                  <span className={"text-white"}>{blogPost.category}</span>
                </div>
              </div>
            </div>
          </SectionWrapper>
        </div>
      </section>
      <section className="">
        <SectionWrapper>
          <div className="my-16 grid grid-cols-1 gap-y-8 md:grid-cols-12 md:space-x-8 lg:grid-cols-10 xl:grid-cols-8">
            {/* Left side */}
            <div
              className={
                "col-span-full space-y-4 md:col-start-2 md:col-end-8 md:space-y-6 lg:col-start-2 lg:col-end-7 lg:space-y-12 xl:col-start-2 xl:col-end-6"
              }
            >
              <div className="grid gap-y-4 lg:gap-y-8">
                <div className={"aspect-[2/1]"}>
                  <Image
                    src={blogPost.coverImage}
                    alt={blogPost.title}
                    className="h-full w-full rounded-md object-cover"
                    width={1024}
                    height={1024}
                  />
                </div>
                <h2 className="text-3xl font-bold text-orange-600">
                  {blogPost.title}
                </h2>
                <p className="justify-self-start rounded-full bg-blue-500 px-2 text-sm text-white">
                  {calcDate(blogPost.createdAt)}
                </p>

                <h3 className="">{blogPost.description.split("@")[0]}</h3>

                <div
                  className={
                    "flex w-full flex-wrap items-center gap-4 md:flex-nowrap"
                  }
                >
                  <div className={"aspect-video"}>
                    <Image
                      src={blogPost.postImage1}
                      alt={"post-image-1"}
                      className="h-full w-full rounded-md object-cover"
                      width={670}
                      height={450}
                    />
                  </div>
                  <div className={"aspect-video"}>
                    <Image
                      src={blogPost.postImage2}
                      alt={"post-image-2"}
                      className="h-full w-full rounded-md object-cover"
                      width={670}
                      height={450}
                    />
                  </div>
                </div>

                <h3 className="">{blogPost.description.split("@")[1]}</h3>

                <div
                  className={
                    "flex flex-wrap items-center justify-between md:flex-nowrap"
                  }
                >
                  <div>
                    {blogPost.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="mr-2 inline-block rounded-full bg-blue-500 px-2 py-1 text-sm text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    className={
                      "flex items-center justify-between gap-x-2 text-sm font-medium"
                    }
                  >
                    Share This:
                    <div className={"flex cursor-pointer gap-x-2"}>
                      <FaFacebookF className="size-6 text-blue-500 hover:shadow-md" />
                      <FaWhatsapp className="size-6 text-green-500 hover:shadow-md" />
                      <FaHeart className="size-6 text-red-500 hover:shadow-md" />
                    </div>
                  </div>
                </div>

                <Divider />
                <CommentForm />
              </div>
            </div>

            {/* Right side */}
            <div
              className={
                "md:col-start-8 md:col-end-12 lg:col-start-7 lg:col-end-10 xl:col-start-6 xl:col-end-8"
              }
            >
              <PostSide />
            </div>
          </div>
        </SectionWrapper>
      </section>
    </main>
  );
}
