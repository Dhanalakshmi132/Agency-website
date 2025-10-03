import React from "react";
import "./styles.scss";

import CustomHeading from "../reusable/custom-heading";
import { FaSearch, FaBullhorn, FaGoogle, FaPenNib } from "react-icons/fa";
const services = [
  {
    icon: <FaSearch />, // React Icons: import { FaSearch } from 'react-icons/fa'
    name: "Web Design",
    description:
      "Improve your website ranking on Google and attract highly relevant organic traffic.",
  },
  {
    icon: <FaBullhorn />, // React Icons: import { FaBullhorn } from 'react-icons/fa'
    name: "Graphic Design",
    description:
      "Engage, grow, and convert your audience across all major social platforms.",
  },
  {
    icon: <FaGoogle />, // React Icons: import { FaGoogle } from 'react-icons/fa'
    name: "Web Apps",
    description:
      "Drive instant traffic with targeted pay-per-click campaigns that deliver measurable results.",
  },
  {
    icon: <FaPenNib />, // React Icons: import { FaPenNib } from 'react-icons/fa'
    name: "Ecommerce",
    description:
      "Create high-quality blogs, videos, and graphics to tell your brand story and attract customers.",
  },
];

function ServicesSection() {
  return (
    <div className="services-section">
      <CustomHeading title="Our Services" /><br/><br/>
      <div className="row mt-4 gap-3">
        {services.map((item) => (
          <div className="col bg-white p-3 service-card">
            <div>{item?.icon}</div>
            <h6>{item?.name}</h6>
            <p>{item?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServicesSection;
