import React from 'react'

function ProfileCard({img, name, firstname, role, twitter, linkedin,youtube, contactLink}) {
  return (
   
   
   <div className='profilecardbox'>
   
             <div className='profileImgbox'>
                 <img src={img} alt="" />
             </div><br />
   
             <h3>{name}</h3>
             <p>{role}</p><br />
   
             <ul className='socialcon'>
               <li>T</li>
               <li>L</li>
               <li>Y</li>
             </ul>
             <a href=""className='contactbtn'>Contact {firstname}</a>
           </div>
   
  )
}

export default ProfileCard