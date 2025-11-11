import SectionWrapper from "src/components/shared/SectionWrapper";
import { blogPosts } from "../../constants";
import SectionBanner from "../components/shared/SectionBanner";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import BlogPost from "../components/ui/BlogPost";
import PostSide from "../components/ui/PostSide";

export default function BlogsPage() {
  return (
    <section>
      <SectionBanner
        imageUrl={"/blogs-banner-bg.jpg"}
        bannerHeading={"Our Blogs"}
      >
        <SectionBannerOverlay />
      </SectionBanner>

      <SectionWrapper>
        <div
          className={
            "my-16 grid grid-cols-1 md:grid-cols-12 md:space-x-8 lg:grid-cols-10 xl:grid-cols-8"
          }
        >
          <div
            className={
              "col-span-full space-y-4 md:col-start-2 md:col-end-8 md:space-y-6 lg:col-start-2 lg:col-end-7 lg:space-y-12 xl:col-start-2 xl:col-end-6"
            }
          >
            {blogPosts.map((post) => (
              <div key={post.id} className={""}>
                <BlogPost post={post} />
              </div>
            ))}
            <button className="mt-6 block bg-orange-500 px-6 py-3 font-semibold text-white">
              Know More
            </button>
          </div>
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
  );
}

/* <div className="grid grid-cols-8 gap-4">
  <div className="col-span-full lg:col-span-6">
    {blogPosts.map((post) => (
      <div key={post.id}>
        <BlogPost post={post} />
      </div>
    ))}
    <button className="mt-6 block bg-orange-500 px-6 py-3 font-semibold text-white">
      Know More
    </button>
  </div>
  <PostSide />
</div> */
