import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import "./styles.scss"

function FooterSection() {
  return (
    <>
    <footer className="footer">
    
      <div className=" row">
      <div className="footer-top col-md-4">
        <h5>About Me</h5>
        <p>
          Far far away behind the world mountains,far from the counbtries
          vokalia and consonantia, there live the blind text.
        </p>
      </div>
      <div className="footer-middle col-md-4 ">
        
          <h5>Quick Links</h5>
          
            <p><a href="#aboutus">About Us</a></p>
            <p><a href="#testimonials">Testimonials</a></p>
            <p><a href="#termsofservice"> Terms of Service</a></p>
            <p><a href="#privacy">Privacy</a></p>
            <p><a href="#contactus">Contact Us</a></p>
      
      </div>
        <div className="footer-right col-md-4">
          
          <h5 >Connect</h5>
        <div className="list">
        
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a><br/><br/>
         </div>
      
          <h6>Newsletter</h6><br/>
           <input
        type="text"
         placeholder="Enter your email" className="input-style"/>
          <button className="btn-style">
            Send</button>
          </div>
      
        <div className=" footer-bottom ">
        <p> Copyright &copy; 2025 All rights reserved  | this template is made with ❤️ by colorlib</p>   
        </div>
        
       

    </div>
      
       
       </footer>
    
    
        </>
  );
}

export default FooterSection;
