import React, { useEffect, useState } from "react";

//id ,size , x , y, opecity, animation
//id ,size , x , y, delay, animationduration


const StarBackground = () => {
  const [Star, setStar] = useState([]);
  const [Meteors, setMeteors] = useState([])

  useEffect(() => {
    genrateStars();
    genrateMeteors();

    const handleresize = () =>{
        genrateStars();
    }
    window.addEventListener("resize",handleresize)
    return () => window.removeEventListener("resize",handleresize)

  }, []);

  const genrateStars = () => {
    const numberofstars = Math.floor((window.innerWidth * window.innerHeight) / 10000);

    const newStars = [];
    for (let i = 0; i <= numberofstars; i++) {
      newStars.push({
        id: i,
        size: Math.random() * 3 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.5,
        animationDuration: Math.random() * 4 + 2,
      });
    }
    setStar(newStars);
  };

  const genrateMeteors = () => {
    const numberOfMeteors = 4
    const newMeteors = [];
    for (let i = 0; i <= numberOfMeteors; i++) {
      newMeteors.push({
        id: i,
        size: Math.random() * 2 + 1,
        x: Math.random() * 20,
        y: Math.random() * 100,
        delay:Math.random() *15,
        animationDuration: Math.random() * 3 + 3,
      });
    }
    setMeteors(newMeteors);
  };


  return <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    {Star.map((Star)=>(
      <div key={Star.id} className="star animate-pulse-subtle " style={{
        width:Star.size+"px" ,
        height:Star.size+"px" ,
        left:Star.y+"%" ,
        top:Star.x+"%" ,
        opacity:Star.opacity ,
        animationDuration:Star.animationDuration+ "s" ,

      }}/>
    ))}

    {Meteors.map((Meteor)=>(
      <div key={Meteor.id} className="meteor animate-meteor " style={{
        width:Meteor.size*50 +"px" ,
        height:Meteor.size+"px" ,
        left:Meteor.y+"%" ,
        top:Meteor.x+"%" ,
        animationDelay:Meteor.delay ,
        animationDuration:Meteor.animationDuration+ "s" ,
 
      }}/>
    ))}
  </div>;
};

export default StarBackground;
