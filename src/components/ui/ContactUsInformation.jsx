import { FaBuilding, FaClock, FaEnvelope, FaPhone } from "react-icons/fa6";

import Divider from "../shared/Divider";
import SectionDescription from "../shared/SectionDescription";
import SectionHeading from "../shared/SectionHeading";
import SectionHedingsWrapper from "../shared/SectionHedingsWrapper";
import SectionSubHeading from "../shared/SectionSubHeading";
import ContactInfoCard from "./ContactInfoCard";
import ContactSocialLinks from "./ContactSocialLinks";

export default function ContactUsInformation() {
  return (
    <div className={"col-span-full grid gap-y-4 p-8 lg:col-span-1"}>
      <SectionHedingsWrapper>
        <SectionSubHeading>Get In Touch</SectionSubHeading>
        <SectionHeading>Contact Us Now</SectionHeading>
        <SectionDescription>
          We are here to help you. If you have any questions or need any
          assistance, feel free to contact us.
        </SectionDescription>
      </SectionHedingsWrapper>

      <Divider />

      <div className={"grid grid-cols-2 gap-4"}>
        <ContactInfoCard
          title={"Head Office"}
          content={
            "Plot no - 84 , jeevan nagar Wazirpur HUDA Road Greater Faridabad - 121002, Haryana, India"
          }
        >
          <FaBuilding className="bg-orange-500 p-2 text-5xl text-white" />
        </ContactInfoCard>
        <ContactInfoCard
          title={"Work Hours"}
          content={"Mon - Sat: 9:00 AM - 6:00 PM"}
        >
          <FaClock className="bg-orange-500 p-2 text-5xl text-white" />
        </ContactInfoCard>
        <ContactInfoCard title={"Call Us Now"} content={"+91 9643307564"}>
          <FaPhone className="bg-orange-500 p-2 text-5xl text-white" />
        </ContactInfoCard>
        <ContactInfoCard title={"Email Address"} content={"info@flexopack.in"}>
          <FaEnvelope className="bg-orange-500 p-2 text-5xl text-white" />
        </ContactInfoCard>
      </div>

      <Divider />
      <ContactSocialLinks />
    </div>
  );
}
