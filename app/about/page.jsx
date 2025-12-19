import Image from 'next/image'
import React from 'react'

const Page = () => {
  return (
      <div className='grid grid-cols-4'>
          <h1 className='text-5xl'>About</h1>
          <p className='text-lg mt-4'>This is the about page</p>
          <Image src="/icons/logo.png" alt="Logo" width={24} height={24} />
          <div>
            <Image src="/images/event1.png" alt="Event 1" width={408} height={348} />
            <h2>Event 1</h2>
            <p className='text-sm'>Location: New York</p>
            <div className='flex gap-4 text-gray-200 text-[10px] mt-3'>
              <Image src="/icons/logo.png" alt="Logo" width={14} height={14} />
              <p >Date: Dec 02, 2025</p>
              <p>Time: 12:00 PM</p>
            </div>
          </div>
          <div>
            <Image src="/images/event2.png" alt="Event 2" width={408} height={348} />
            <h2>Event 2</h2>
            <p className='text-sm'>Location: Los Angeles</p>
            <div className='flex gap-4 text-gray-200 text-[10px] mt-3'>
              <Image src="/icons/logo.png" alt="Logo" width={14} height={14} />
              <p >Date: Dec 03, 2025</p>
              <p>Time: 12:00 PM</p>
            </div>
          </div>
      </div>
  )
}
export default Page