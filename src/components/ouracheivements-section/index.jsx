import React from 'react'
import  "./styles.scss"
import { FaSmileBeam,FaCoffee,FaCode,FaCheckCircle } from 'react-icons/fa';
 const funFacts = [
    {
      icon: <FaSmileBeam/>, // import { FaSmileBeam } from 'react-icons/fa'
      name: "Happy Clients",
      count: 83,
  
    },
    {
      icon: <FaCoffee/>, // import { FaCoffee } from 'react-icons/fa'
      name: "Cups of Coffee",
      count: 3892,
    
    },
    {
      icon: <FaCode/>, // import { FaCode } from 'react-icons/fa'
      name: "Lines of Code",
      count: 3923892,
    
    },
    {
      icon: <FaCheckCircle/>, // import { FaCheckCircle } from 'react-icons/fa'
      name: "Projects Finished",
      count: 3892,
  
    },
  ];


function OurAchievements() {

  return (
    <section className='funFacts-section'>
    <div className="funFacts-container row">
        {funFacts.map((item,index) => (
            <div className='col   mt-4 gap-3' key={index}>
                   <div className='icon'>{item.icon} 
                   {item.count}<br/>
                    <small>{item.name}</small>
                      </div>      
                </div>
      ))}
      </div>
      </section>
  );
};

export default OurAchievements;
