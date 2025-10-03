import React from 'react'
import TopNavBar from '../../components/top-navbar';
import "./styles.scss"
import HeroSection from '../../components/hero-section';
import AboutUsSection from '../../components/about-section';
import ServicesSection from '../../components/services-section';
import OurWorksSection from '../../components/ourworks-section';
import OurAchievements from '../../components/ouracheivements-section';
import SeeOurStudioSection from '../../components/seeourstudio-section';
import TestimonialsSection from '../../components/testimonials-section';
import BlogsSection from '../../components/blogs-section';
import FooterSection from '../../components/footer-section';
function HomePage() {
  return (
    <div className=" container  d-flex  justify-content-between top-nav-bar">
        <TopNavBar  className="menu-icon"/>
        <HeroSection />
        <AboutUsSection />
        <ServicesSection />
        <OurWorksSection />
        <OurAchievements />
        <SeeOurStudioSection />
        <TestimonialsSection />
        <BlogsSection />
        <FooterSection />
     </div>
  )
}

export default HomePage;
