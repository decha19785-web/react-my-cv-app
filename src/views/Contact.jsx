import React from 'react';
import { Link } from 'react-router-dom';
import img15 from './../assets/15.png'
import img16 from './../assets/16.png'
import img17 from './../assets/17.png'


export default function Contact() {
  return (
    <>
         {/*ส่วนของ navbar */}

      <div className='flex justify-between p-10 bg-black items-center'>
        <div>
          <span className='text-emerald-300'>{'>'}_</span>
          <span className='text-white text-3xl'>Decha SAU</span>
        </div>
        <div className='flex gap-5 text-white text-lg items-center'>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/lettalk/contact"
          className='text-red-500 border px-5 py-1 rounded-3xl border-white'>
            Let's talk
            </Link>
        </div>    
      </div>

      {/* ส่วนที่ 1 */}
      <div className='text-center'>
        <h1 className='text-3xl text-white'>
          Let's Talk
        </h1>
      </div>

      {/* ส่วนที่ 2 */}
      <div className='text-center mt-8'>
        <h1 className='text-white'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, reiciendis.
        </h1>
      </div>

      {/* ส่วนที่ 3 */}
      <div className='flex mt-30 justify-around items-end'> 
        {/* 3.1 */}
        <div>
          <img src={img15} alt="img15" />
          <span className='text-white'>decha19785@gmail.com</span>
        </div>
        {/* 3.2 */}
        <div>
          <img src={img16} alt="img16" />
          <span  className='text-white'>Thailand, Bangkok</span>
        </div>
        {/* 3.3 */}
        <div>
          <img src={img17} alt="img17" />
          <span  className='text-white'>NinniN SAU</span> 
        </div>
      </div>

    </>
  )
}

  

