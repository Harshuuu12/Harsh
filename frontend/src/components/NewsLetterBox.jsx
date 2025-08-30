import React from 'react'

const NewsLetterBox = () => {

    const onSumbitHandler = (event) => {
        event.preventDefault();
    }

  return (
    <div className='text-center'>
        <p className='text-2xl text-gray-800 font-medium'>Subcribe Now Get 20% offer</p>
        <p className='text-gray-400 mt-3'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolore </p>
        <form onSubmit={onSumbitHandler} className='w-full sm:w1/2 flex items-center gap-3 mx-auto my-6 border pl-6'>
            <input className='w-full sm:flex-1 outline-none ' type="email" placeholder='Enter Your Email' required />
            <button className='bg-black text-white text-xs px-10 py-4 ' type='sumbit'>Subscribe</button>
        </form>
    </div>
  )
}

export default NewsLetterBox
