import React from 'react'

const TweetNav = () => {
  return (
    <div className='w-full h-11 bg-white  flex items-center justify-start gap-2 px-4 rounded-lg mb-5'>
      <div className='rounded-3xl p-2 bg-white hover:bg-gray-200 cursor-pointer'>
        <h3 className='text-sm font-fragment font-semibold'>Technology</h3>
      </div>
      <div className='rounded-3xl p-2 bg-white hover:bg-gray-200 cursor-pointer'>
        <h3 className='text-sm font-fragment font-semibold'>Community</h3>
      </div>
      <div className='rounded-3xl p-2 bg-white hover:bg-gray-200 cursor-pointer'>
        <h3 className='text-sm font-fragment font-semibold'>built in public</h3>
      </div>
      
    </div>
  )
}

export default TweetNav
