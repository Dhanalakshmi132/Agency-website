import React from 'react'
import "./reusablestyles.scss";

function ProgressBar({item}) {
    const  width =item.percentage+"%";
  return (

       <div className='mb-2'>
            <div className="d-flex  justify-content-between">
              <span>{item.name}</span>
              <span>{item?.percentage}%</span>

              </div>
              <div className="bar">
                <div className={`active`} style={{width:width}}></div>
              </div>
    </div>
  )
}

export default ProgressBar;
