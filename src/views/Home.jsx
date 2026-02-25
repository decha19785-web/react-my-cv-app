import React from 'react';
import { Link } from 'react-router-dom';
import profile from '../assets/profile.png';
import img1 from '../assets/01.png';
import img2 from '../assets/02.png';
import img3 from '../assets/03.png';
import img4 from '../assets/04.png';
import img5 from '../assets/05.png';
import img6 from '../assets/06.png';
import img7 from '../assets/07.png';
import img8 from '../assets/08.png';
import img9 from '../assets/09.png';




export default function Home() {
  return (
    <>
      {/*ส่วนของ navbar */}

      <div className='flex justify-between p-10 bg-black items-center'>
        <div>
          <span className='text-emerald-300'>{'>'}_</span>
          <span className='text-white text-3xl'>Decha SAU</span>
        </div>
        <div className='flex gap-5 text-white text-lg items-center'>
          <Link to="/"className='text-amber-300'>Home</Link>
          <Link to="/about">About</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/lettalk/contact"
          className='text-white border px-5 py-1 rounded-3xl'>
            Let's talk</Link>
        </div>    
      </div> 
    
    
    
  

{/*ส่วนของ Header และรูปภาพ */}
<div className='flex bg-black'>
  <div className='flex flex-col flex-1 justify-center  pl-50'>
    <span className='text-white text-5xl'>Full Stack Web</span>
    <span className='text-white text-5xl'>Developer !</span>
    <span className='text-white text-sm mt-3'>Hi, I'm Decha SAU. A passionate Full Stack </span>
    <span className='text-white text-sm'>Web Developer based in thailand</span>
  </div>
  <div className='flex-1'>
    <img src={profile} className='rounded-full'/>
  </div>
</div> 


{/*ส่วนของข้อความ My Tech Stack */}
    

<div className='bg-black p-10 flex justify-center'>
  <span className='text-white text-xl'>My Tech Stack</span>
</div>

{/*ส่วนของรการแสดงรูป*/}
<div className=' flex justify-center gap-10 p-10 bg-black'>
  <img src={img1}/>
  <img src={img2}/>
  <img src={img3}/>
  <img src={img4}/>
  <img src={img5}/>
  <img src={img6}/>
  <img src={img7}/>
  <img src={img8}/>
  <img src={img9}/>

</div>

</>
  );
}