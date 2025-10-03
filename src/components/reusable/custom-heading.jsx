import React from 'react'
import "./reusablestyles.scss"

function CustomHeading({title=""}) {
  return (
    <div className='custom-heading '>
        <h2>{title}</h2>
      <div className="heading-border-top"></div>
       <div className="heading-border"></div>
    </div>
  )
}

export default CustomHeading
