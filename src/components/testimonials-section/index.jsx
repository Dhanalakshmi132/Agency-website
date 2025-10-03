import React from "react";
import "./styles.scss";
import { testimonials } from "../../assets/data/brand";


import CustomHeading from "../reusable/custom-heading";
function TestimonialsSection() {
  return (
    
    <>
    <div className="container  testimonials grid md:grid-cols-3 gap-8">
     <CustomHeading title="Testimonials" /><br/><br/>
     
    
      <div className=" row">
        {testimonials.map((t,index) => (
          <div key={index} className="col">
              <img src={t.image} alt={t.name} className="image-style "/>
                <p >{t.review}</p>
              <small>-{t.name}</small>
              
              </div>
        ))}
        </div>
        </div>
    
    
      </>
        
  );
}

export default TestimonialsSection;
