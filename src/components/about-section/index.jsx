import React from "react";
import "./styles.scss";
import { expertise } from "../../assets/data/brand";
import aboutusImage from "../../assets/images/aboutusimage.jpg";
import ProgressBar from "../reusable/progress-bar";
function AboutUsSection() {
  return (
    <div className="about-us-section ">
      
        <div className="row">
          <div className="col-md-4">
            <h4>About Us</h4>
            {expertise.description}
          </div>
          <div className="col-md-4 middle">
            <img src={aboutusImage} className="fluid"alt=""/>
          </div>
          <div className="col-md-4 right">
            <h4>{expertise.heading}</h4>
            {/*expertise-bar*/}
            {expertise.skills.map((expert) =>(
            <ProgressBar item={expert} />))}
          </div>
        </div>
      
    </div>
  );
}

export default AboutUsSection;
