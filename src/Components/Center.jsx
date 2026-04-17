import React from 'react'
import { MdMessage } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import call from '../assets/call.svg'
const Center = () => {

    const handlesubmit = () =>
    {
        alert(' Form Submitted');
    }
  return (
<div className='flex '>
    <div className='m-30 flex gap-5 flex-col'>
        <h1 className='font-extrabold text-4xl text-black'>CONTACT US</h1>
        <h2 className='font-semibold text-gray-800 '>LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU! WHETHER YOU HAVE A QUESTION, COMMENT, OR<br />JUST WANT TO CHAT , YOU CAN REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR<br />BY PHONE, EMAIL, OR SOCIAL MEDIA</h2>
<div className='flex gap-5'>
        <div className='flex p-2  items-center bg-black w-50 rounded'>
            <MdMessage  className='text-4xl font-bold text-white '/>
            <button className='text-xl  text-white w-50 h-8'>Send Message</button>
        </div>

        <div className='flex p-2  items-center bg-black w-50 rounded'>
<IoCall className=' text-4xl font-bold ml-2 text-white' />
             <button className='text-xl  text-white w-50 h-8'>Via Call</button>
              </div>
        




        </div>

         <div className='flex items-center justify-center border-2 w-100 h-8 border-black gap-4 p-4'>
                   <MdMessage  className='text-3xl font-bold text-black ml-5 '/>
                <button className='  font-bold'>Via Email Form</button>
             </div>



    <div className='flex flex-col gap-8 mt-10'>
    <div className="relative w-110  ">
      
      {/* Label */}
      <label className="absolute -top-3 left-3 bg-white px-1 text-sm text-gray-700">
        Name
      </label>

      {/* Input */}
      <input
        type="email"
        className="w-full border-2 border-gray-400 p-3 outline-none rounded"
      />
      </div>

       <div className="relative w-110  ">
      
      {/* Label */}
      <label className="absolute -top-3 left-3 bg-white px-1 text-sm text-gray-700">
        Email
      </label>

      {/* Input */}
      <input
        type="email"
        className="w-full border-2 border-gray-400 p-3 outline-none rounded"
      />
      </div>

      <div className="relative w-110  ">
      
      {/* Label */}
      <label className="absolute -top-3 left-3 bg-white px-1 text-sm text-gray-700">
        Text
      </label>

      {/* Input */}
      <input
        type="email"
        className="w-full border-2 border-gray-400 p-10 outline-none rounded"
      />
      </div>

<button onClick={handlesubmit} className='bg-black text-white font-semibold w-25 p-2'>Submit</button>
        </div>



              </div>
             <div className='flex mt-10'>
                <img src={call}></img>
             </div>
    </div>
    
  )
}

export default Center