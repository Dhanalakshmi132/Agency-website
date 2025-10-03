import React, { useState } from "react";
import { FiAlignCenter } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import "./styles.scss"

function TopNavBar() {
  const[isActive,setIsActive] =useState(false);
  const toggleMenu = () =>{
    setIsActive(!isActive);
  }
  return (
    <div className=" d-flex  top-nav-bar">
      <span>DIGITAL-MARKETING</span>
      <button onClick={toggleMenu} className="open-nav">
      <FiAlignCenter className="menu-icon d-block" />
      
      </button>
      
      
      {/*menu*/}
      <div className={`side-menu d-block ${ isActive ?"active-nav":""}`}>
        <button className="close-icon" onClick={toggleMenu}>
        <MdClose  size={20}/>
      </button>
        <div>
          <span>Home</span>
        </div>
        <div>
          <span>About</span>
        </div>
        <div>
          <span>Contact</span>
        </div>
        <div>
          <span>Services</span>
        </div>
        <div>
          <span>Our Work</span>
        </div>
        <div>
          <span>Our Tesimonials</span>
        </div>
      </div>
    </div>
  );
}

export default TopNavBar;
