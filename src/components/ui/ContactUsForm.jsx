import { useState } from "react";

export default function ContactUsForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("  ", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        console.log("Form submitted successfully");
      } else {
        console.log("Form submission failed");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className={"col-span-full rounded-lg p-8 shadow-md lg:col-span-1"}>
      <form className="grid gap-y-4" onSubmit={handleSubmit}>
        <div className={"mb-1"}>
          <label htmlFor="fullName" className={"text-sm font-medium"}>
            Full Name
          </label>
          <input
            name="fullName"
            id={"fullName"}
            type="text"
            placeholder="Your Name"
            autoComplete={"off"}
            className="w-full rounded border border-gray-300 p-3"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className={"mb-1"}>
          <label htmlFor="email" className={"text-sm font-medium"}>
            Email
          </label>
          <input
            name="email"
            id={"email"}
            type="email"
            placeholder="Your Email"
            autoComplete={"off"}
            className="w-full rounded border border-gray-300 p-3"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className={"mb-1"}>
          <label htmlFor="subject" className={"text-sm font-medium"}>
            Subject
          </label>
          <input
            name="subject"
            id={"subject"}
            type="text"
            placeholder="Your Subject"
            autoComplete={"off"}
            className="w-full rounded border border-gray-300 p-3"
            value={formData.subject}
            onChange={handleChange}
          />
        </div>
        <div className={"mb-1"}>
          <label htmlFor="message" className={"text-sm font-medium"}>
            Message
          </label>
          <textarea
            name="message"
            id={"message"}
            placeholder="Your Message"
            className="w-full rounded border border-gray-300 p-3"
            rows="4"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full rounded bg-orange-500 p-3 text-white transition duration-300 hover:bg-orange-600"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
