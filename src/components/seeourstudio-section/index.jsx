import React from "react";
import "./styles.scss";
import CustomHeading from "../reusable/custom-heading";
import YouTube from "react-youtube";


function SeeOurStudioSection() {
  const opts = {
    height:"390",
    width:"640",
    PlayerVars:{
      autoplay:1,
      controls:1,
    },

  };
{/*} const onReady = (event) => {
    event.target.pauseVideo();
  };*/}
  return (
  
      <div >
       <CustomHeading title="see Our Studio"/><br/><br/>
       <YouTube videoId="ZB4nYo00tK8" opts={opts} />
       
      {/*} <iframe 
       width="560"
       height="315"
       src="https://www.youtube.com/watch?v=ZB4nYo00tK8&pp=ygUYdmFtc2hpIGNyZWF0ZXMgaW4gdGVsdWd10gcJCbIJAYcqIYzv"
       title="YouTube Video"
       frameBorder="0"
       allow="accelerometer; autoplay;clipboard-write; encrypted-media;gyroscope; picture-in-picture"
       allowFullScreen></iframe>
        {/*<YouTube videoId="https://youtu.be/ZB4nYo00tK8" opts={opts} onReady={onReady} />*/}
   
      </div> 
  
  );
}

export default SeeOurStudioSection;
