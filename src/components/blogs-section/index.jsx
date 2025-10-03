import React from "react";
import "./styles.scss";
import { blogPosts } from "../../assets/data/brand";
import CustomHeading from "../reusable/custom-heading";


function BlogsSection() {
  return (
    <div className="blogs-section ">
     
       
        <div className="row ">
           <CustomHeading title="Blog" />
          {blogPosts.map((item) => ( 
            <div className="col "  >
          
             <img src={item?.image} alt={item?.title}/>
            
              <h6>{item?.title}</h6>
              
              <p>{item?.date}  by <span style={{color:"green"}}> Admin</span></p>
              <small>{item?.excerpt}</small>
            </div>
          ))}
        </div>
      </div>
  
  );
}

export default BlogsSection;
