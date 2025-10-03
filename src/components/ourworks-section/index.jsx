import React from "react";
import "./styles.scss";
import { expertise } from "../../assets/data/brand";
import Img1 from "../../assets/images/Img1.jpg";
import Img2 from "../../assets/images/Img2.jpg";
import Img3 from "../../assets/images/Img3.jpg";
import Img4 from "../../assets/images/Img4.webp";
import Img5 from "../../assets/images/Img5.jpg";
import Img6 from "../../assets/images/Img6.jpg";
import CustomHeading from "../reusable/custom-heading";

function OurWorksSection() {
  return (
    <div className="ourworks-section ">
      <div className="container">
        <CustomHeading title="Our Works" />
        <div className="image-grid">
          <img src={Img1} alt="Img 1" />
          <img src={Img2} alt="Img 2" />
          <img src={Img3} alt="Img 3" />
          <img src={Img4} alt="Img 4" />
          <img src={Img5} alt="Img 5" />
          <img src={Img6} alt="Img 6" />
        </div>
      </div>
    </div>
  );
}

export default OurWorksSection;
