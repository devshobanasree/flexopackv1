import { useState } from "react";

const CommentForm = () => {
  // State to manage form inputs
  const [commentData, setCommentData] = useState({
    comment: "",
    name: "",
    email: "",
    website: "",
    saveInfo: false,
  });

  const handleInputChange = (e) => {
    const { id, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    setCommentData({ ...commentData, [id]: val });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(commentData),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      console.log("Comment submitted successfully:", commentData);
    } catch (error) {
      console.error("Error submitting comment:", error);
    }
  };

  return (
    <div className="grid gap-y-4 lg:gap-y-8">
      <div>
        <h2 className="text-2xl font-bold">Leave a Reply</h2>
        <p className="text-gray-600">
          Your email address will not be published. Required fields are marked{" "}
          <span className="text-red-500">*</span>
        </p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="comment"
            className="mb-2 block font-bold text-gray-700"
          >
            Comment <span className="text-red-500">*</span>
          </label>
          <textarea
            id="comment"
            rows="5"
            name={"comment"}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={commentData.comment}
            onChange={handleInputChange}
            required
          ></textarea>
        </div>
        <div className="mb-4">
          <label htmlFor="name" className="mb-2 block font-bold text-gray-700">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name={"name"}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={commentData.name}
            onChange={handleInputChange}
            required
            autoComplete={"given-name"}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="mb-2 block font-bold text-gray-700">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name={"email"}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={commentData.email}
            onChange={handleInputChange}
            required
            autoComplete={"email"}
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="website"
            className="mb-2 block font-bold text-gray-700"
          >
            Website
          </label>
          <input
            type="url"
            id="website"
            name={"website"}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={commentData.website}
            onChange={handleInputChange}
            autoComplete={"off"}
          />
        </div>
        <div className="mb-4">
          <input
            type="checkbox"
            id="saveInfo"
            name={"saveInfo"}
            className="mr-2 leading-tight"
            checked={commentData.saveInfo}
            onChange={handleInputChange}
          />
          <label htmlFor="saveInfo" className="text-gray-700">
            Save my name, email, and website in this browser for the next time I
            comment.
          </label>
        </div>
        <button
          type="submit"
          className="rounded bg-orange-500 px-4 py-2 font-bold text-white hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          Post Comment
        </button>
      </form>
    </div>
  );
};

export default CommentForm;
